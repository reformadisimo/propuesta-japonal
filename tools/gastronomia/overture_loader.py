#!/usr/bin/env python3
"""Japón a la carta · cargador de Overture Maps Places (tema places).

ESTADO: preparado y probado SOLO con un fichero sintético (--autotest). No se ha descargado ningún dato real de Overture:
el entorno donde se escribió no tiene acceso de red al almacén público de Overture. Antes de usarlo con una edición real,
contrastar nombres de campos y licencias con la documentación de la edición elegida (docs.overturemaps.org).

Qué hace
  1. Lee ficheros GeoParquet de Places (descargados con la CLI oficial, ver README).
  2. Se queda con el recuadro geográfico de Japón y con categorías de restauración.
  3. Guarda la PROCEDENCIA por registro: id de Overture, edición, fuentes originales y licencia.
  4. Deduplica por nombre normalizado y distancia, y marca los casos ambiguos para revisión humana.
  5. Escribe JSONL listo para PostgreSQL/PostGIS. No publica nada: todo registro nace con estado 'sin_revisar'.

Reglas de rigor
  - Un registro de Overture NO es un restaurante abierto hoy: estado_operativo se guarda tal cual y, si falta, es 'desconocido'.
  - Los campos de confianza se guardan, pero no se muestran como puntuación al viajero.
  - Sin licencia reconocida por registro, el registro se descarta y se cuenta (no se publica «por si acaso»).
  - No mezclar con OpenStreetMap sin revisar ODbL.
"""
import argparse, json, math, re, sys, unicodedata, tempfile, os

BBOX_JAPON = (122.5, 24.0, 146.0, 45.8)  # lon_min, lat_min, lon_max, lat_max (orientativo; revisar para islas remotas)
# Categorías de restauración: ajustar al esquema/taxonomía de la edición usada (puede cambiar entre ediciones).
CATEGORIAS = {'restaurant', 'sushi_restaurant', 'ramen_restaurant', 'japanese_restaurant', 'izakaya', 'cafe', 'coffee_shop', 'bar', 'noodles_restaurant',
              'tempura_restaurant', 'yakitori_restaurant', 'okonomiyaki_restaurant', 'tonkatsu_restaurant', 'tea_room', 'dessert_shop', 'vegetarian_restaurant', 'vegan_restaurant'}
# Licencias que el cargador acepta, por texto declarado en la fuente o en la edición. Ampliar solo tras revisión jurídica.
LICENCIAS_OK = {'CDLA-Permissive-2.0', 'Apache-2.0', 'CC0-1.0', 'CC-BY-4.0'}

def norm(t):
    t = unicodedata.normalize('NFKC', t or '').lower()
    return re.sub(r'[\s\-_·・,.]+', ' ', t).strip()

def dist_m(a, b):
    r = 6371000; p1, p2 = math.radians(a[0]), math.radians(b[0]); dl = math.radians(b[1] - a[1]); dp = p2 - p1
    h = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * r * math.asin(math.sqrt(h))

def normalizar(fila, edicion, licencia_defecto):
    """fila: dict con claves del esquema de Overture (id, names, categories, geometry/bbox, confidence, sources, operating_status...)"""
    names = fila.get('names') or {}; cat = (fila.get('categories') or {}).get('primary')
    lon, lat = fila.get('lon'), fila.get('lat')
    if lon is None or lat is None: return None, 'sin_coordenadas'
    if not (BBOX_JAPON[0] <= lon <= BBOX_JAPON[2] and BBOX_JAPON[1] <= lat <= BBOX_JAPON[3]): return None, 'fuera_de_japon'
    if cat not in CATEGORIAS: return None, 'categoria_no_gastronomica'
    nombre = names.get('primary')
    if not nombre: return None, 'sin_nombre'
    lic = fila.get('license') or licencia_defecto
    if lic not in LICENCIAS_OK: return None, 'licencia_no_reconocida'
    return {
        'overture_id': fila['id'], 'edicion': edicion, 'nombre': nombre, 'nombre_norm': norm(nombre), 'categoria': cat, 'lat': lat, 'lon': lon,
        'estado_operativo': fila.get('operating_status') or 'desconocido', 'confianza': fila.get('confidence'),
        'fuentes_originales': fila.get('sources') or [], 'licencia': lic, 'web': (fila.get('websites') or [None])[0],
        'estado_editorial': 'sin_revisar', 'publicable': False,
    }, None

def deduplicar(regs, umbral_m=60):
    """Mismo nombre normalizado a menos de umbral_m => duplicado probable (se conserva el de mayor confianza). Nombre distinto cercano => no se toca."""
    regs = sorted(regs, key=lambda r: -(r['confianza'] or 0)); fuera, dud = [], []
    for r in regs:
        d = next((k for k in fuera if k['nombre_norm'] == r['nombre_norm'] and dist_m((k['lat'], k['lon']), (r['lat'], r['lon'])) < umbral_m), None)
        if d: dud.append((d['overture_id'], r['overture_id'])); r['duplicado_de'] = d['overture_id']; continue
        fuera.append(r)
    return fuera, dud

def leer_parquet(ruta):
    import pyarrow.parquet as pq
    t = pq.read_table(ruta).to_pylist()
    for f in t:
        g = f.get('geometry') or {}
        if 'lon' not in f and isinstance(g, dict) and g.get('x') is not None: f['lon'], f['lat'] = g['x'], g['y']
    return t

def ejecutar(entradas, edicion, licencia, salida):
    filas = [f for e in entradas for f in leer_parquet(e)]
    ok, descartes = [], {}
    for f in filas:
        r, motivo = normalizar(f, edicion, licencia)
        if r: ok.append(r)
        else: descartes[motivo] = descartes.get(motivo, 0) + 1
    unicos, dud = deduplicar(ok)
    with open(salida, 'w', encoding='utf-8') as fh:
        for r in unicos: fh.write(json.dumps(r, ensure_ascii=False) + '\n')
    informe = {'leidos': len(filas), 'conservados': len(unicos), 'duplicados_probables': len(dud), 'descartes': descartes, 'edicion': edicion}
    print(json.dumps(informe, ensure_ascii=False, indent=1)); return informe

def autotest():
    import pyarrow as pa, pyarrow.parquet as pq
    d = tempfile.mkdtemp(); ruta = os.path.join(d, 'sintetico.parquet')
    filas = [  # DATOS SINTÉTICOS DE PRUEBA: no son locales reales y nunca deben entrar en la demo
        {'id': 't1', 'names': {'primary': 'Local Prueba Uno'}, 'categories': {'primary': 'sushi_restaurant'}, 'lon': 135.50, 'lat': 34.66, 'confidence': 0.9, 'license': 'CDLA-Permissive-2.0'},
        {'id': 't2', 'names': {'primary': 'Local  Prueba  Uno'}, 'categories': {'primary': 'sushi_restaurant'}, 'lon': 135.5001, 'lat': 34.6601, 'confidence': 0.5, 'license': 'CDLA-Permissive-2.0'},
        {'id': 't3', 'names': {'primary': 'Local Prueba Dos'}, 'categories': {'primary': 'ramen_restaurant'}, 'lon': 135.5001, 'lat': 34.6601, 'confidence': 0.7, 'license': 'CDLA-Permissive-2.0'},
        {'id': 't4', 'names': {'primary': 'Fuera De Japon'}, 'categories': {'primary': 'cafe'}, 'lon': 2.35, 'lat': 48.85, 'confidence': 0.9, 'license': 'CDLA-Permissive-2.0'},
        {'id': 't5', 'names': {'primary': 'No Gastro'}, 'categories': {'primary': 'bank'}, 'lon': 139.7, 'lat': 35.7, 'confidence': 0.9, 'license': 'CDLA-Permissive-2.0'},
        {'id': 't6', 'names': {'primary': 'Licencia Rara'}, 'categories': {'primary': 'cafe'}, 'lon': 139.7, 'lat': 35.7, 'confidence': 0.9, 'license': 'propietaria'},
        {'id': 't7', 'names': {'primary': 'Sin Estado'}, 'categories': {'primary': 'izakaya'}, 'lon': 139.71, 'lat': 35.71, 'confidence': 0.4, 'license': 'Apache-2.0'},
    ]
    pq.write_table(pa.Table.from_pylist(filas), ruta)
    out = os.path.join(d, 'out.jsonl'); inf = ejecutar([ruta], 'AUTOTEST', 'CDLA-Permissive-2.0', out)
    regs = [json.loads(l) for l in open(out)]
    assert inf['leidos'] == 7 and inf['conservados'] == 3 and inf['duplicados_probables'] == 1, inf
    assert inf['descartes'] == {'fuera_de_japon': 1, 'categoria_no_gastronomica': 1, 'licencia_no_reconocida': 1}, inf
    assert {r['overture_id'] for r in regs} == {'t1', 't3', 't7'}, regs
    assert all(r['publicable'] is False and r['estado_editorial'] == 'sin_revisar' for r in regs)
    assert next(r for r in regs if r['overture_id'] == 't7')['estado_operativo'] == 'desconocido'
    print('AUTOTEST OK')

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('--autotest', action='store_true'); ap.add_argument('--entrada', nargs='*'); ap.add_argument('--edicion'); ap.add_argument('--licencia'); ap.add_argument('--salida', default='places_japon.jsonl')
    a = ap.parse_args()
    if a.autotest: autotest()
    elif a.entrada and a.edicion and a.licencia: ejecutar(a.entrada, a.edicion, a.licencia, a.salida)
    else: ap.error('indica --autotest, o --entrada, --edicion y --licencia')
