/* Descubre Japón: datos de las diez experiencias. Estado: «revisar» = redactado como demostración, sin revisión editorial ni fuentes citadas;
   «preparacion» = sin contenido todavía (no se simula). No se inventan cifras, precios, fechas ni testimonios. */
export const CATS = [['', 'Todas'], ['vida', 'Vida diaria'], ['comida', 'Comida'], ['cultura', 'Cultura'], ['tiempo', 'Temporadas'], ['aficiones', 'Aficiones'], ['practico', 'Práctico']];
export const EXPERIENCIAS = [
  { id: 'un-dia', n: '01', t: 'Un día en Japón', cat: 'vida', intro: 'Sigue las horas de un día corriente y compara cómo lo viven tres personas distintas.', estado: 'revisar', clave: 'rutina horas desayuno konbini tren almuerzo bento cena baño estudiante oficina familia' },
  { id: 'una-casa', n: '02', t: 'Entra en una casa japonesa', cat: 'vida', intro: 'Genkan, tatami, shōji, ofuro: recorre las estancias y descubre para qué sirve cada cosa.', estado: 'revisar', clave: 'casa genkan tatami futon shoji ofuro zapatillas ryokan' },
  { id: 'supermercado', n: '03', t: 'Entra en un supermercado japonés', cat: 'comida', intro: 'Explora estanterías de onigiri, bentō, dulces y condimentos como si fueras un cliente más.', estado: 'revisar', clave: 'supermercado onigiri bento dulces comida konbini' },
  { id: 'maquinas', n: '04', t: 'Las máquinas que sorprenden', cat: 'practico', intro: 'Practica con simulaciones: la máquina de tickets, las taquillas, el pedido por pantalla.', estado: 'revisar', clave: 'maquinas expendedora tickets taquilla pantalla' },
  { id: 'templo-santuario', n: '05', t: '¿Templo o santuario?', cat: 'cultura', intro: 'Aprende a distinguirlos con un juego sin castigo y con pistas.', estado: 'revisar', clave: 'templo santuario torii pagoda sintoismo budismo' },
  { id: 'veinte-objetos', n: '06', t: 'Japón en 20 objetos', cat: 'cultura', intro: 'Un museo en miniatura: la historia y la vida cotidiana contadas con objetos.', estado: 'revisar', clave: 'objetos historia museo ceramica estampa kimono' },
  { id: 'doce-meses', n: '07', t: 'Japón en los doce meses', cat: 'tiempo', intro: 'Elige un mes y una región y mira qué suele cambiar en clima, comida y ambiente.', estado: 'revisar', clave: 'meses estaciones clima cerezos otoño temporadas' },
  { id: 'aficiones', n: '08', t: 'Tu universo japonés', cat: 'aficiones', intro: 'Dinos qué te gusta y te enseñamos lugares reales que encajan.', estado: 'revisar', clave: 'aficiones anime manga arquitectura jardines fotografia diseño' },
  { id: 'sabrias-reaccionar', n: '09', t: '¿Sabrías reaccionar?', cat: 'practico', intro: 'Ocho situaciones con recomendaciones de fuentes oficiales: terremoto, tifón, pasaporte perdido.', estado: 'revisar', clave: 'seguridad terremoto tifon emergencia pasaporte' },
  { id: 'festivales', n: '10', t: 'El Japón que celebra', cat: 'cultura', intro: 'Un calendario visual de festivales y costumbres regionales.', estado: 'revisar', clave: 'festivales matsuri gion celebraciones' },
];

export const PERFILES = [
  ['estudiante', 'Estudiante', 'Instituto en una ciudad grande'],
  ['oficina', 'Empleado de oficina', 'Trabaja en una ciudad grande'],
  ['familia', 'Familia', 'Dos adultos y niños pequeños'],
];
/* Cada momento: hora, título, e/o/f = qué hace cada perfil, cond = qué lo condiciona, dato = detalle cultural. Redacción orientativa. */
export const DIA = [
  { h: '07:00', t: 'Empieza el día', fase: 'am',
    e: 'Suele desayunar algo rápido en casa, como arroz, pan o cereales, o lo toma de camino.',
    o: 'Puede tomar café y algo ligero en casa, o comprarlo en una tienda de conveniencia o cafetería cerca de la estación.',
    f: 'Hay mucha variedad: desayuno preparado en casa para los niños, o algo sencillo si hay prisa.',
    cond: 'La hora de salida, el tiempo de preparación y los gustos de cada casa. No existe un único desayuno japonés.',
    dato: 'El desayuno tradicional (arroz, sopa de miso, pescado) convive hoy con el pan, los cereales y el café.' },
  { h: '07:45', t: 'Pasar por la tienda', fase: 'am',
    e: 'Algunos compran una bebida o un tentempié antes de clase.',
    o: 'Es frecuente pasar por una tienda de conveniencia (konbini) a por una bebida, un onigiri o el almuerzo.',
    f: 'Si hace falta, se compra lo que falta para el día; otras familias ni entran.',
    cond: 'La ruta al colegio o al trabajo y el horario. Hay quien nunca entra por la mañana.',
    dato: 'Las tiendas de conveniencia venden comida preparada, bebidas, papelería y permiten pagar facturas, y muchas abren a todas horas.' },
  { h: '08:15', t: 'En el transporte', fase: 'am',
    e: 'Va a clase a pie, en bici o en tren o autobús, según dónde viva y a qué distancia esté el centro.',
    o: 'Muchas personas en grandes ciudades van en tren o metro. A hora punta pueden ir llenos; otras líneas van tranquilas.',
    f: 'Depende del colegio, del trabajo de los padres y de la ciudad: a pie, bici, coche o transporte público.',
    cond: 'La ciudad, la línea y la hora. La densidad cambia mucho entre una gran ciudad y una localidad pequeña.',
    dato: 'En el transporte público suele haber silencio relativo y se evita hablar por teléfono. Es una norma de cortesía, no una ley.' },
  { h: '09:00', t: 'Clase, trabajo o casa', fase: 'am',
    e: 'Empiezan las clases. Muchos centros dan importancia a mantener el aula ordenada entre todos.',
    o: 'Comienza la jornada en la oficina. Los horarios y la flexibilidad varían mucho entre empresas.',
    f: 'Los niños van al colegio o a la guardería; los adultos, a su trabajo o a las tareas de casa.',
    cond: 'El tipo de centro, de empresa o de hogar. Hay turnos, teletrabajo y horarios muy distintos.',
    dato: 'En muchos centros escolares los propios alumnos participan en la limpieza del aula o del colegio.' },
  { h: '10:30', t: 'Pausa de la mañana', fase: 'am',
    e: 'Entre clases hay descansos cortos, a veces con una bebida o un rato en el patio.',
    o: 'Un café, una pausa breve o una conversación en el pasillo; depende de la cultura de cada empresa.',
    f: 'Parque, juegos o actividades según la edad de los niños y el tiempo.',
    cond: 'El horario, la empresa y el clima.',
    dato: 'Las máquinas expendedoras de bebidas, frías y calientes, son un elemento muy visible en la vida diaria.' },
  { h: '12:30', t: 'Almuerzo', fase: 'sol',
    e: 'Puede comer un menú escolar en el centro o llevar un bentō preparado en casa, según el colegio.',
    o: 'Es habitual elegir entre un restaurante cercano con menú del día, un bentō o comida de una tienda.',
    f: 'Los niños comen en el colegio o la guardería; los adultos, donde les toque.',
    cond: 'El colegio o la empresa, el presupuesto y el tiempo disponible.',
    dato: 'El bentō es una caja de comida preparada que se come fría o a temperatura ambiente. Se encuentra desde casero hasta de estación.' },
  { h: '15:00', t: 'La tarde', fase: 'sol',
    e: 'Siguen las clases. Para muchos, la tarde incluye actividades extraescolares o de club.',
    o: 'Reuniones, trabajo individual o salidas a clientes; la carga cambia mucho de un sector a otro.',
    f: 'Entre recoger a los niños, tareas y compras; cada familia organiza su tarde a su manera.',
    cond: 'El sector, la edad de los niños y la distancia entre casa, escuela y trabajo.',
    dato: 'Las actividades de club tras las clases (bukatsu) son importantes en la vida de muchos estudiantes.' },
  { h: '17:00', t: 'Actividades de después', fase: 'sol',
    e: 'Club deportivo o cultural, estudio, academia de refuerzo o vuelta a casa.',
    o: 'Se sigue trabajando, o se empieza a cerrar la jornada. Salir a la hora exacta no es lo mismo en todas partes.',
    f: 'Actividades de los niños, compra para la cena o parque.',
    cond: 'La cultura de la empresa, la estación del año y las obligaciones familiares.',
    dato: 'Muchos estudiantes completan su formación con academias privadas por la tarde; no es algo universal.' },
  { h: '18:30', t: 'Salir del trabajo', fase: 'noche',
    e: 'Si ha ido a un club, vuelve cuando termina; si no, ya está en casa o en una academia.',
    o: 'Puede volver directo a casa, hacer la compra, ir al gimnasio o quedar con compañeros o amigos, según el día.',
    f: 'Los adultos regresan, preparan la cena y atienden a los niños.',
    cond: 'La carga de trabajo, el día de la semana y la distancia a casa.',
    dato: 'Un encuentro informal con compañeros después del trabajo existe, pero no es una obligación diaria ni lo hace todo el mundo.' },
  { h: '19:30', t: 'Cena', fase: 'noche',
    e: 'Cena en casa con la familia si coinciden los horarios, o más tarde si llega de las actividades.',
    o: 'Cena en casa, comida preparada del supermercado o un restaurante, según el día.',
    f: 'Cena en casa. Platos de arroz, sopa, verduras y proteína son habituales, pero cada casa cocina distinto.',
    cond: 'Horarios, presupuesto, ganas de cocinar y si se vive solo o acompañado.',
    dato: 'Antes de comer es habitual decir «itadakimasu» y al terminar «gochisōsama», gestos de agradecimiento por la comida.' },
  { h: '21:00', t: 'Baño y descanso', fase: 'noche',
    e: 'Deberes, estudio y algo de ocio antes de dormir.',
    o: 'Tiempo libre, televisión o redes. Muchas personas se dan un baño por la noche.',
    f: 'Baño de los niños, cuento y acostarse; los adultos, un rato de calma.',
    cond: 'La edad, el tamaño de la vivienda y los hábitos de cada hogar.',
    dato: 'En muchas casas la bañera (ofuro) se usa para entrar en calor y relajarse, después de lavarse fuera del agua.' },
  { h: '22:30', t: 'A dormir', fase: 'noche',
    e: 'La hora de acostarse depende de los deberes, las actividades y el horario del día siguiente.',
    o: 'Se intenta dormir lo suficiente, aunque las jornadas largas hacen que esto varíe mucho entre personas.',
    f: 'Los niños pequeños suelen acostarse antes que los adultos.',
    cond: 'El trabajo, los hijos y el estilo de vida.',
    dato: 'Un mismo país tiene vidas muy diferentes: no existe un único «día japonés» que valga para todos.' },
];

/* ---- 02 · Casa. tipos: u = vivienda urbana, t = casa tradicional, r = ryokan. Orientativo: no todos los hogares son iguales. ---- */
export const ZONAS = [['genkan', 'Genkan (entrada)'], ['estar', 'Zona de estar'], ['cocina', 'Cocina'], ['dormir', 'Dormitorio'], ['bano', 'Baño']];
export const TIPOS_CASA = [['u', 'Vivienda urbana', 'Un piso o apartamento corriente en una ciudad'], ['t', 'Casa tradicional', 'Una casa de estilo japonés clásico'], ['r', 'Ryokan', 'Alojamiento tradicional para viajeros, no una casa']];
export const CASA = [
  { id: 'genkan', z: 'genkan', n: 'Genkan', jp: '玄関', ro: 'genkan', tipos: 'utr', que: 'La entrada, con el suelo más bajo que el resto de la casa.', uso: 'Aquí se dejan los zapatos de calle. El escalón marca el límite entre «fuera» y «dentro».', haz: 'Descálzate en la zona baja y pisa el suelo elevado solo con calcetines o zapatillas. Deja los zapatos juntos y, si puedes, mirando hacia la puerta.' },
  { id: 'geta', z: 'genkan', n: 'Armario para zapatos', jp: '下駄箱', ro: 'getabako', tipos: 'ut', que: 'Un mueble junto a la entrada donde se guardan los zapatos.', uso: 'Mantiene la entrada despejada.', haz: 'En una casa ajena, espera a que te indiquen dónde dejar los zapatos.' },
  { id: 'surippa', z: 'genkan', n: 'Zapatillas de casa', jp: 'スリッパ', ro: 'surippa', tipos: 'utr', que: 'Zapatillas que se ofrecen a la entrada para andar por los suelos de dentro.', uso: 'Protegen del frío y mantienen limpio el suelo.', haz: 'Póntelas al entrar. Quítatelas antes de pisar el tatami.' },
  { id: 'tatami', z: 'estar', n: 'Tatami', jp: '畳', ro: 'tatami', tipos: 'tr', que: 'Suelo hecho de esteras rectangulares con una cubierta de junco.', uso: 'Se usa para sentarse, comer y dormir. Suele tener un olor a hierba característico.', haz: 'Pisa descalzo o con calcetines, nunca con zapatillas. No arrastres muebles ni maletas.' },
  { id: 'shoji', z: 'estar', n: 'Puerta de papel (shōji)', jp: '障子', ro: 'shōji', tipos: 'tr', que: 'Puerta corredera con rejilla de madera y papel translúcido.', uso: 'Deja pasar la luz suave y separa espacios sin cerrarlos del todo.', haz: 'Desliza con suavidad; el papel se rompe con facilidad.' },
  { id: 'fusuma', z: 'estar', n: 'Puerta corredera opaca (fusuma)', jp: '襖', ro: 'fusuma', tipos: 'tr', que: 'Puerta corredera cubierta de papel grueso o tela, no translúcida.', uso: 'Separa habitaciones y se puede abrir para unirlas.', haz: 'Se abre deslizando; no se empuja ni se tira de ella.' },
  { id: 'engawa', z: 'estar', n: 'Engawa', jp: '縁側', ro: 'engawa', tipos: 'tr', que: 'Un pasillo o galería de madera junto al jardín.', uso: 'Une la casa con el jardín y es un lugar para sentarse a descansar.', haz: 'Descálzate al subir, igual que en el resto de la casa.' },
  { id: 'tokonoma', z: 'estar', n: 'Tokonoma', jp: '床の間', ro: 'tokonoma', tipos: 'tr', que: 'Un hueco decorativo con un rollo pintado o una composición floral.', uso: 'Es el rincón de honor de la habitación.', haz: 'Mira y admira, pero no dejes equipaje ni objetos personales en él.' },
  { id: 'zabuton', z: 'estar', n: 'Cojín para sentarse (zabuton)', jp: '座布団', ro: 'zabuton', tipos: 'tr', que: 'Cojín plano y cuadrado para sentarse en el suelo.', uso: 'Se usa en el tatami junto a la mesa baja.', haz: 'Si te lo ofrecen, siéntate encima y no lo muevas de sitio.' },
  { id: 'kotatsu', z: 'estar', n: 'Kotatsu', jp: 'こたつ', ro: 'kotatsu', tipos: 'ut', que: 'Mesa baja con calefactor debajo y una manta gruesa por encima.', uso: 'Se usa en invierno para calentar las piernas.', haz: 'Si te invitan, métete con cuidado y no tapes la parte eléctrica.' },
  { id: 'eakon', z: 'estar', n: 'Aire acondicionado', jp: 'エアコン', ro: 'eakon', tipos: 'utr', que: 'Aparato de pared que enfría y calienta.', uso: 'Es la calefacción habitual en muchas viviendas modernas, además de enfriar.', haz: 'El mando suele tener botones en japonés; busca el de modo (frío, calor) y el de temperatura.' },
  { id: 'suihanki', z: 'cocina', n: 'Arrocera', jp: '炊飯器', ro: 'suihanki', tipos: 'u', que: 'Aparato eléctrico que cuece el arroz y lo mantiene caliente.', uso: 'Muy habitual en muchas casas, porque el arroz se come a diario.', haz: 'Si te sirven arroz de una arrocera, es normal repetir si te ofrecen.' },
  { id: 'gomi', z: 'cocina', n: 'Separación de basura', jp: 'ゴミの分別', ro: 'gomi no bunbetsu', tipos: 'u', que: 'Clasificación de residuos en varias categorías.', uso: 'Las reglas y los días de recogida cambian según el municipio.', haz: 'En un alquiler, pregunta al anfitrión cómo y cuándo sacar la basura.' },
  { id: 'hashioki', z: 'cocina', n: 'Reposapalillos', jp: '箸置き', ro: 'hashioki', tipos: 'utr', que: 'Pieza pequeña donde se apoyan los palillos mientras no se usan.', uso: 'Evita que las puntas toquen la mesa.', haz: 'Si no hay, apóyalos sobre el borde del plato, nunca clavados en el arroz.' },
  { id: 'futon', z: 'dormir', n: 'Futón', jp: '布団', ro: 'futon', tipos: 'tr', que: 'Colchón y mantas finas que se extienden directamente sobre el tatami.', uso: 'Se guarda durante el día para dejar la habitación libre.', haz: 'En un ryokan, el personal suele prepararlo mientras cenas o estás fuera.' },
  { id: 'oshiire', z: 'dormir', n: 'Armario empotrado', jp: '押し入れ', ro: 'oshiire', tipos: 'tr', que: 'Armario con puertas correderas donde se guarda el futón.', uso: 'Aprovecha el espacio durante el día.', haz: 'Si el futón ya está colocado, no lo guardes tú salvo que te lo pidan.' },
  { id: 'yukata', z: 'dormir', n: 'Yukata', jp: '浴衣', ro: 'yukata', tipos: 'r', que: 'Bata ligera de algodón que ofrecen muchos alojamientos tradicionales.', uso: 'Se usa para estar en la habitación, a veces para pasear por el entorno.', haz: 'Cruza el lado izquierdo sobre el derecho; el contrario se reserva para vestir a un difunto.' },
  { id: 'ofuro', z: 'bano', n: 'Bañera (ofuro)', jp: 'お風呂', ro: 'ofuro', tipos: 'utr', que: 'Bañera honda para sumergirse, no para lavarse.', uso: 'Se usa para relajarse en agua caliente después de lavarse.', haz: 'Lávate y aclárate fuera de la bañera antes de entrar. No metas jabón en el agua.' },
  { id: 'ducha', z: 'bano', n: 'Zona de ducha', jp: '洗い場', ro: 'araiba', tipos: 'utr', que: 'Zona con grifo, taburete y cubo, aparte de la bañera.', uso: 'Se lava uno sentado antes de entrar al agua.', haz: 'Usa el taburete y el cubo, y aclara la zona al acabar.' },
  { id: 'toire', z: 'bano', n: 'Inodoro con asiento eléctrico', jp: 'ウォシュレット', ro: 'woshuretto', tipos: 'u', que: 'Inodoro con asiento calefactable y funciones de agua.', uso: 'Los botones pueden estar solo en japonés.', haz: 'Busca primero el botón de parar. No pulses nada a ciegas si dudas.' },
  { id: 'toire-surippa', z: 'bano', n: 'Zapatillas del baño', jp: 'トイレスリッパ', ro: 'toire surippa', tipos: 'u', que: 'En algunas casas hay unas zapatillas distintas solo para el aseo.', uso: 'Separan la limpieza de ese espacio del resto.', haz: 'Cámbialas al entrar y déjalas al salir; no te las lleves puestas fuera.' },
];

/* ---- 03 · Supermercado. d = dulce/salado/otro, t = frío/caliente/ambiente, ll = para llevar. Orientativo: lee siempre la etiqueta. ---- */
export const SUPER_CATS = [['arroz', 'Arroz y onigiri'], ['platos', 'Platos y bentō'], ['bebidas', 'Bebidas'], ['dulces', 'Dulces'], ['desayuno', 'Desayuno'], ['condimentos', 'Condimentos']];
export const SUPER = [
  { id: 'onigiri', c: 'arroz', n: 'Onigiri', jp: 'おにぎり', ro: 'onigiri', d: 's', t: 'a', ll: 1, que: 'Bola o triángulo de arroz con un relleno, envuelto en alga.', come: 'Con la mano, tal cual. Suele tomarse a temperatura ambiente.', mira: 'El relleno indicado en el envase.', encaja: 'Desayuno, excursión o tentempié.' },
  { id: 'umeboshi', c: 'arroz', n: 'Onigiri de ciruela encurtida', jp: '梅おにぎり', ro: 'ume onigiri', d: 's', t: 'a', ll: 1, que: 'Onigiri relleno de umeboshi, una ciruela salada y ácida.', come: 'A mordiscos. El sabor es intenso y muy salado.', mira: 'Que el relleno sea umeboshi y si tiene hueso.', encaja: 'Para probar un sabor muy local.' },
  { id: 'sake', c: 'arroz', n: 'Onigiri de salmón', jp: '鮭おにぎり', ro: 'sake onigiri', d: 's', t: 'a', ll: 1, que: 'Onigiri con salmón ya cocinado.', come: 'A mordiscos, a temperatura ambiente.', mira: 'Que el salmón esté cocinado, indicado en el envase.', encaja: 'Una opción habitual y fácil de elegir.' },
  { id: 'tsunamayo', c: 'arroz', n: 'Onigiri de atún con mayonesa', jp: 'ツナマヨおにぎり', ro: 'tsuna mayo onigiri', d: 's', t: 'a', ll: 1, que: 'Onigiri con atún mezclado con mayonesa.', come: 'A mordiscos.', mira: 'Ingredientes y fecha en la etiqueta.', encaja: 'Suele gustar a quien empieza.' },
  { id: 'inari', c: 'arroz', n: 'Inarizushi', jp: 'いなり寿司', ro: 'inarizushi', d: 's', t: 'a', ll: 1, que: 'Arroz aliñado dentro de una bolsita de tofu frito dulce.', come: 'Con la mano o con palillos.', mira: 'Etiqueta de ingredientes: lleva soja.', encaja: 'Tentempié para llevar.' },
  { id: 'bento', c: 'platos', n: 'Bentō', jp: '弁当', ro: 'bentō', d: 's', t: 'a', ll: 1, que: 'Caja de comida con arroz y varios acompañamientos.', come: 'Con palillos; muchas tiendas ofrecen calentarlo y puedes pedirlo.', mira: 'Fecha, hora de consumo y lista de ingredientes.', encaja: 'Comida o cena para llevar.' },
  { id: 'ekiben', c: 'platos', n: 'Bentō de estación (ekiben)', jp: '駅弁', ro: 'ekiben', d: 's', t: 'a', ll: 1, que: 'Caja de comida que se vende en estaciones, a menudo con productos de la región.', come: 'En el tren, con palillos.', mira: 'Cada región tiene la suya; comprueba contenido y alérgenos.', encaja: 'Viajes largos en tren.' },
  { id: 'karaage', c: 'platos', n: 'Pollo frito (karaage)', jp: '唐揚げ', ro: 'karaage', d: 's', t: 'c', ll: 1, que: 'Trozos de pollo marinados y fritos.', come: 'Caliente, con palillos o palillo de madera.', mira: 'Temperatura y fecha; suele llevar soja y trigo.', encaja: 'Tentempié o acompañamiento.' },
  { id: 'korokke', c: 'platos', n: 'Croqueta (korokke)', jp: 'コロッケ', ro: 'korokke', d: 's', t: 'c', ll: 1, que: 'Croqueta frita, a menudo de patata.', come: 'Caliente, con la mano o con una servilleta.', mira: 'Relleno en la etiqueta.', encaja: 'Un bocado rápido.' },
  { id: 'oden', c: 'platos', n: 'Oden', jp: 'おでん', ro: 'oden', d: 's', t: 'c', ll: 0, que: 'Guiso de caldo con huevo, rábano y otros ingredientes.', come: 'Caliente, en pequeños cuencos con palillos.', mira: 'Suele ser estacional, más frecuente en los meses fríos.', encaja: 'Plato caliente de invierno.' },
  { id: 'ocha', c: 'bebidas', n: 'Té verde en botella', jp: 'お茶', ro: 'ocha', d: 'x', t: 'f', ll: 1, que: 'Té verde sin azúcar, listo para beber.', come: 'Frío o caliente, según la máquina o el estante.', mira: 'Que ponga «sin azúcar» (muchos lo son).', encaja: 'Con cualquier comida.' },
  { id: 'mugicha', c: 'bebidas', n: 'Té de cebada', jp: '麦茶', ro: 'mugicha', d: 'x', t: 'f', ll: 1, que: 'Infusión de cebada tostada, sin cafeína.', come: 'Frío, sobre todo en verano.', mira: 'Etiqueta de ingredientes.', encaja: 'Verano o comidas pesadas.' },
  { id: 'ramune', c: 'bebidas', n: 'Ramune', jp: 'ラムネ', ro: 'ramune', d: 'd', t: 'f', ll: 1, que: 'Refresco con gas en una botella con canica en el cuello.', come: 'Se empuja la canica para abrir; es parte de la gracia.', mira: 'Contiene azúcar.', encaja: 'Un capricho en un festival o en verano.' },
  { id: 'cafe', c: 'bebidas', n: 'Café en lata', jp: '缶コーヒー', ro: 'kan kōhī', d: 'x', t: 'a', ll: 1, que: 'Café listo para beber, frío o caliente.', come: 'Directamente de la lata.', mira: 'Con o sin azúcar y leche, según el diseño.', encaja: 'Un café rápido.' },
  { id: 'yogur', c: 'bebidas', n: 'Yogur bebible', jp: '飲むヨーグルト', ro: 'nomu yōguruto', d: 'd', t: 'f', ll: 1, que: 'Yogur líquido para beber.', come: 'Frío, de la botella.', mira: 'Lleva leche; comprueba la etiqueta.', encaja: 'Desayuno o merienda.' },
  { id: 'dango', c: 'dulces', n: 'Dango', jp: '団子', ro: 'dango', d: 'd', t: 'a', ll: 1, que: 'Bolitas de arroz pinchadas en un palo, con una salsa dulce.', come: 'Con la mano, sacando las bolas del palo.', mira: 'Salsa y fecha de consumo; son perecederos.', encaja: 'Merienda.' },
  { id: 'dorayaki', c: 'dulces', n: 'Dorayaki', jp: 'どら焼き', ro: 'dorayaki', d: 'd', t: 'a', ll: 1, que: 'Dos tortitas pequeñas con pasta de judía dulce en medio.', come: 'Con la mano.', mira: 'Lleva huevo, trigo y judía.', encaja: 'Merienda.' },
  { id: 'daifuku', c: 'dulces', n: 'Daifuku', jp: '大福', ro: 'daifuku', d: 'd', t: 'a', ll: 1, que: 'Bola de mochi (arroz glutinoso) rellena de judía dulce.', come: 'En pequeños bocados; es muy pegajosa.', mira: 'Se endurece con el tiempo; consúmelo pronto.', encaja: 'Postre o merienda.' },
  { id: 'taiyaki', c: 'dulces', n: 'Taiyaki', jp: 'たい焼き', ro: 'taiyaki', d: 'd', t: 'c', ll: 1, que: 'Pastel con forma de pez relleno de judía dulce, u otras cremas.', come: 'Caliente, con la mano.', mira: 'El relleno cambia según el puesto.', encaja: 'Paseo o festival.' },
  { id: 'purin', c: 'dulces', n: 'Flan japonés (purin)', jp: 'プリン', ro: 'purin', d: 'd', t: 'f', ll: 0, que: 'Natillas con caramelo, servidas frías.', come: 'Con cuchara, frío.', mira: 'Lleva huevo y leche.', encaja: 'Postre.' },
  { id: 'tamagosando', c: 'desayuno', n: 'Sándwich de huevo', jp: '卵サンド', ro: 'tamago sando', d: 's', t: 'f', ll: 1, que: 'Sándwich de pan blando con ensalada de huevo.', come: 'Con la mano, frío.', mira: 'Lleva huevo y mayonesa; fecha de consumo.', encaja: 'Desayuno o picnic.' },
  { id: 'shokupan', c: 'desayuno', n: 'Pan de molde (shokupan)', jp: '食パン', ro: 'shokupan', d: 'x', t: 'a', ll: 0, que: 'Pan de molde muy tierno y esponjoso.', come: 'En tostada o tal cual.', mira: 'Lleva trigo y puede llevar leche.', encaja: 'Desayuno.' },
  { id: 'natto', c: 'desayuno', n: 'Natto', jp: '納豆', ro: 'nattō', d: 's', t: 'f', ll: 0, que: 'Soja fermentada de textura pegajosa y olor fuerte.', come: 'Con arroz, mezclando antes de comer.', mira: 'Es de gusto muy particular; empieza con un envase pequeño.', encaja: 'Desayuno tradicional.' },
  { id: 'tamagoyaki', c: 'desayuno', n: 'Tortilla enrollada (tamagoyaki)', jp: '卵焼き', ro: 'tamagoyaki', d: 'x', t: 'a', ll: 1, que: 'Tortilla enrollada, dulce o salada según la receta.', come: 'En rodajas, sola o en un bentō.', mira: 'Algunas son dulces; mira la etiqueta.', encaja: 'Desayuno o bentō.' },
  { id: 'misoinst', c: 'desayuno', n: 'Sopa de miso instantánea', jp: '即席みそ汁', ro: 'sokuseki misoshiru', d: 's', t: 'c', ll: 1, que: 'Sopa de miso que se prepara añadiendo agua caliente.', come: 'En un cuenco o taza, caliente.', mira: 'Contiene soja y suele llevar pescado.', encaja: 'Desayuno rápido.' },
  { id: 'shoyu', c: 'condimentos', n: 'Salsa de soja', jp: '醤油', ro: 'shōyu', d: 's', t: 'a', ll: 0, que: 'Salsa de soja fermentada de uso diario.', come: 'Se echa un poco en un platito; no se empapa el arroz.', mira: 'Lleva soja y trigo; hay versiones bajas en sal.', encaja: 'Con arroz, pescado o verduras.' },
  { id: 'misopasta', c: 'condimentos', n: 'Miso', jp: '味噌', ro: 'miso', d: 's', t: 'a', ll: 0, que: 'Pasta de soja fermentada para sopas y guisos.', come: 'Se disuelve en caldo caliente.', mira: 'Varios tipos y colores; lleva soja.', encaja: 'Sopa o aliño.' },
  { id: 'furikake', c: 'condimentos', n: 'Furikake', jp: 'ふりかけ', ro: 'furikake', d: 's', t: 'a', ll: 0, que: 'Mezcla seca de sésamo, alga y otros ingredientes para espolvorear.', come: 'Se espolvorea sobre arroz caliente.', mira: 'Algunas llevan pescado, huevo o sésamo.', encaja: 'Arroz.' },
  { id: 'mayo', c: 'condimentos', n: 'Mayonesa japonesa', jp: 'マヨネーズ', ro: 'mayonēzu', d: 's', t: 'a', ll: 0, que: 'Mayonesa en tubo, de sabor más suave y ligeramente dulce.', come: 'Sobre okonomiyaki, ensaladas o sándwiches.', mira: 'Lleva huevo.', encaja: 'Cocina diaria.' },
  { id: 'ponzu', c: 'condimentos', n: 'Ponzu', jp: 'ポン酢', ro: 'ponzu', d: 's', t: 'a', ll: 0, que: 'Salsa de soja con cítricos.', come: 'Para mojar carne, pescado o verduras.', mira: 'Lleva soja.', encaja: 'Platos a la plancha o hervidos.' },
];

/* ---------- 05 · Templo o santuario (borrador, pendiente de revisión editorial) ---------- */
export const TS_RESP = { s: 'Santuario (sintoísta)', t: 'Templo (budista)', a: 'Los dos' };
export const TEMPLO = [
  { id: 'torii', n: 'Torii', jp: '鳥居', r: 's', pista: 'Es una puerta sin hojas, de dos postes y un travesaño, que marca la entrada a un recinto.', ex: 'El torii es el símbolo más reconocible de los santuarios sintoístas: señala el paso a un espacio sagrado.' },
  { id: 'sanmon', n: 'Sanmon', jp: '山門', r: 't', pista: 'Es una puerta monumental con tejado, a menudo de dos pisos, y a veces guarda estatuas a los lados.', ex: 'El sanmon es la puerta principal de muchos templos budistas.' },
  { id: 'komainu', n: 'Komainu', jp: '狛犬', r: 's', pista: 'Son un par de figuras de piedra, parecidas a perros o leones, que vigilan la entrada.', ex: 'Los komainu suelen estar a la entrada de los santuarios, normalmente en pareja.' },
  { id: 'pagoda', n: 'Pagoda', jp: '五重塔', r: 't', pista: 'Es una torre de varios pisos con tejados escalonados, de origen budista.', ex: 'La pagoda es un elemento de los templos budistas.' },
  { id: 'shimenawa', n: 'Shimenawa', jp: '注連縄', r: 's', pista: 'Es una cuerda gruesa de paja trenzada, con tiras de papel en zigzag.', ex: 'La shimenawa marca un lugar o un objeto como sagrado en el sintoísmo.' },
  { id: 'bonsho', n: 'Campana del templo', jp: '梵鐘', r: 't', pista: 'Es una gran campana de bronce que se hace sonar con un tronco colgado, no con badajo.', ex: 'La bonshō es la campana de los templos budistas; a final de año se hace sonar en muchos de ellos.' },
  { id: 'buda', n: 'Estatua de Buda', jp: '仏像', r: 't', pista: 'Una figura sentada, con gesto sereno, en el interior de una sala.', ex: 'Las imágenes de Buda y otras figuras budistas se veneran en los templos.' },
  { id: 'palmadas', n: 'Dos palmadas ante el altar', jp: '二拍手', r: 's', pista: 'Es un gesto sonoro: reverencia, palmadas y reverencia.', ex: 'En muchos santuarios se hace dos reverencias, dos palmadas y otra reverencia. Algunos santuarios tienen su propia forma: sigue los carteles del lugar. En los templos budistas se suele juntar las manos en silencio.' },
  { id: 'incienso', n: 'Incensario grande', jp: '常香炉', r: 't', pista: 'Una gran urna de metal con humo, donde la gente deja varillas.', ex: 'El humo del incienso es muy típico de los templos budistas, donde la gente se acerca el humo con la mano.' },
  { id: 'temizuya', n: 'Fuente de purificación', jp: '手水舎', r: 'a', pista: 'Es una pila con cucharones de bambú para lavarse las manos antes de rezar.', ex: 'El temizuya es típico de los santuarios, pero también hay muchos en templos. Por eso lo ponemos en «los dos».' },
  { id: 'ema', n: 'Ema (placas de deseos)', jp: '絵馬', r: 'a', pista: 'Placas de madera donde se escriben deseos y se cuelgan.', ex: 'Las ema se asocian sobre todo a los santuarios, pero también se ven en algunos templos.' },
  { id: 'omikuji', n: 'Omikuji (papel de la suerte)', jp: 'おみくじ', r: 'a', pista: 'Papeles que se sacan por una moneda y que se atan a un árbol o a un soporte si no gustan.', ex: 'Los omikuji se encuentran tanto en santuarios como en templos.' }
];
export const TS_NOTA = 'En Japón el sintoísmo y el budismo han convivido durante siglos y hay recintos que mezclan elementos de los dos. Por eso este juego no es un examen: te da pistas y te cuenta lo más habitual.';

/* ---------- 06 · Japón en 20 objetos (borrador) ---------- */
export const OBJ_CATS = [['casa', 'En casa'], ['mesa', 'En la mesa'], ['ropa', 'Ropa y calle'], ['arte', 'Arte y oficios'], ['fiesta', 'Creencias y fiestas']];
export const OBJETOS = [
  { id: 'hashi', c: 'mesa', n: 'Palillos', jp: '箸', ro: 'hashi', que: 'Dos varillas con las que se come casi todo.', hist: 'Su uso en Japón viene de la influencia del continente. Hoy los hay de madera, laca y bambú.', hoy: 'En casa cada persona suele tener los suyos. No se clavan en la comida ni se pasan comida de unos palillos a otros.' },
  { id: 'chawan', c: 'mesa', n: 'Cuenco de té', jp: '茶碗', ro: 'chawan', que: 'Cuenco ancho en el que se bate y se bebe el té en polvo.', hist: 'Está ligado a la ceremonia del té; las cerámicas artesanas son muy valoradas.', hoy: 'Se coge con las dos manos y, en la ceremonia, se gira el cuenco antes de beber.' },
  { id: 'chasen', c: 'mesa', n: 'Batidor de bambú', jp: '茶筅', ro: 'chasen', que: 'Utensilio de bambú con muchas púas finas para batir el té verde en polvo.', hist: 'Acompaña al cuenco en la ceremonia del té.', hoy: 'Se sigue usando para preparar matcha, también en casa.' },
  { id: 'tetsubin', c: 'mesa', n: 'Tetera de hierro', jp: '鉄瓶', ro: 'tetsubin', que: 'Hervidor de hierro fundido para calentar agua.', hist: 'Es una pieza de artesanía conocida; algunas se hacen todavía a mano.', hoy: 'Hay muchas versiones decorativas y de uso diario.' },
  { id: 'bentobako', c: 'mesa', n: 'Caja de bentō', jp: '弁当箱', ro: 'bentō-bako', que: 'Caja con compartimentos para llevar la comida preparada.', hist: 'La comida para llevar tiene una larga tradición; la caja actual es muy variada.', hoy: 'Se usa en el colegio y en el trabajo, y se compra también en estaciones.' },
  { id: 'furoshiki', c: 'ropa', n: 'Furoshiki', jp: '風呂敷', ro: 'furoshiki', que: 'Tela cuadrada para envolver y transportar objetos.', hist: 'Su nombre se relaciona con los baños públicos, donde se usaba para envolver la ropa.', hoy: 'Vuelve a usarse como alternativa reutilizable al papel de regalo.' },
  { id: 'kimono', c: 'ropa', n: 'Kimono', jp: '着物', ro: 'kimono', que: 'Prenda larga que se cruza al frente y se sujeta con un cinturón ancho (obi).', hist: 'Su forma actual se asocia sobre todo a la época Edo (1603-1868).', hoy: 'Se lleva en bodas, ceremonias y fiestas; hay tiendas de alquiler para visitantes.' },
  { id: 'zori', c: 'ropa', n: 'Zōri y geta', jp: '草履・下駄', ro: 'zōri, geta', que: 'Sandalias tradicionales: las geta son de madera con soportes; las zōri son planas.', hist: 'Acompañan al kimono y al yukata.', hoy: 'Se ven en festivales de verano y en ceremonias.' },
  { id: 'tenugui', c: 'ropa', n: 'Tenugui', jp: '手拭い', ro: 'tenugui', que: 'Paño fino de algodón que se usa para secarse, cubrirse o envolver.', hist: 'Es un objeto de uso diario con estampados muy variados.', hoy: 'Hoy también se regala o se enmarca como decoración.' },
  { id: 'sensu', c: 'ropa', n: 'Abanico plegable', jp: '扇子', ro: 'sensu', que: 'Abanico de varillas que se pliega.', hist: 'Se asocia a la corte, al teatro y a la danza tradicional.', hoy: 'Es habitual en verano para refrescarse.' },
  { id: 'katana', c: 'arte', n: 'Katana', jp: '刀', ro: 'katana', que: 'Sable de hoja curva de un solo filo, asociado a los samuráis.', hist: 'Su forja es un oficio muy especializado y se considera un objeto de arte.', hoy: 'Se exhibe en museos y su compra y transporte están regulados. Consulta la normativa antes de comprar una.' },
  { id: 'ukiyoe', c: 'arte', n: 'Estampa ukiyo-e', jp: '浮世絵', ro: 'ukiyo-e', que: 'Grabado en madera, a menudo en color, que muestra escenas, paisajes y personajes.', hist: 'Se desarrolló sobre todo en la época Edo.', hoy: 'Se conservan en museos y hay reproducciones muy extendidas.' },
  { id: 'kokeshi', c: 'arte', n: 'Muñeca kokeshi', jp: 'こけし', ro: 'kokeshi', que: 'Muñeca de madera torneada, sin brazos ni piernas.', hist: 'Se asocia a la región de Tōhoku, al norte de Honshū.', hoy: 'Se vende como artesanía y recuerdo.' },
  { id: 'hanko', c: 'arte', n: 'Sello personal', jp: '判子', ro: 'hanko', que: 'Sello con el apellido que sirve de firma en muchos trámites.', hist: 'Su uso como firma está muy extendido desde hace siglos.', hoy: 'Aún se usa en bancos y contratos, aunque cada vez menos.' },
  { id: 'noren', c: 'casa', n: 'Noren', jp: '暖簾', ro: 'noren', que: 'Cortina corta de tela que cuelga en la entrada de tiendas y restaurantes.', hist: 'Sirve de rótulo y de protección contra el polvo y el sol.', hoy: 'Si está colgada, suele indicar que el local está abierto.' },
  { id: 'furin', c: 'casa', n: 'Campanilla de viento', jp: '風鈴', ro: 'fūrin', que: 'Pequeña campana de vidrio o metal con una tira de papel.', hist: 'Se asocia al verano.', hoy: 'Cuelga en casas, tiendas y templos.' },
  { id: 'daruma', c: 'fiesta', n: 'Daruma', jp: '達磨', ro: 'daruma', que: 'Figura redonda roja, sin ojos, que representa a un patriarca del budismo zen.', hist: 'Se pinta un ojo al pedir un deseo y el otro al cumplirlo.', hoy: 'Se compra para empezar proyectos y se vende en santuarios y templos.' },
  { id: 'omamori', c: 'fiesta', n: 'Omamori', jp: 'お守り', ro: 'omamori', que: 'Amuleto de tela, comprado en santuarios o templos, para protección o suerte.', hist: 'Existen para temas concretos: salud, estudios, viajes...', hoy: 'Se suele cambiar una vez al año.' },
  { id: 'maneki', c: 'fiesta', n: 'Maneki-neko', jp: '招き猫', ro: 'maneki-neko', que: 'Figura de un gato con la pata levantada, que atrae clientes.', hist: 'Su origen se explica con varias leyendas y no hay una versión única comprobada.', hoy: 'Se ve en comercios y restaurantes.' },
  { id: 'koinobori', c: 'fiesta', n: 'Koinobori', jp: '鯉のぼり', ro: 'koinobori', que: 'Banderas en forma de carpa que se cuelgan en primavera.', hist: 'Se relacionan con el Día de los Niños, el 5 de mayo.', hoy: 'Se ven en patios, ríos y parques en torno a esas fechas.' }
];

/* ---------- 10 · El Japón que celebra (borrador; sin fechas de un año concreto) ---------- */
export const FEST_NOTA = 'Las fechas son habituales, no de un año concreto. Antes de planear un viaje en torno a una fiesta, confirma el día exacto en la fuente oficial del lugar.';
export const FEST = [
  { id: 'hatsumode', m: 1, n: 'Hatsumode', jp: '初詣', cuando: 'Primeros días de enero', donde: 'Todo el país', que: 'Primera visita del año a un santuario o templo para pedir un buen año.', ojo: 'Los lugares más conocidos se llenan de gente.' },
  { id: 'setsubun', m: 2, n: 'Setsubun', jp: '節分', cuando: 'Alrededor del 3 de febrero', donde: 'Todo el país', que: 'Víspera del inicio de la primavera en el calendario tradicional. Se lanzan judías de soja para alejar la mala suerte.', ojo: 'La fecha puede variar un día según el año.' },
  { id: 'sapporo', m: 2, n: 'Festival de la Nieve de Sapporo', jp: 'さっぽろ雪まつり', cuando: 'Febrero, normalmente una semana', donde: 'Sapporo, Hokkaidō', que: 'Esculturas de nieve y hielo en el centro de la ciudad.', ojo: 'Confirma las fechas del año en la web oficial.' },
  { id: 'hina', m: 3, n: 'Hina-matsuri', jp: '雛祭り', cuando: '3 de marzo', donde: 'Todo el país', que: 'Día de las niñas: se exponen muñecas tradicionales en las casas.', ojo: 'Se celebra sobre todo en familia.' },
  { id: 'hanami', m: 4, n: 'Hanami', jp: '花見', cuando: 'Finales de marzo y abril; cambia con el año y la región', donde: 'Todo el país', que: 'Ver los cerezos en flor, a menudo con picnic bajo los árboles.', ojo: 'La floración se adelanta o se retrasa según el tiempo; hay previsiones oficiales cada año.' },
  { id: 'koinobori-f', m: 5, n: 'Día de los Niños', jp: 'こどもの日', cuando: '5 de mayo', donde: 'Todo el país', que: 'Se cuelgan las koinobori, banderas con forma de carpa.', ojo: 'Es fiesta nacional.' },
  { id: 'tanabata', m: 7, n: 'Tanabata', jp: '七夕', cuando: '7 de julio, y en algunas zonas en agosto', donde: 'Todo el país', que: 'Se escriben deseos en tiras de papel y se cuelgan de ramas de bambú.', ojo: 'La fecha cambia según la región.' },
  { id: 'gion', m: 7, n: 'Gion Matsuri', jp: '祇園祭', cuando: 'Todo el mes de julio', donde: 'Kioto', que: 'Una de las fiestas más conocidas del país, con grandes carrozas y procesiones.', ojo: 'Los días de procesión principal tienen fechas concretas cada año; consulta la fuente oficial.' },
  { id: 'obon', m: 8, n: 'Obon', jp: 'お盆', cuando: 'Mediados de agosto; en algunas zonas en julio', donde: 'Todo el país', que: 'Época en que se recuerda a los antepasados, con danzas en las calles y linternas.', ojo: 'Muchas personas viajan a sus pueblos y el transporte se llena.' },
  { id: 'awa', m: 8, n: 'Awa Odori', jp: '阿波おどり', cuando: 'Mediados de agosto, durante Obon', donde: 'Tokushima, Shikoku', que: 'Desfile de danza con grupos que recorren las calles.', ojo: 'Reserva con tiempo: es una fecha muy solicitada.' },
  { id: 'tsukimi', m: 9, n: 'Tsukimi', jp: '月見', cuando: 'Septiembre u octubre, según la luna', donde: 'Todo el país', que: 'Contemplar la luna llena del otoño con dulces de arroz y pampas.', ojo: 'La fecha depende del calendario lunar de cada año.' },
  { id: 'momiji', m: 11, n: 'Momijigari', jp: '紅葉狩り', cuando: 'Noviembre, según la altitud y la región', donde: 'Todo el país', que: 'Salir a ver las hojas rojas del otoño.', ojo: 'El color llega antes en el norte y en las montañas.' },
  { id: 'shichigosan', m: 11, n: 'Shichi-go-san', jp: '七五三', cuando: 'Alrededor del 15 de noviembre', donde: 'Todo el país', que: 'Se visita un santuario con niñas y niños de tres, cinco y siete años, a menudo con kimono.', ojo: 'Se celebra sobre todo en familia, algunas visitas se hacen un fin de semana cercano.' },
  { id: 'joya', m: 12, n: 'Joya no kane', jp: '除夜の鐘', cuando: '31 de diciembre, a medianoche', donde: 'Todo el país', que: 'Los templos hacen sonar la campana 108 veces para despedir el año.', ojo: 'Algunos templos limitan la entrada por la afluencia.' }
];
export const MESES = ['', 'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

/* ---------- 04 · Las máquinas que sorprenden (simulaciones; borrador) ---------- */
export const SIMS = [
  { id: 'tickets', t: 'Máquina de tickets del restaurante', intro: 'En muchos restaurantes de ramen o de menú fijo se pide en una máquina antes de sentarse.', pasos: [
    { q: 'Entras al local y hay una máquina junto a la puerta. ¿Qué haces primero?', op: [
      { t: 'Me siento y espero a que me atiendan', ok: 0, fb: 'En los sitios con máquina, se suele pedir antes de sentarse. Si dudas, pregunta al personal o mira si hay un cartel.' },
      { t: 'Miro la máquina y elijo mi plato', ok: 1, fb: 'Bien: lo habitual es elegir en la máquina y llevar el ticket al personal.' } ] },
    { q: 'La máquina no tiene botones con texto que entiendas. ¿Qué haces?', op: [
      { t: 'Busco fotos o un botón de idioma', ok: 1, fb: 'Muchas máquinas llevan fotos, números o un botón de idioma. Si no, el personal suele ayudar con gestos.' },
      { t: 'Pulso al azar', ok: 0, fb: 'Mejor no: puede salir un plato que no quieres. Pide ayuda en vez de adivinar.' } ] },
    { q: 'Normalmente, ¿cuándo se mete el dinero?', op: [
      { t: 'Antes de pulsar el botón del plato', ok: 1, fb: 'En muchas máquinas hay que meter primero el dinero. Algunas aceptan tarjeta o móvil; otras, solo efectivo. Mira lo que indique.' },
      { t: 'Después de recibir el plato', ok: 0, fb: 'Con máquina de tickets se paga antes de que te sirvan.' } ] },
    { q: 'La máquina te da un ticket. ¿Qué haces con él?', op: [
      { t: 'Se lo doy al personal y me siento', ok: 1, fb: 'Ese ticket es tu pedido. En algunos locales dejan que elijas sitio; en otros, te indican uno.' },
      { t: 'Me lo guardo en el bolsillo', ok: 0, fb: 'El personal necesita el ticket para preparar tu plato.' } ] } ] },
  { id: 'taquilla', t: 'Taquilla de estación', intro: 'Las estaciones y algunos centros comerciales tienen consignas de monedas o con pago electrónico.', pasos: [
    { q: 'Buscas dónde dejar la maleta unas horas. ¿Qué miras antes de elegir taquilla?', op: [
      { t: 'El tamaño y si me cabe la maleta', ok: 1, fb: 'Las taquillas son de varios tamaños y no siempre caben maletas grandes. Mira el tamaño antes de pagar.' },
      { t: 'Ninguna cosa: abro la primera libre', ok: 0, fb: 'Si no cabe, perderás tiempo y puede que dinero. Revisa el tamaño primero.' } ] },
    { q: 'Metes la maleta y cierras. ¿Qué haces con la llave o el código?', op: [
      { t: 'Lo guardo con cuidado: lo necesitaré para abrir', ok: 1, fb: 'Algunas taquillas dan una llave; otras, un código o un recibo. Haz una foto del recibo por si lo pierdes.' },
      { t: 'Lo tiro, ya terminé', ok: 0, fb: 'Sin llave, código o recibo, recuperar la maleta puede ser complicado.' } ] },
    { q: '¿Qué conviene comprobar sobre el tiempo?', op: [
      { t: 'El tiempo máximo y a qué hora cierra la zona', ok: 1, fb: 'Muchas tienen un máximo de días o un horario. Consulta el cartel o pregunta en información.' },
      { t: 'Nada: puedo dejarla para siempre', ok: 0, fb: 'Hay límites de tiempo y, pasado el plazo, el contenido puede retirarse.' } ] },
    { q: 'No encuentras taquillas libres. ¿Qué alternativa existe?', op: [
      { t: 'Preguntar por consigna con personal o por servicio de envío de equipaje', ok: 1, fb: 'Muchas estaciones y hoteles tienen consigna con personal, y hay servicios de envío de equipaje. Consulta cuál hay en tu zona.' },
      { t: 'Dejar la maleta en el suelo', ok: 0, fb: 'Es mejor no dejar equipaje sin vigilancia.' } ] } ] },
  { id: 'pantalla', t: 'Pedido en la mesa con pantalla', intro: 'En algunos restaurantes se pide desde una tableta de la mesa, también con cinta de sushi.', pasos: [
    { q: 'Te sientas en una mesa con una tableta. ¿Qué buscas primero?', op: [
      { t: 'El botón de idioma', ok: 1, fb: 'Muchas tabletas ofrecen varios idiomas. Si no lo hay, las fotos ayudan.' },
      { t: 'Llamo a gritos al personal', ok: 0, fb: 'No hace falta: la tableta o un botón de llamada sirven para eso.' } ] },
    { q: 'Eliges tus platos. ¿Qué haces antes de confirmar?', op: [
      { t: 'Reviso cantidades y platos', ok: 1, fb: 'Algunos platos llegan en raciones de dos piezas o más. Revisar evita sorpresas.' },
      { t: 'Confirmo sin mirar', ok: 0, fb: 'Revisar antes evita pedidos no deseados.' } ] },
    { q: '¿Cómo suele hacerse el pago en estos locales?', op: [
      { t: 'Con una cuenta que se paga a la salida, en caja o en una máquina', ok: 1, fb: 'En muchos locales se paga al salir, a veces en una máquina y otras en caja. Fíjate en el cartel o pregunta.' },
      { t: 'Siempre dejo propina en la mesa', ok: 0, fb: 'En Japón no es costumbre dejar propina, y no suele hacer falta.' } ] } ] }
];

/* ---------- 08 · Tu universo japonés (borrador) ---------- */
export const AFICIONES = [['anime', 'Anime y manga'], ['arquitectura', 'Arquitectura y arte moderno'], ['jardines', 'Jardines'], ['foto', 'Fotografía'], ['comida', 'Comida y mercados'], ['naturaleza', 'Naturaleza y senderismo'], ['artesania', 'Artesanía'], ['samurai', 'Castillos e historia samurái'], ['tecnologia', 'Tecnología y tiendas']];
export const LUGARES = [
  { id: 'akihabara', n: 'Akihabara', ciu: 'Tokio', ints: ['anime', 'tecnologia'], por: 'Barrio de tiendas de electrónica, videojuegos, manga y cultura otaku.', ojo: 'Los horarios cambian según la tienda.' },
  { id: 'ghibli', n: 'Museo Ghibli', ciu: 'Mitaka (Tokio)', ints: ['anime'], por: 'Museo dedicado a los estudios de animación Ghibli.', ojo: 'Las entradas se compran con antelación: consulta la web oficial.' },
  { id: 'nakano', n: 'Nakano Broadway', ciu: 'Tokio', ints: ['anime', 'tecnologia'], por: 'Centro comercial con tiendas especializadas en coleccionismo y cultura pop.', ojo: 'Comprueba los horarios de cada tienda.' },
  { id: 'naoshima', n: 'Isla de Naoshima', ciu: 'Mar interior de Seto', ints: ['arquitectura'], por: 'Isla conocida por sus museos y arte contemporáneo al aire libre.', ojo: 'Requiere organizar transporte y, en algunos museos, reserva.' },
  { id: 'kanazawa21', n: 'Museo del siglo XXI', ciu: 'Kanazawa', ints: ['arquitectura'], por: 'Museo de arte contemporáneo de planta circular, en el centro de la ciudad.', ojo: 'Algunas zonas son gratuitas y otras de pago: consulta la web oficial.' },
  { id: 'kenrokuen', n: 'Kenroku-en', ciu: 'Kanazawa', ints: ['jardines', 'foto'], por: 'Uno de los jardines paisajísticos más conocidos del país.', ojo: 'Cambia según la estación; consulta horarios y entrada.' },
  { id: 'ritsurin', n: 'Jardín Ritsurin', ciu: 'Takamatsu', ints: ['jardines', 'foto'], por: 'Gran jardín con estanques, pinos y colinas.', ojo: 'Confirma horarios en la web oficial.' },
  { id: 'shinjukugyoen', n: 'Shinjuku Gyoen', ciu: 'Tokio', ints: ['jardines'], por: 'Parque amplio en pleno Tokio, con zonas de estilo japonés, francés e inglés.', ojo: 'Consulta días de cierre y entrada.' },
  { id: 'fushimi', n: 'Fushimi Inari', ciu: 'Kioto', ints: ['foto'], por: 'Santuario con miles de torii rojos que suben por la montaña.', ojo: 'Se llena a ciertas horas; las primeras suelen ser más tranquilas.' },
  { id: 'arashiyama', n: 'Bosque de bambú de Arashiyama', ciu: 'Kioto', ints: ['foto', 'naturaleza'], por: 'Camino entre bambúes altos al oeste de Kioto.', ojo: 'Se llena en horas centrales.' },
  { id: 'nishiki', n: 'Mercado Nishiki', ciu: 'Kioto', ints: ['comida'], por: 'Calle de mercado con puestos de comida y productos locales.', ojo: 'Los horarios dependen del puesto.' },
  { id: 'dotonbori', n: 'Dōtonbori', ciu: 'Osaka', ints: ['comida', 'foto'], por: 'Zona de canal con carteles luminosos y mucha comida callejera.', ojo: 'Es una zona muy concurrida.' },
  { id: 'kumano', n: 'Kumano Kodō', ciu: 'Península de Kii', ints: ['naturaleza'], por: 'Red de antiguos caminos de peregrinación entre montañas.', ojo: 'Requiere planificar etapas y alojamiento con tiempo.' },
  { id: 'kamikochi', n: 'Kamikochi', ciu: 'Alpes japoneses', ints: ['naturaleza', 'foto'], por: 'Valle de montaña con rutas a pie junto a un río.', ojo: 'Solo se puede visitar en parte del año: consulta la temporada.' },
  { id: 'kanazawa-oro', n: 'Hoja de oro de Kanazawa', ciu: 'Kanazawa', ints: ['artesania'], por: 'La ciudad es conocida por su artesanía con hoja de oro.', ojo: 'Los talleres suelen necesitar reserva.' },
  { id: 'arita', n: 'Arita', ciu: 'Kyūshū', ints: ['artesania'], por: 'Localidad conocida por su porcelana.', ojo: 'Algunas fechas del año concentran visitantes.' },
  { id: 'himeji', n: 'Castillo de Himeji', ciu: 'Himeji', ints: ['samurai', 'arquitectura', 'foto'], por: 'Uno de los castillos mejor conservados del país.', ojo: 'Confirma horarios y accesos en la web oficial.' },
  { id: 'matsumoto', n: 'Castillo de Matsumoto', ciu: 'Matsumoto', ints: ['samurai', 'foto'], por: 'Castillo de madera oscura sobre un foso, conocido como el «castillo del cuervo».', ojo: 'Consulta el aforo en días de más visitas.' }
];

/* ---------- 07 · Japón en los doce meses (borrador; patrones generales, sin temperaturas ni fechas) ---------- */
export const REGIONES = [['norte', 'Norte (Hokkaidō y Tōhoku)'], ['centro', 'Centro (Tokio, Kioto, Osaka)'], ['sur', 'Sur (Kyūshū y Okinawa)']];
export const MESES_NOTA = 'Son patrones generales de cada mes, no previsiones. El tiempo cambia de un año a otro y de una zona a otra: antes de viajar, mira la previsión de la Agencia Meteorológica de Japón (JMA) y de la zona concreta.';
export const MES12 = [
  null,
  { n: 'Enero', cl: { norte: 'Mucho frío y nieve abundante en Hokkaidō y en la costa del mar de Japón.', centro: 'Frío, con muchos días de cielo despejado y aire seco en la zona de Tokio.', sur: 'Más templado; Okinawa es la zona más suave del país.' }, co: 'Platos calientes de olla (nabe), mandarinas y comida típica de Año Nuevo.', am: 'Año Nuevo: muchos negocios cierran los primeros días y los santuarios se llenan.' },
  { n: 'Febrero', cl: { norte: 'Sigue la nieve; es temporada de esquí y de festivales de nieve.', centro: 'Frío seco; a finales pueden empezar a florecer los ciruelos.', sur: 'Frío suave; en Okinawa pueden florecer cerezos de floración temprana.' }, co: 'Ramen y sopas calientes; fresas de temporada.', am: 'Setsubun y festivales de invierno; buena época para ver nieve.' },
  { n: 'Marzo', cl: { norte: 'Todavía hay nieve en muchas zonas.', centro: 'Transición hacia la primavera; a finales pueden abrir los primeros cerezos en Tokio.', sur: 'Más cálido; los cerezos suelen llegar antes que en el centro.' }, co: 'Dulces con sabor a flor de cerezo y verduras de primavera.', am: 'Empieza el hanami; es época de cambio de curso y de trabajo en muchas empresas.' },
  { n: 'Abril', cl: { norte: 'Deshielo; los cerezos llegan más tarde que en el sur.', centro: 'Cerezos en flor a principios de mes en muchas zonas de Kioto y Tokio, según el año.', sur: 'Agradable y a menudo con algo de lluvia.' }, co: 'Dulces de cerezo y brotes de bambú.', am: 'Hanami muy concurrido; a finales empieza la Golden Week, con muchos desplazamientos por el país.' },
  { n: 'Mayo', cl: { norte: 'Cerezos en Hokkaidō y verde nuevo.', centro: 'Tiempo agradable y paisajes verdes.', sur: 'En Okinawa puede empezar la temporada de lluvias hacia mediados de mes.' }, co: 'Té nuevo de primavera y pescados de temporada.', am: 'Golden Week al principio: transportes y alojamientos muy solicitados.' },
  { n: 'Junio', cl: { norte: 'Más seco y fresco que el resto del país.', centro: 'Temporada de lluvias (tsuyu), con humedad y días nublados.', sur: 'Lluvias; en Okinawa la temporada suele acabar a finales de mes.' }, co: 'Ciruelas (ume) y platos frescos.', am: 'Hortensias en flor en jardines y templos.' },
  { n: 'Julio', cl: { norte: 'Más fresco; en Hokkaidō florecen campos de lavanda.', centro: 'Calor y humedad al terminar las lluvias.', sur: 'Calor intenso y sol.' }, co: 'Fideos fríos, hielo rallado con sirope y anguila.', am: 'Festivales de verano y fuegos artificiales; empieza la temporada de ascenso al monte Fuji.' },
  { n: 'Agosto', cl: { norte: 'El más agradable del norte.', centro: 'Mucho calor y humedad; puede haber tormentas y tifones.', sur: 'Calor fuerte y riesgo de tifón.' }, co: 'Sandía, edamame con cerveza y platos fríos.', am: 'Obon a mediados de mes: muchas personas viajan y el transporte se llena.' },
  { n: 'Septiembre', cl: { norte: 'Empieza a refrescar.', centro: 'Sigue el calor a principios; es época de tifones.', sur: 'Tifones y calor.' }, co: 'Castañas, caqui y primeros productos de otoño.', am: 'Contemplación de la luna (tsukimi) y primeros paisajes de otoño en las montañas.' },
  { n: 'Octubre', cl: { norte: 'Las hojas empiezan a enrojecer.', centro: 'Agradable y templado.', sur: 'Aún cálido, con menos riesgo de tifón al final.' }, co: 'Setas, castañas y pescados de otoño.', am: 'Festivales de cosecha y clima cómodo para caminar.' },
  { n: 'Noviembre', cl: { norte: 'Frío y primeras nieves.', centro: 'Hojas rojas, sobre todo a finales de mes; las noches refrescan.', sur: 'Templado y agradable.' }, co: 'Ostras, caqui y vuelven las ollas calientes.', am: 'Momiji muy concurrido en Kioto; celebración de Shichi-go-san.' },
  { n: 'Diciembre', cl: { norte: 'Nieve y frío intenso.', centro: 'Frío y cielos despejados en el lado del Pacífico.', sur: 'Fresco pero suave.' }, co: 'Ollas calientes y fideos de fin de año.', am: 'Iluminaciones en las ciudades y preparativos de Año Nuevo; campanadas de templos el 31.' }
];

/* ---------- 09 · ¿Sabrías reaccionar? (borrador; basado en fuentes oficiales consultadas el 29-nov-2026) ---------- */
export const SIT_REV = 'Fuentes oficiales consultadas de forma selectiva el 29 de noviembre de 2026. Los números y procedimientos pueden cambiar: comprueba la fuente antes de viajar. Esto no sustituye a las indicaciones de las autoridades en el momento.';
export const F = {
  jnto: ['JNTO · Safety tips', 'https://www.jnto.go.jp/safety-tips/eng/index.html'],
  emerg: ['JNTO · Staying safe in Japan', 'https://www.japan.travel/en/plan/emergencies/'],
  hot: ['JNTO · Japan Visitor Hotline', 'https://www.japan.travel/en/plan/hotline/'],
  mofa: ['Ministerio de Asuntos Exteriores de Japón · Emergency numbers', 'https://www.mofa.go.jp/j_info/visit/visa/pdfs/leaflet_living_en.pdf'],
  sal: ['JNTO · Información en caso de enfermedad o lesión', 'https://www.japan.travel/en/practical-coronavirus-information/in-case-of-emergency/'],
  emb: ['Embajada de España en Tokio · Recomendaciones de viaje', 'https://www.exteriores.gob.es/Embajadas/Tokio/es/ViajarA/Paginas/Recomendaciones-de-viaje.aspx']
};
export const SITUACIONES = [
  { id: 'terremoto', t: 'Estás dentro de un edificio y empieza a temblar', op: ['Salgo corriendo a la calle', 'Mantengo la calma y me quedo dentro hasta que sea seguro salir', 'Subo en el ascensor para bajar antes'], ok: 1,
    haz: ['Las alertas tempranas de terremoto se emiten por televisión, radio y teléfonos móviles: si recibes una, mantén la calma y prioriza tu seguridad.', 'La mayoría de los edificios de Japón resisten bastante bien los terremotos: si estás dentro, quédate hasta que sea seguro salir.'], f: ['jnto'] },
  { id: 'tsunami', t: 'Tras un terremoto fuerte suena un aviso de tsunami', op: ['Voy a la playa a ver si llega', 'Evacuo hacia un lugar alto y no vuelvo hasta que cancelen el aviso', 'Espero un rato por si se pasa'], ok: 1,
    haz: ['Tras un terremoto fuerte, o débil pero largo, empieza a evacuar hacia un lugar alto sin juzgar tú el peligro.', 'Quédate en un lugar seguro hasta que se cancele el aviso: puede haber varias olas durante mucho tiempo.'], f: ['jnto'] },
  { id: 'lluvia', t: 'Se anuncian lluvias muy fuertes o vientos intensos para tu zona', op: ['Sigo con mi plan sin mirar nada', 'Consulto la información de la Agencia Meteorológica (JMA) y sigo los avisos', 'Me fío de un mensaje reenviado por redes'], ok: 1,
    haz: ['La JMA emite tres niveles: avisos (advisories) por lluvias o vientos que pueden causar daños, alertas (warnings) por posibles desastres graves y alertas de emergencia cuando hay una posibilidad fuerte de desastre devastador.', 'Consulta la información de la JMA enlazada desde la página oficial de JNTO.'], f: ['jnto'] },
  { id: 'emergencia', t: 'Presencias un accidente grave y hay heridos', op: ['Llamo al 110 (policía) o al 119 (ambulancia y bomberos), según el caso', 'Pido ayuda por redes sociales', 'Espero a que alguien lo haga'], ok: 0,
    haz: ['Policía: 110. Ambulancia y bomberos: 119. Las líneas están abiertas las 24 horas.', 'Se puede llamar desde teléfono fijo, público o móvil.'], f: ['mofa', 'emerg'] },
  { id: 'enfermo', t: 'Te encuentras mal, pero no es una urgencia', op: ['Busco en la guía oficial para viajeros enfermos o llamo a la línea de ayuda al visitante', 'Aguanto hasta volver a España', 'Voy a cualquier farmacia y tomo lo que me den sin explicar'], ok: 0,
    haz: ['La Agencia de Turismo de Japón tiene una guía en línea (Guide for when you are feeling ill) con buscador de centros médicos.', 'La línea Japan Visitor Hotline (050-3816-2787) atiende las 24 horas en inglés, chino y coreano. Para una urgencia, llama al 119.'], f: ['sal', 'hot'] },
  { id: 'pasaporte', t: 'Te roban o pierdes el pasaporte', op: ['No hago nada: ya aparecerá', 'Hago la denuncia en la policía y contacto con la Embajada de España', 'Viajo con una foto del pasaporte'], ok: 1,
    haz: ['Si necesitas que te reexpidan el pasaporte, hará falta un informe de la policía: acude al koban (puesto de policía) más cercano; si estás en un hotel, pide ayuda en recepción.', 'La Embajada de España recomienda, además de contactar con ella, denunciar ante las autoridades japonesas, porque la denuncia puede pedirse a la salida del país.', 'El DNI no es documento válido para viajar a Japón.'], f: ['emerg', 'emb'] },
  { id: 'objeto', t: 'Has perdido algo en la calle o en el transporte', op: ['Acudo a un koban o llamo a objetos perdidos de la policía', 'Doy el objeto por perdido y no pregunto', 'Vuelvo cada día al lugar a buscarlo'], ok: 0,
    haz: ['JNTO indica el koban como lugar al que acudir ante cualquier problema.', 'En su lista de teléfonos útiles aparece un teléfono de objetos perdidos de la policía (0570-550-142); confirma que sigue vigente.'], f: ['emerg', 'hot'] },
  { id: 'ayuda', t: 'Necesitas ayuda y no sabes a quién acudir', op: ['Voy a un koban o llamo a la Japan Visitor Hotline', 'Espero a que alguien pase', 'No pido ayuda'], ok: 0,
    haz: ['Los koban son pequeños puestos de policía repartidos por los barrios.', 'La Japan Visitor Hotline atiende las 24 horas, todo el año, para emergencias, catástrofes naturales e información turística.'], f: ['emerg', 'hot'] }
];
