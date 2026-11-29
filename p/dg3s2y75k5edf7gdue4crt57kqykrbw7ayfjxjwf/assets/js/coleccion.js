/* Selecciones con criterio (piloto editorial, demo): dos colecciones, «Comer Japón» y «Barrios y aficiones».
   Base: PDF «Estrategia de contenido más allá del blog» (29/11/2026). Reglas: no se inventan lugares, visitas, precios,
   testimonios ni autores; una pieza solo se muestra con lo que consta en su fuente; todo está «pendiente» hasta que Japonal
   lo valide; guardar una idea no es una reserva y no se envía nada sin la solicitud confirmada. */
import { esc, href, $, $$, log } from './util.js';
import { ctx } from './ctx.js';

/* Estados editoriales (instrucción 6). Ninguna pieza de la demo pasa de «pendiente de comprobación». */
export const ESTADOS = {
  borrador: { t: 'Borrador', d: 'Encargo editorial: aún no hay recorrido ni selección comprobados.' },
  pendiente: { t: 'Pendiente de comprobación', d: 'Los datos tienen fuente y fecha, pero Japonal todavía no los ha revisado ni aprobado.' },
  revisado: { t: 'Revisado', d: 'Una persona identificada de Japonal ha comprobado los datos y el criterio.' },
  publicado: { t: 'Publicado', d: 'Revisado, con responsable y autorización de imágenes o testimonios.' },
};
/* Tipos de comprobación: cada modalidad se identifica. */
export const COMPROBACION = { documental: 'Revisión documental (web oficial)', visita: 'Visita de una persona de Japonal', conversacion: 'Conversación con el local' };

/* Modelo de una ficha de lugar y de un plan por afición (instrucción 2). Los campos sin comprobar quedan en null: no se rellenan. */
export const FICHAS = [{
  id: 'F-tempura-kondo', tipo: 'ficha', coleccion: 'comer-japon', slug: 'seleccion/comer-japon/tempura-kondo',
  titulo: 'Tempura Kondo', ciudad: 'Tokio', barrio: 'Ginza', ocasion: 'Comida a la que dedicar tiempo',
  estado: 'pendiente', comprobacion: 'documental', fuente: 'Web oficial del restaurante (tempura-kondo.com/en/)', fecha: '29/11/2026', responsable: null,
  relaciones: ['P-libros-cafe'], gustos: ['tiempo'], dondeEncaja: 'Ginza es el barrio de esta ficha. Aún no hay un plan de barrio validado para Ginza.',
  datos: [
    ['Menú de almuerzo', 'Desde 13.200 ¥, con 2 horas de servicio.'],
    ['Menú de cena', 'Desde 22.000 ¥, con 2 horas y 30 minutos.'],
    ['Impuestos', 'Incluidos, según la web del restaurante.'],
    ['Platos', 'No se presupone que ambos menús incluyan los mismos platos.'],
    ['Reservas', 'El teléfono atiende en japonés. Para visitantes internacionales, la web remite a su socio oficial My Concierge Japan. Comprobar condiciones y posibles cargos al reservar.'],
  ],
  sinComprobar: ['Qué pedir', 'Dieta y alergias', 'Accesibilidad', 'Otra elección cercana'],
  reverso: [['Lo que te va a gustar', 'Dedicar una parte del día a la comida.'], ['Lo que conviene saber', 'El tiempo de servicio condiciona la agenda.'], ['Cuándo elegiríamos otra cosa', 'Si buscas una pausa rápida.']],
  nota: 'Ejemplo documental, pendiente de selección por Japonal. Es una propuesta editorial a partir de las condiciones publicadas, no una reseña basada en una visita. Las tres frases del reverso son criterio editorial inferido: Japonal debe aprobarlas antes de firmarlas.',
}, {
  id: 'F-sabouru', tipo: 'ficha', coleccion: 'comer-japon', slug: 'seleccion/comer-japon/sabouru',
  titulo: 'Sabouru', ciudad: 'Tokio', barrio: 'Jimbocho', ocasion: 'Una pausa de café en el barrio de las librerías',
  estado: 'pendiente', comprobacion: 'documental', fuente: 'Asociación de Turismo de Chiyoda (visit-chiyoda.tokyo)', fecha: '29/11/2026', responsable: null,
  relaciones: ['P-libros-cafe'], gustos: ['cafe', 'libros'], dondeEncaja: 'Es una de las dos paradas documentadas del plan «Una mañana entre libros y café», en el barrio de Jimbocho.',
  datos: [
    ['Dirección', '1-11 Kanda-Jimbocho, Chiyoda-ku.'],
    ['Horario', 'De lunes a sábado, de 9:30 a 23:00 (última comanda a las 22:30).'],
    ['Domingos', 'La página lista «domingos y festivos irregulares» junto al horario, pero no dice con claridad que cierre. Comprobar antes de ir.'],
    ['Cómo llegar', 'Frente a la salida A7 de la estación de metro de Jimbocho, o a 6 minutos andando de la estación de Ochanomizu (JR).'],
    ['Teléfono', '03-3291-8404.'],
  ],
  sinComprobar: ['Carta y precios', 'Reservas', 'Formas de pago', 'Dieta y alergias', 'Accesibilidad'],
  reverso: [['Lo que te va a gustar', 'Sentarte en un café de siempre en pleno barrio de librerías.'], ['Lo que conviene saber', 'Los horarios dependen del día: de lunes a sábado según la fuente, y el domingo hay que confirmarlo.'], ['Cuándo elegiríamos otra cosa', 'Si tu único día libre en el barrio es domingo y no has podido confirmar que abre.']],
  nota: 'Datos de la Asociación de Turismo de Chiyoda, sin visita ni revisión de Japonal. Las tres frases del reverso son criterio editorial inferido y necesitan aprobación.',
}, {
  id: 'F-bondy', tipo: 'ficha', coleccion: 'comer-japon', slug: 'seleccion/comer-japon/bondy-jimbocho',
  titulo: 'Bondy Jimbocho (curry)', ciudad: 'Tokio', barrio: 'Jimbocho', ocasion: 'Una comida sencilla de curry, sin salir del barrio',
  estado: 'pendiente', comprobacion: 'documental', fuente: 'Asociación de Turismo de Chiyoda (visit-chiyoda.tokyo); reservas según el texto del restaurante recogido por Tabelog (fuente secundaria)', fecha: '29/11/2026', responsable: null,
  relaciones: ['P-libros-cafe'], gustos: ['sencilla', 'libros'], dondeEncaja: 'Es la segunda parada documentada del plan «Una mañana entre libros y café», en Jimbocho.',
  datos: [
    ['Local', 'Tienda principal de Jimbocho, en el 2.º piso del edificio Kanda Kosho Center (Kanda-Jimbocho 2-3).'],
    ['Horario', 'De 11:00 a 22:30 (última comanda a las 22:00).'],
    ['Cierre', 'Fin de año y Año Nuevo.'],
    ['Cómo llegar', 'A 1 minuto andando de la estación de Jimbocho (75 m, según la fuente).'],
    ['Teléfono', '03-3234-2080.'],
    ['Reservas', 'Tabelog recoge un texto del propio restaurante que dice que no se aceptan reservas y que hay que ir directamente. Fuente secundaria: confirmar.'],
  ],
  sinComprobar: ['Carta y precios', 'Picante y opciones sin carne', 'Dieta y alergias', 'Formas de pago', 'Accesibilidad'],
  reverso: [['Lo que te va a gustar', 'Comer curry de estilo europeo en el barrio que presume de curry.'], ['Lo que conviene saber', 'Si no admite reservas, la espera depende de la hora a la que llegues.'], ['Cuándo elegiríamos otra cosa', 'Si buscas una comida pausada, como la de Tempura Kondo.']],
  nota: 'Datos de la Asociación de Turismo de Chiyoda, sin visita ni revisión de Japonal. Las tres frases del reverso son criterio editorial inferido y necesitan aprobación.',
}
, {
  id: 'F-tenjinbashisuji', tipo: 'ficha', coleccion: 'barrios-y-aficiones', slug: 'seleccion/barrios-y-aficiones/tenjinbashisuji',
  titulo: 'Calle comercial Tenjinbashisuji', ciudad: 'Osaka', barrio: 'Tenma', ocasion: 'Un paseo largo entre tiendas de barrio, sin prisa',
  estado: 'pendiente', comprobacion: 'documental', fuente: 'Oficina de Convenciones y Turismo de Osaka (osaka-info.jp); el aviso del museo, de japan-guide.com (fuente secundaria)', fecha: '29/11/2026', responsable: null,
  relaciones: ['P-osaka-mas-alla'], gustos: ['paseo'], dondeEncaja: 'Es una de las dos paradas del borrador «Osaka más allá de la foto de Dotonbori», en el norte de la ciudad.',
  datos: [
    ['Qué es', 'Calle comercial cubierta de unos 2,6 km que, según la oficina de turismo, se dice que es la más larga de Japón.'],
    ['Tiempo a pie', 'Unos 40 minutos para recorrerla entera, sin contar paradas.'],
    ['Cómo llegar', 'Estaciones Ogimachi, Tenjinbashisuji Rokuchome y Minamimorimachi (Osaka Metro, línea Sakaisuji) y Tenma (JR, línea de circunvalación de Osaka).'],
    ['Horario y cierre', 'Varían según la tienda: no hay un horario único.'],
    ['Dirección', '1-7 Tenjinbashi, Kita-ku, Osaka 530-0041.'],
    ['Fiesta', 'El festival Tenjin se celebra cada año el 24 y el 25 de julio, con desfile de santuarios portátiles y puestos en la calle.'],
    ['Museo de la calle', 'japan-guide.com (fuente secundaria) dice que el Museo de la Vivienda y la Vida de Osaka está cerrado por reformas hasta el 5 de enero de 2027. Confirmar antes de ir.'],
  ],
  sinComprobar: ['Dónde comer, con nombre', 'Precios', 'Qué tiendas merecen la pena', 'Mejor hora del día', 'Accesibilidad'],
  reverso: [['Lo que te va a gustar', 'Ver un Osaka cotidiano, con tiendas de barrio, lejos de los focos más fotografiados.'], ['Lo que conviene saber', 'Cada tienda tiene su propio horario y día de cierre; hay que comprobarlo antes de planificar una compra concreta.'], ['Cuándo elegiríamos otra cosa', 'Si solo tienes una hora libre: recorrerla entera ya son unos 40 minutos, sin paradas.']],
  nota: 'Datos de la oficina de turismo de Osaka, sin visita ni revisión de Japonal. Las tres frases del reverso son criterio editorial inferido y necesitan aprobación.',
}, {
  id: 'F-nakazakicho', tipo: 'ficha', coleccion: 'barrios-y-aficiones', slug: 'seleccion/barrios-y-aficiones/nakazakicho',
  titulo: 'Nakazakicho', ciudad: 'Osaka', barrio: 'Nakazakicho', ocasion: 'Una tarde de cafés en casas antiguas',
  estado: 'pendiente', comprobacion: 'documental', fuente: 'Oficina de Convenciones y Turismo de Osaka (osaka-info.jp); lo del efectivo, de tfp-group.co.jp (fuente secundaria)', fecha: '29/11/2026', responsable: null,
  relaciones: ['P-osaka-mas-alla'], gustos: ['cafe', 'paseo'], dondeEncaja: 'Es la otra parada del borrador «Osaka más allá de la foto de Dotonbori», junto a la zona de Umeda.',
  datos: [
    ['Qué es', 'Una zona al norte de Hankyu Umeda con cafés, tiendas de objetos y ropa de segunda mano en casas antiguas.'],
    ['Por qué quedan casas antiguas', 'Según la oficina de turismo, el barrio no sufrió los bombardeos de la guerra y conserva muchas casas de más de cien años.'],
    ['Cómo llegar', 'Estación Nakazakicho (Osaka Metro, línea Tanimachi). La página indica que está a unos 10 minutos a pie de Hankyu Umeda.'],
    ['Dirección', 'Nakazaki, Kita-ku, Osaka 530-0016.'],
    ['Horario', 'La página no da un horario del barrio: cada local tiene el suyo.'],
    ['Pagos', 'tfp-group.co.jp (fuente secundaria) dice que muchos cafés y tiendas pequeñas solo aceptan efectivo. Confirmar.'],
  ],
  sinComprobar: ['Qué café elegir, con horario', 'Precios', 'Días de cierre', 'Dieta y alergias', 'Accesibilidad'],
  reverso: [['Lo que te va a gustar', 'Pasear entre casas antiguas con cafés pequeños, a pocos minutos de una gran estación.'], ['Lo que conviene saber', 'No hay horario del barrio: cada local abre y cierra a su manera, y algunos pueden aceptar solo efectivo.'], ['Cuándo elegiríamos otra cosa', 'Si buscas una comida formal o con reserva: el barrio es más de cafés y paseo.']],
  nota: 'Datos de la oficina de turismo de Osaka, sin visita ni revisión de Japonal. Las tres frases del reverso son criterio editorial inferido y necesitan aprobación.',
}, {
  id: 'F-kuromon', tipo: 'ficha', coleccion: 'comer-japon', slug: 'seleccion/comer-japon/mercado-kuromon',
  titulo: 'Mercado de Kuromon', ciudad: 'Osaka', barrio: 'Nipponbashi (Minami)', ocasion: 'Comer de pie entre puestos, mejor de día',
  estado: 'pendiente', comprobacion: 'documental', fuente: 'Fuentes secundarias: Live Japan y Explore Osaka. La web oficial del mercado (kuromon.com) no se pudo abrir el 29/11/2026', fecha: '29/11/2026', responsable: null,
  relaciones: ['P-osaka-mas-alla'], gustos: ['mercado'], dondeEncaja: 'No va en la misma mañana que Tenma y Nakazakicho: está en el sur de la ciudad (Minami). Queda como alternativa de comida del plan.',
  datos: [
    ['Qué es', 'Mercado cubierto de unos 580 a 600 metros (según la fuente) con puestos de pescado, carne, verdura y comida para tomar allí.'],
    ['Cómo llegar', 'Cerca de la estación de Nipponbashi (líneas Sakaisuji y Sennichimae), salida 10, según Live Japan.'],
    ['Horario', 'Varía según el puesto. Explore Osaka dice que la mayoría abre de 8:00 a 18:00 y que muchos de pescado cierran antes de las 16:30. Fuente secundaria: confirmar.'],
    ['Cierre', 'Varía según la tienda.'],
    ['Teléfono', '06-6631-0007 (según varias fuentes; Live Japan indica que atiende solo en japonés).'],
  ],
  sinComprobar: ['Datos de la web oficial', 'Normas de comer andando', 'Precios', 'Dieta y alergias', 'Accesibilidad'],
  reverso: [['Lo que te va a gustar', 'Probar producto fresco en el mercado donde compra la ciudad.'], ['Lo que conviene saber', 'Es una visita de día: muchos puestos cierran por la tarde y cada uno tiene su horario.'], ['Cuándo elegiríamos otra cosa', 'Si quieres cenar o sentarte con calma: muchos puestos ya habrán cerrado.']],
  nota: 'Datos de fuentes secundarias porque la web oficial no se pudo leer. Sin visita ni revisión de Japonal. Las tres frases del reverso son criterio editorial inferido y necesitan aprobación.',
}, {
  id: 'F-nishiki', tipo: 'ficha', coleccion: 'comer-japon', slug: 'seleccion/comer-japon/mercado-nishiki',
  titulo: 'Mercado de Nishiki', ciudad: 'Kioto', barrio: 'Nakagyo (Nishikikoji)', ocasion: 'Comprar y probar entre puestos, de pie y sin prisa',
  estado: 'pendiente', comprobacion: 'documental', fuente: 'Asociación del Mercado de Nishiki (kyoto-nishiki.or.jp) y guía oficial de turismo de Kioto (kyoto.travel)', fecha: '29/11/2026', responsable: null,
  relaciones: [], gustos: ['mercado'], dondeEncaja: 'Es el mercado de comida del centro de Kioto. Su ficha hermana es el Nishiki Yatai Mura, un local con puestos dentro del mismo mercado. Aún no hay un plan de barrio validado para Kioto.',
  datos: [
    ['Qué es', 'Un pasillo de unos 400 metros, entre Teramachi y Takakura, con pescado, carne, secos, platos preparados, yuba y verduras de Kioto. Se le conoce como «la cocina de Kioto».'],
    ['Dirección', 'Nishikikoji, entre Teramachi y Takakura, Nakagyo-ku, Kioto.'],
    ['Horario', 'No hay un horario común: cada tienda fija el suyo y la web oficial remite a cada una.'],
    ['Cierre', 'No hay día de cierre general. La web oficial avisa de que muchas tiendas cierran los miércoles. A fin de año la mayoría abre, pero muchas cierran del 1 al 3 de enero.'],
    ['Norma para visitantes', 'Tanto la web del mercado como la guía oficial de turismo piden no caminar mientras se come: se come delante de la tienda donde se ha comprado o dentro.'],
    ['Accesibilidad', 'La web oficial dice que no hay restricciones para ir en silla de ruedas porque es una calle pública. No es una garantía de que cada tienda sea accesible.'],
  ],
  sinComprobar: ['Qué puesto elegir', 'Precios', 'Formas de pago', 'Dieta y alergias', 'Mejor hora del día'],
  reverso: [['Lo que te va a gustar', 'Probar producto de temporada en el mercado que abastece a la ciudad.'], ['Lo que conviene saber', 'No se come andando, y cada tienda abre y cierra a su manera; muchas descansan los miércoles.'], ['Cuándo elegiríamos otra cosa', 'Si solo puedes ir un miércoles o los primeros días de enero: muchas tiendas estarán cerradas.']],
  nota: 'Datos de la web de la asociación del mercado y de la guía oficial de turismo de Kioto, sin visita ni revisión de Japonal. Las tres frases del reverso son criterio editorial inferido y necesitan aprobación.',
}, {
  id: 'F-nishiki-yatai', tipo: 'ficha', coleccion: 'comer-japon', slug: 'seleccion/comer-japon/nishiki-yatai-mura',
  titulo: 'Nishiki Yatai Mura', ciudad: 'Kioto', barrio: 'Nakagyo (Nishikikoji)', ocasion: 'Sentarte a comer en pleno mercado, eligiendo entre varios puestos',
  estado: 'pendiente', comprobacion: 'documental', fuente: 'Ficha del local en la web de la asociación del Mercado de Nishiki (kyoto-nishiki.or.jp)', fecha: '29/11/2026', responsable: null,
  relaciones: [], gustos: ['mercado', 'tiempo'], dondeEncaja: 'Está dentro del Mercado de Nishiki: es el sitio donde, según su ficha, se puede comer en el propio mercado.',
  datos: [
    ['Qué es', 'Un local con una fila de puestos donde se ofrece sashimi, ostras, bol de marisco, bistec de wagyu, marisco a la parrilla y tempura de marisco.'],
    ['Cómo se come', 'La planta baja es para tomar de pie; en el primer piso hay una zona para comer sentado.'],
    ['Dirección', '489-3 Nakauoya-cho, Nakagyo-ku, Kioto.'],
    ['Horario', 'De 9:00 a 19:30.'],
    ['Cierre', 'Sin día fijo; la ficha dice «irregular».'],
    ['Bebida', 'La ficha dice que el primer sake cuesta 100 ¥, y que hay cerveza y sakes de la región. Confirmar si la oferta sigue vigente.'],
    ['Teléfono', 'La ficha indica que no tiene.'],
  ],
  sinComprobar: ['Precios de los platos', 'Reservas', 'Formas de pago', 'Dieta y alergias', 'Accesibilidad'],
  reverso: [['Lo que te va a gustar', 'Comer varias cosas distintas en un mismo sitio, dentro del mercado.'], ['Lo que conviene saber', 'No consta teléfono ni reserva, y la planta baja es para tomar de pie.'], ['Cuándo elegiríamos otra cosa', 'Si necesitas reservar mesa para un grupo: la ficha no da ningún canal.']],
  nota: 'Datos de la ficha del local en la web de la asociación del mercado, sin visita ni revisión de Japonal. Las tres frases del reverso son criterio editorial inferido y necesitan aprobación.',
}, {
  id: 'F-kobachiya', tipo: 'ficha', coleccion: 'comer-japon', slug: 'seleccion/comer-japon/uratemma-kobachiya',
  titulo: 'Uratemma Kobachiya', ciudad: 'Osaka', barrio: 'Tenma (Ura-Tenma)', ocasion: 'Cenar de izakaya en el callejón de bares de Tenma',
  estado: 'pendiente', comprobacion: 'documental', fuente: 'Ficha del local en Tabelog, con la información publicada por el propio restaurante (fuente comercial)', fecha: '29/11/2026', responsable: null,
  relaciones: ['P-osaka-mas-alla'], gustos: ['tiempo'], dondeEncaja: 'Es el sitio candidato para sentarse a comer en el borrador «Osaka más allá de la foto de Dotonbori», cerca de Tenma. Aún sin horario comprobado.',
  datos: [
    ['Qué es', 'Un izakaya (taberna) de marisco y cocina japonesa, en el callejón Ura-Tenma Tenjin Yokocho.'],
    ['Dirección', '8-6 Ikeda-cho, Kita-ku, Osaka (裏天満天神横丁).'],
    ['Cómo llegar', 'A unos 4 minutos andando de la estación de Tenma (JR, línea de circunvalación de Osaka), según la ficha.'],
    ['Reservas', 'La ficha indica que se puede reservar. Teléfono para reservas y consultas: 050-5590-7322.'],
    ['Presupuesto', 'La ficha da un rango de 3.000 a 3.999 ¥ por persona; los menús que cita llevan 2 horas de bebida libre, para 2 o más personas, y se reservan antes de las 21:00 del día anterior.'],
    ['Pago', 'Tarjetas VISA y JCB y pago con código QR (PayPay). No admite dinero electrónico. La ficha no dice si acepta efectivo.'],
    ['Tabaco', 'La ficha dice que se puede fumar y que no hay asientos para no fumadores. Puede no estar actualizado: confirmar.'],
  ],
  sinComprobar: ['Horario y días de cierre (el campo está vacío en la fuente)', 'Fecha de actualización de la ficha', 'Qué pedir', 'Dieta y alergias', 'Accesibilidad'],
  reverso: [['Lo que te va a gustar', 'Cenar en un callejón de bares de barrio, lejos de la zona más fotografiada de Osaka.'], ['Lo que conviene saber', 'Según la ficha se puede fumar dentro y no hay zona para no fumadores, y el horario no consta: hay que confirmarlo.'], ['Cuándo elegiríamos otra cosa', 'Si viajas con niños o te molesta el humo, o si solo puedes comer de día.']],
  nota: 'Datos de una ficha comercial publicada por el propio local (Tabelog), sin visita ni revisión de Japonal y sin horario. Las tres frases del reverso son criterio editorial inferido y necesitan aprobación.',
}, {
  id: 'F-tsukiji', tipo: 'ficha', coleccion: 'comer-japon', slug: 'seleccion/comer-japon/mercado-exterior-tsukiji',
  titulo: 'Mercado exterior de Tsukiji', ciudad: 'Tokio', barrio: 'Tsukiji', ocasion: 'Comprar y comer marisco entre puestos, por la mañana',
  estado: 'pendiente', comprobacion: 'documental', fuente: 'Turismo de Tokio (gotokyo.org) y asociación del mercado (tsukiji.or.jp)', fecha: '29/11/2026', responsable: null,
  relaciones: [], gustos: ['mercado', 'tiempo'], dondeEncaja: 'Es el mercado de Tokio de esta selección: cerca de Ginza, pensado para ir por la mañana y con cada tienda con su propio horario.',
  datos: [
    ['Dirección', '4-16-2 Tsukiji, Chuo-ku, Tokio.'],
    ['Cómo llegar', 'A 1 minuto andando de la estación Tsukijishijo (línea Oedo, salida A1) o de la estación Tsukiji (línea Hibiya, salidas 1 y 2).'],
    ['Mejor hora', 'Según Turismo de Tokio, entre las 9:00 y las 13:00, cuando hay más ambiente; la mayoría de tiendas cierra antes de la tarde.'],
    ['Horario de la asociación', 'De 9:00 a 14:00 para el público (de 6:00 a 9:00, compradores profesionales). Cada tienda tiene su propio horario.'],
    ['Cierres', 'Turismo de Tokio dice que cierra miércoles, domingos y festivos, así que muchas tiendas están cerradas esos días. El calendario de la asociación sigue el del mercado mayorista y recuerda que cada tienda marca el suyo.'],
    ['Normas', 'No se come andando: hay que comer en el local o en la zona indicada. Fumar solo en zonas habilitadas, y se pide preguntar antes de hacer fotos.'],
  ],
  sinComprobar: ['Qué puestos concretos', 'Precios', 'Formas de pago', 'Dieta y alergias (marisco)', 'Accesibilidad'],
  reverso: [['Lo que te va a gustar', 'Probar marisco y comida de mercado a primera hora, en un barrio muy cerca de Ginza.'], ['Lo que conviene saber', 'Conviene ir por la mañana y no en miércoles ni domingo; no se come caminando.'], ['Cuándo elegiríamos otra cosa', 'Si solo puedes ir por la tarde, en domingo o en miércoles: muchas tiendas estarán cerradas.']],
  nota: 'Datos de Turismo de Tokio y de la asociación del mercado, sin visita ni revisión de Japonal. Otras guías dan horarios algo distintos (por ejemplo, desde las 5:00): no se han usado. Las tres frases del reverso son criterio editorial inferido y necesitan aprobación.',
}, {
  id: 'F-yanaka-ginza', tipo: 'ficha', coleccion: 'barrios-y-aficiones', slug: 'seleccion/barrios-y-aficiones/yanaka-ginza',
  titulo: 'Yanaka Ginza', ciudad: 'Tokio', barrio: 'Yanaka', ocasion: 'Un paseo por una calle comercial de barrio antiguo',
  estado: 'pendiente', comprobacion: 'documental', fuente: 'Turismo de Tokio (gotokyo.org); la longitud y el número de tiendas, de guías secundarias (magical-trip.com)', fecha: '29/11/2026', responsable: null,
  relaciones: [], gustos: ['paseo'], dondeEncaja: 'Es el paseo de barrio antiguo de esta selección, al norte de Ueno. Aún no tiene plan.',
  datos: [
    ['Dirección', '3-13-1 Yanaka, Taito-ku, Tokio.'],
    ['Cómo llegar', 'A 3 minutos andando de la estación de Sendagi (línea Chiyoda, salida Dokan), según Turismo de Tokio. Otras guías la sitúan a unos 5 minutos de la estación de Nippori.'],
    ['Horario', 'Sin horario fijo de apertura y cierre, según Turismo de Tokio; cada tienda tiene el suyo.'],
    ['Tamaño', 'Fuente secundaria: unos 170 metros de calle con unas 60 tiendas.'],
    ['Escalera de la puesta de sol', 'Fuente secundaria: la escalera Yuyake Dandan une la estación de Nippori con la calle.'],
  ],
  sinComprobar: ['Qué tiendas merecen la pena', 'Días de cierre habituales', 'Dónde comer, con nombre', 'Precios', 'Accesibilidad'],
  reverso: [['Lo que te va a gustar', 'Pasear por una calle pequeña de tiendas de barrio, fuera de los grandes focos de la ciudad.'], ['Lo que conviene saber', 'No hay horario común: las tiendas abren y cierran cada una a su manera, y la calle es corta.'], ['Cuándo elegiríamos otra cosa', 'Si buscas una visita larga o muchas tiendas: con unos 170 metros, se recorre rápido.']],
  nota: 'Los datos de acceso y horario son de Turismo de Tokio; tamaño y escalera, de guías secundarias, sin visita ni revisión de Japonal. Las tres frases del reverso son criterio editorial inferido y necesitan aprobación.',
}];
export const PLANES = [{
  id: 'P-libros-cafe', tipo: 'plan', coleccion: 'barrios-y-aficiones', slug: 'seleccion/barrios-y-aficiones/manana-entre-libros-y-cafe',
  titulo: 'Una mañana entre libros y café', ciudad: 'Tokio', barrio: 'Jimbocho', ocasion: 'Disfrutar de un barrio con tiempo para curiosear',
  estado: 'borrador', comprobacion: 'documental', fuente: 'Encargo editorial del PDF de estrategia; paradas con la Asociación de Turismo de Chiyoda', fecha: '29/11/2026', responsable: null,
  relaciones: ['F-sabouru', 'F-bondy'], gustos: ['libros', 'cafe'],
  duracion: 'De dos a cuatro horas (objetivo del formato, no comprobado para este plan)',
  paradas: ['F-sabouru', 'F-bondy'],
  barrioTexto: 'Conocido por sus librerías de segunda mano y sus cafés tradicionales.',
  paradasTexto: 'Las dos están a poca distancia de la estación de Jimbocho, según la Asociación de Turismo de Chiyoda. El orden y los tiempos entre ellas no están comprobados.',
  seQueda: 'Hasta entonces el plan se queda en borrador: no se propone ningún horario ni ruta completa.',
  falta: ['Librerías concretas y su horario', 'Recorrido revisado: distancias y tiempos entre paradas', 'Qué orden seguir según la hora', 'Alternativa de domingo, si procede', 'Qué queda fuera', 'Responsable y fecha de revisión'],
  nota: 'Borrador: el barrio y dos paradas están documentados, pero el recorrido no está comprobado ni se ha elegido ninguna librería.',
}
, {
  id: 'P-osaka-mas-alla', tipo: 'plan', coleccion: 'barrios-y-aficiones', slug: 'seleccion/barrios-y-aficiones/osaka-mas-alla-de-dotonbori',
  titulo: 'Osaka más allá de la foto de Dotonbori', ciudad: 'Osaka', barrio: 'Tenma y Nakazakicho', ocasion: 'Conocer otro ambiente y sentarse a comer',
  estado: 'borrador', comprobacion: 'documental', fuente: 'Encargo editorial del PDF de estrategia; paradas con la Oficina de Convenciones y Turismo de Osaka', fecha: '29/11/2026', responsable: null,
  relaciones: ['F-tenjinbashisuji', 'F-nakazakicho', 'F-kuromon', 'F-kobachiya'], gustos: ['paseo', 'cafe'],
  duracion: 'De dos a cuatro horas (objetivo del formato, no comprobado para este plan)',
  paradas: ['F-nakazakicho', 'F-tenjinbashisuji', 'F-kobachiya'],
  barrioTexto: 'Dos zonas del norte de Osaka (distrito de Kita): una de cafés en casas antiguas y una calle comercial cotidiana.',
  paradasTexto: 'Las tres están en el distrito de Kita: Nakazakicho y Tenjinbashisuji, según la oficina de turismo de Osaka, y un posible sitio para comer (Uratemma Kobachiya) a unos 4 minutos de la estación de Tenma, según su ficha. La distancia entre ellas, el orden y los tiempos no están comprobados. El mercado de Kuromon queda aparte, en el sur de la ciudad, como alternativa de comida.',
  seQueda: 'Hasta entonces el plan se queda en borrador: no se propone ningún horario ni ruta completa. El sitio para comer propuesto no tiene horario en su fuente y se puede fumar dentro: no se confirma hasta que Japonal lo revise.',
  falta: ['Horario y días de cierre del sitio para comer, y si hay alternativa sin humo', 'Recorrido revisado: distancia y tiempo entre Nakazakicho y Tenma', 'Qué cafés y tiendas elegir, con horario', 'Mejor momento del día y alternativa de lluvia, si procede', 'Qué queda fuera', 'Responsable y fecha de revisión'],
  nota: 'Borrador: las dos zonas están documentadas por la oficina de turismo de Osaka, pero el recorrido no está comprobado y el sitio para comer propuesto no tiene horario comprobado.',
}];
const OTROS_ENCARGOS = [['Cerámica que quieres llevarte a casa', 'Entender qué buscar y dedicar tiempo a elegir.'], ['Una tarde de arquitectura y diseño', 'Mirar la ciudad a través de edificios y espacios.']];

const COLECCIONES = {
  'tokio-a-tu-gusto': { t: 'Tokio, a tu gusto', lead: 'Un mapa esquemático de Tokio para elegir barrio según lo que te apetece: comer con tiempo, un café, una comida sencilla o perderte entre libros.', ante: 'Selecciones con criterio · Piloto' },
  'comer-japon': { t: 'Comer Japón', lead: 'Una selección acotada para entender qué comida te apetece, cuánto espacio ocupa en el día y cómo encaja en tu viaje.', ante: 'Selecciones con criterio · Piloto' },
  'barrios-y-aficiones': { t: 'Barrios y aficiones', lead: 'Planes de dos a cuatro horas construidos alrededor de un deseo reconocible: pocas paradas próximas, una pausa gastronómica y una razón que las une.', ante: 'Selecciones con criterio · Piloto' },
};

const aviso = (t) => `<p class="aviso-demo" role="note"><strong>Vista de demostración.</strong> ${t}</p>`;
const chip = (e) => `<span class="estado estado-${e}" title="${esc(ESTADOS[e].d)}">${esc(ESTADOS[e].t)}</span>`;
const guardada = (id) => (ctx.ideas || []).some((i) => i.id === id);
const migas = (...p) => `<nav class="migas" aria-label="Migas de pan"><a href="${href()}">Inicio</a> › <a href="${href('viajar-a-japon/')}">Blog y guías</a>${p.map((x) => ` › ${x}`).join('')}</nav>`;

/* CTA contextual (instrucción 5): reutiliza las ideas guardadas, sin reserva ni envío. */
function cta(p) {
  const g = guardada(p.id);
  return `<div class="gfin"><h2>¿Te gustaría algo así en tu viaje?</h2>
    <p>Lo guardamos como idea. Si quieres, la compartirás con tu especialista al confirmar tu solicitud: él valora si encaja, qué servicio presta Japonal y si hay coste o disponibilidad. No es una reserva ni se envía nada ahora.</p>
    <div class="acciones"><button type="button" class="btn" data-incluir="${p.id}" aria-pressed="${g}">${g ? 'Añadido a tu viaje · Quitar' : 'Me gustaría incluir algo así en mi viaje'}</button><a class="btn sec2" href="${href('disenad-vuestro-viaje/')}">Seguir al configurador</a></div>
    <p id="inc-msg" class="peq suave" role="status" aria-live="polite">${g ? 'Idea guardada. Puedes decidir qué compartir en el configurador.' : ''}</p></div>`;
}
function ligarCta(p) {
  const b = $('[data-incluir]'); if (!b) return;
  b.addEventListener('click', () => {
    ctx.ideas = ctx.ideas || []; const i = ctx.ideas.findIndex((x) => x.id === p.id);
    if (i >= 0) { ctx.ideas.splice(i, 1); log('idea_removed', { id: p.id }); } else { ctx.ideas.push({ id: p.id, titulo: p.titulo + (p.barrio ? ` (${p.barrio}, ${p.ciudad})` : ` (${p.ciudad})`), slug: p.slug, compartir: true }); log('idea_saved', { id: p.id, origen: 'seleccion' }); }
    const g = guardada(p.id); b.textContent = g ? 'Añadido a tu viaje · Quitar' : 'Me gustaría incluir algo así en mi viaje'; b.setAttribute('aria-pressed', String(g));
    $('#inc-msg').textContent = g ? 'Idea guardada. Puedes decidir qué compartir en el configurador. No es una reserva.' : 'Idea quitada.';
  });
}

/* Tres miradas: «El reverso de la postal». */
const reverso = (f) => `<aside class="reverso" aria-labelledby="rev-t"><h2 id="rev-t">El reverso de la postal</h2><p class="peq suave">Una condición concreta que cambia la elección. Criterio editorial inferido, pendiente de aprobación de Japonal.</p><dl>${f.reverso.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl></aside>`;

const tarjetaPieza = (p, extra = '') => `<li class="gt"><a class="gt-a" href="${href(p.slug + '/')}"><span class="gt-meta">${p.tipo === 'ficha' ? 'Ficha de lugar' : 'Plan por afición'} · ${esc(p.ciudad)}${p.barrio ? ' · ' + esc(p.barrio) : ''}</span><span class="gt-t">${esc(p.titulo)}</span><span class="gt-r">${esc(p.ocasion)}</span>${chip(p.estado)}</a>${extra}</li>`;
const hueco = (t, d) => `<li class="gt hueco"><div class="gt-a"><span class="gt-meta">Hueco reservado</span><span class="gt-t">${esc(t)}</span><span class="gt-r">${esc(d)}</span></div></li>`;

function vistaColeccion(id) {
  const c = COLECCIONES[id]; const comer = id === 'comer-japon';
  const piezas = comer ? FICHAS : PLANES;
  const cuerpo = comer
    ? `<h2>Fichas</h2><ul class="gl">${FICHAS.filter((f) => f.coleccion === 'comer-japon').map((f) => tarjetaPieza(f)).join('')}</ul>
      <p class="suave">Lugares de ocasiones distintas en las tres ciudades: en Tokio, una comida a la que dedicar tiempo, una pausa de café, una comida sencilla y un mercado de marisco; en Osaka, un mercado y un izakaya; y en Kioto, un mercado con su local para comer. El objetivo propuesto a 90 días es de 30 fichas; hoy hay once en total (nueve de comer y dos de barrio), todas documentales. <a href="${href('seleccion/tokio-a-tu-gusto/')}">Las de Tokio, en el mapa</a>.</p>
      <h2>Planes relacionados</h2><ul class="gl">${PLANES.filter((p) => FICHAS.some((f) => f.coleccion === 'comer-japon' && f.relaciones.includes(p.id))).map((p) => tarjetaPieza(p)).join('')}</ul>
      <p class="peq suave">Guías ya existentes para organizar las comidas: <a href="${href('l/comer-en-japon/')}">Comer en Japón, sin complicarte el viaje</a> · <a href="${href('l/donde-comer-en-tokio/')}">Dónde comer en Tokio</a>.</p>`
    : `<h2>Planes</h2><ul class="gl">${PLANES.map((p) => tarjetaPieza(p)).join('')}</ul>
      <h2>Otros encargos que aún no se han validado</h2><ul class="gl">${OTROS_ENCARGOS.map(([t, d]) => hueco(t, d)).join('')}</ul>
      <p class="suave">Son ejemplos del encargo, no recorridos comprobados ni establecimientos seleccionados. Un plan se publica con una intención, un recorrido revisado, una condición que importa, una fecha y una persona responsable.</p>
      <h2>Fichas que sostienen los planes</h2><ul class="gl">${FICHAS.filter((f) => f.relaciones.length).map((f) => tarjetaPieza(f)).join('')}</ul>
      <p class="peq suave">Guía existente para elegir zonas de Tokio: <a href="${href('l/barrios-tokio/')}">Barrios de Tokio</a>.</p>`;
  const html = `<section class="sec"><div class="w" style="max-width:980px">${migas(`<span aria-current="page">${esc(c.t)}</span>`)}
    <p class="ante">${esc(c.ante)}</p><h1>${esc(c.t)}</h1><p class="lead">${esc(c.lead)}</p>
    ${aviso('Primera entrega del piloto: una colección pequeña que ya permite elegir. Ningún lugar ni plan ha sido revisado todavía por Japonal; cada pieza muestra su estado. Las cifras de volumen son objetivos propuestos, no un compromiso.')}
    ${cuerpo}
    <p class="peq" style="margin-top:20px"><a class="enlace" href="${href('asi-preparamos-tu-viaje/')}">Mira cómo daríamos forma a tu viaje</a> · <a class="enlace" href="${href('seleccion/inventario/')}">Inventario editorial de esta demo</a></p></div></section>`;
  return { titulo: `${c.t} | Japonal`, html };
}

function vistaFicha(f) {
  const html = `<section class="sec"><div class="w" style="max-width:820px">${migas(f.coleccion === 'comer-japon' ? `<a href="${href('seleccion/comer-japon/')}">Comer Japón</a>` : `<a href="${href('seleccion/barrios-y-aficiones/')}">Barrios y aficiones</a>`, `<span aria-current="page">${esc(f.titulo)}</span>`)}
    <p class="ante">Ficha de lugar · ${esc(f.barrio)}, ${esc(f.ciudad)}</p><h1>${esc(f.titulo)}</h1><p class="lead">${esc(f.ocasion)}.</p>
    <p>${chip(f.estado)}</p>
    ${aviso(esc(f.nota))}
    <h2>Datos comprobados</h2><dl class="datos">${f.datos.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>
    <p class="peq suave"><b>Sin comprobar, por eso no se muestran:</b> ${f.sinComprobar.map(esc).join(', ')}.</p>
    ${reverso(f)}
    <div class="gantes"><h2>Trazabilidad</h2><dl><dt>Tipo de comprobación</dt><dd>${esc(COMPROBACION[f.comprobacion])}. No es una visita.</dd><dt>Fuente</dt><dd>${esc(f.fuente)}, consultada el ${f.fecha}.</dd><dt>Revisor</dt><dd><strong>Pendiente de asignar por Japonal.</strong> La firma solo se añade tras su revisión y aprobación.</dd><dt>Estado</dt><dd>${esc(ESTADOS[f.estado].t)}: ${esc(ESTADOS[f.estado].d)}</dd></dl></div>
    <h2>Dónde encaja</h2><p class="suave">${esc(f.dondeEncaja)} ${(() => { const pl = PLANES.find((x) => f.relaciones.includes(x.id)); return pl ? `Plan relacionado: «<a href="${href(pl.slug + '/')}">${esc(pl.titulo)}</a>», que sigue en borrador.` : ''; })()} ${f.ciudad === 'Tokio' ? `<a href="${href('seleccion/tokio-a-tu-gusto/')}">Verlo en el mapa de Tokio</a>.` : ''}</p>
    ${cta(f)}
    <p style="margin-top:24px"><a class="enlace" href="${href(f.coleccion === 'comer-japon' ? 'seleccion/comer-japon/' : 'seleccion/barrios-y-aficiones/')}">${f.coleccion === 'comer-japon' ? 'Volver a Comer Japón' : 'Volver a Barrios y aficiones'}</a></p></div></section>`;
  return { titulo: `${f.titulo}: ficha documental | Japonal`, html, post: () => ligarCta(f) };
}

function vistaPlan(p) {
  const html = `<section class="sec"><div class="w" style="max-width:820px">${migas(`<a href="${href('seleccion/barrios-y-aficiones/')}">Barrios y aficiones</a>`, `<span aria-current="page">${esc(p.titulo)}</span>`)}
    <p class="ante">Plan por afición · ${esc(p.ciudad)}</p><h1>${esc(p.titulo)}</h1><p class="lead">${esc(p.ocasion)}.</p>
    <p>${chip(p.estado)}</p>
    ${aviso(esc(p.nota))}
    <div class="gantes"><h2>Qué es este plan</h2><dl><dt>Duración</dt><dd>${esc(p.duracion)}</dd><dt>Zona</dt><dd>${esc(p.barrio)}, ${esc(p.ciudad)}. ${esc(p.barrioTexto)}</dd></dl></div>
    <h2>Paradas documentadas</h2><p class="suave">${esc(p.paradasTexto)}</p><ul class="gl">${p.paradas.map((id) => tarjetaPieza(FICHAS.find((f) => f.id === id))).join('')}</ul>
    <h2>Lo que falta para publicarlo</h2><ul class="falta">${p.falta.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <p class="suave">${esc(p.seQueda)}</p>
    <p class="peq suave">Fuente: ${esc(p.fuente)}. Responsable: <strong>pendiente de asignar por Japonal</strong>.</p>
    ${cta(p)}
    <p style="margin-top:24px"><a class="enlace" href="${href('seleccion/barrios-y-aficiones/')}">Volver a Barrios y aficiones</a></p></div></section>`;
  return { titulo: `${p.titulo}: encargo en borrador | Japonal`, html, post: () => ligarCta(p) };
}

/* Inventario revisable (instrucción 8). Qué existe, qué se conserva, qué se amplía y qué falta. */
function vistaInventario() {
  const filas = [
    ['Guías de comida existentes (8 piezas en la familia «Comer en Japón»)', 'Se conservan con su URL', 'Se amplían: enlazar a las selecciones', 'Fichas de establecimientos verificadas'],
    ['Artículo de Osaka con restaurantes reales (fechado el 19/11/2024)', 'Se conserva', 'Revisar fecha y datos antes de reutilizarlo', 'Revisión de Japonal'],
    ['Guía de diez barrios de Tokio con mapa', 'Se conserva', 'Base de «Barrios y aficiones»', 'Planes con paradas comprobadas'],
    ['Catálogo de experiencias', 'Se conserva', 'Segunda fase: dossiers de experiencia', 'Proveedores comprobables'],
    ['Guardar, retirar y elegir qué compartir', 'Se conserva sin cambios', 'Se reutiliza en el CTA contextual', '-'],
    ['Muestra interactiva y «Revisa la ruta que tienes en mente»', 'Se conservan', 'Se enlazan desde las colecciones', '-'],
    ['Kit privado (guía de unas 200 páginas, Maps con más de 500 lugares)', 'No auditado', 'Solo con permiso de Japonal', 'Permiso y revisión'],
  ];
  const html = `<section class="sec"><div class="w" style="max-width:980px">${migas(`<span aria-current="page">Inventario editorial</span>`)}
    <p class="ante">Selecciones con criterio · Piloto</p><h1>Inventario editorial de esta demo</h1><p class="lead">Qué existe, qué se conserva, qué se amplía y qué falta. El plan del blog (tres actualizaciones y dos artículos nuevos condicionados por semana) se mantiene aparte.</p>
    ${aviso('Esta página es interna de la demo: no forma parte de la web de Japonal.')}
    <div class="tabla-sc"><table class="inv"><thead><tr><th scope="col">Pieza</th><th scope="col">Decisión</th><th scope="col">Uso en el piloto</th><th scope="col">Falta</th></tr></thead><tbody>${filas.map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <h2>Piezas de la primera entrega</h2><ul class="falta"><li>5 fichas documentales de Tokio (Tempura Kondo, Sabouru, Bondy Jimbocho, el mercado exterior de Tsukiji y Yanaka Ginza) 4 de Osaka (Tenjinbashisuji, Nakazakicho, el mercado de Kuromon con fuentes secundarias y el izakaya Uratemma Kobachiya con una ficha comercial) y 2 de Kioto (mercado de Nishiki y Nishiki Yatai Mura, con la web de la asociación del mercado): <strong>pendientes de comprobación</strong>; fuente y fecha 29/11/2026; sin revisor.</li><li>2 planes (Una mañana entre libros y café, en Jimbocho; Osaka más allá de la foto de Dotonbori): <strong>borrador</strong>; paradas documentadas, sin recorrido comprobado ni, en el de Osaka, horario del sitio para comer.</li><li>1 mapa esquemático de Tokio con 9 barrios y los filtros por gusto.</li><li>1 página de frases en japonés con audio del dispositivo.</li><li>2 encargos de plan: reservados, sin contenido.</li></ul>
    <h2>Lo que necesita una decisión de Japonal</h2><ul class="falta"><li>Confirmar o cambiar los tres lugares elegidos, y quién revisa cada ficha.</li><li>Más fichas de las tres ciudades hasta llegar a las 30, y un plan de Kioto.</li><li>Librerías concretas y recorrido comprobado del plan de Jimbocho, y quién firma.</li><li>Aprobar o cambiar las frases del «reverso de la postal» de cada ficha.</li><li>Que una persona con japonés nativo revise las frases y grabe el audio.</li><li>Permiso para auditar el Kit privado.</li><li>Autorización de imágenes o testimonios, si se usan.</li><li>Dedicación y presupuesto, que se acuerdan por separado.</li></ul>
    <h2>Estados editoriales</h2><dl class="datos">${Object.entries(ESTADOS).map(([k, v]) => `<dt>${chip(k)}</dt><dd>${esc(v.d)}</dd>`).join('')}</dl>
    <h2>Cambios de URL</h2><p class="suave">Ninguno. Las URLs actuales de Japonal no cambian; las selecciones son páginas nuevas de esta demo.</p>
    <h2>Mantenimiento propuesto</h2><p class="suave">Revisión mensual de fichas destacadas y antes de incorporarlas a un presupuesto; revisión completa trimestral y adicional cuando se anuncie un cambio. La fecha solo cambia tras una revisión real.</p>
    <h2>Pruebas pendientes</h2><p class="suave">Prueba con cinco viajeros potenciales y comprobación en móvil real. Los problemas que impidan elegir se resuelven antes de ampliar. Cinco personas sirven para descubrir problemas, no para proyectar una tasa de conversión.</p>
    <p style="margin-top:24px"><a class="enlace" href="${href('seleccion/comer-japon/')}">Volver a Comer Japón</a></p></div></section>`;
  return { titulo: 'Inventario editorial | Japonal', html };
}


/* ---------- Mapa «Tokio, a tu gusto» ---------- */
/* Esquema, no a escala: posiciones relativas aproximadas para que los puntos no se solapen. */
const BARRIOS = [
  { id: 'shinjuku', t: 'Shinjuku', x: 14, y: 44, d: 'Gran nudo de estaciones, rascacielos y callejones.', guia: 'l/shinjuku' },
  { id: 'shibuya', t: 'Shibuya', x: 22, y: 76, d: 'El cruce más famoso, con compras y ocio.' },
  { id: 'jimbocho', t: 'Jimbocho', x: 38, y: 34, d: 'Barrio de librerías de segunda mano, cafés tradicionales y curry.', gustos: ['libros'] },
  { id: 'akihabara', t: 'Akihabara', x: 62, y: 44, d: 'Tiendas de electrónica, manga y anime.', guia: 'l/akihabara' },
  { id: 'ueno', t: 'Ueno', x: 64, y: 14, d: 'Un gran parque con museos.' },
  { id: 'asakusa', t: 'Asakusa', x: 86, y: 28, d: 'La zona del templo Senso-ji.' },
  { id: 'ginza', t: 'Ginza', x: 52, y: 72, d: 'Barrio de tiendas y restaurantes.' },
  { id: 'tsukiji', t: 'Tsukiji', x: 68, y: 86, d: 'Mercado exterior junto a Ginza, mejor por la mañana.', gustos: ['mercado'] },
  { id: 'yanaka', t: 'Yanaka', x: 80, y: 6, d: 'Calle comercial de barrio antiguo, al norte de Ueno.', gustos: ['paseo'] },
];
const GUSTOS = [['todo', 'Todo'], ['tiempo', 'Comer con tiempo'], ['cafe', 'Un café'], ['sencilla', 'Comida sencilla'], ['libros', 'Libros'], ['mercado', 'Un mercado'], ['paseo', 'Un paseo']];
const id2barrio = (t) => BARRIOS.find((b) => b.t === t);
const gustosBarrio = (b) => [...new Set([...(b.gustos || []), ...FICHAS.filter((f) => f.barrio === b.t).flatMap((f) => f.gustos)])];

function vistaMapa() {
  const c = COLECCIONES['tokio-a-tu-gusto'];
  const html = `<section class="sec"><div class="w" style="max-width:980px">${migas(`<span aria-current="page">${esc(c.t)}</span>`)}
    <p class="ante">${esc(c.ante)}</p><h1>${esc(c.t)}</h1><p class="lead">${esc(c.lead)}</p>
    ${aviso('Esquema no geográfico: las posiciones son aproximadas. Solo algunos lugares tienen ficha y ninguna está revisada todavía por Japonal; el resto de los barrios llevan una descripción general, no una selección.')}
    <div class="tm-filtros" role="group" aria-label="Elige qué te apetece">${GUSTOS.map(([k, t], i) => `<button type="button" class="tm-chip" data-gusto="${k}" aria-pressed="${i === 0}">${esc(t)}</button>`).join('')}</div>
    <div class="tm-caja"><div class="tm-mapa" id="tm-mapa">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="tm-mar" d="M58 100 C62 88 76 84 86 76 C94 70 100 72 100 72 L100 100 Z"/><path class="tm-rio" d="M92 4 C88 20 84 36 80 52 C78 62 80 72 84 80"/><ellipse class="tm-yama" cx="42" cy="50" rx="34" ry="30"/><text x="55" y="58" class="tm-est">Estación de Tokio</text><text x="90" y="92" class="tm-est" text-anchor="end">Bahía</text></svg>
      ${BARRIOS.map((b) => `<button type="button" class="tm-pin" data-barrio="${b.id}" style="left:${b.x}%;top:${b.y}%" aria-pressed="false" aria-label="${esc(b.t)}${FICHAS.some((f) => f.barrio === b.t) ? ', con ficha' : ''}"><span class="tm-punto">${FICHAS.filter((f) => f.barrio === b.t).length || ''}</span><span class="tm-nom">${esc(b.t)}</span></button>`).join('')}
    </div>
    <div class="tm-detalle" id="tm-detalle" role="region" aria-live="polite" aria-label="Detalle del barrio"><p class="suave">Toca un barrio para ver qué hay en él. El número indica cuántas fichas tiene.</p></div></div>
    <h2>Barrios y fichas</h2><ul class="gl" id="tm-lista"></ul>
    <p class="peq suave" style="margin-top:16px">Guías ya existentes: <a href="${href('l/barrios-tokio/')}">Barrios de Tokio</a> · <a href="${href('l/que-ver-en-tokio/')}">Qué ver en Tokio</a>. <a href="${href('seleccion/inventario/')}">Inventario editorial</a>.</p></div></section>`;
  const post = () => {
    let gusto = 'todo'; let sel = null;
    const detalle = (b) => {
      const F = FICHAS.filter((f) => f.barrio === b.t);
      $('#tm-detalle').innerHTML = `<h2>${esc(b.t)}</h2><p>${esc(b.d)}</p>
        ${F.length ? `<p class="peq suave">Fichas de este barrio:</p><ul class="gl">${F.map((f) => tarjetaPieza(f)).join('')}</ul>` : '<p class="peq suave">Todavía no hay fichas de lugares en este barrio.</p>'}
        ${F.length && PLANES.some((p) => p.barrio === b.t) ? `<p class="peq"><a class="enlace" href="${href(PLANES.find((p) => p.barrio === b.t).slug + '/')}">Plan relacionado: ${esc(PLANES.find((p) => p.barrio === b.t).titulo)} (borrador)</a></p>` : ''}
        ${b.guia ? `<p class="peq"><a class="enlace" href="${href(b.guia + '/')}">Guía de Japonal sobre ${esc(b.t)}</a></p>` : ''}
        <p class="peq suave">Descripción general del barrio, no una selección de Japonal.</p>`;
    };
    const pintar = () => {
      $$('.tm-pin').forEach((el) => { const b = BARRIOS.find((x) => x.id === el.dataset.barrio); const ok = gusto === 'todo' || gustosBarrio(b).includes(gusto); el.classList.toggle('tm-off', !ok); el.setAttribute('aria-pressed', String(sel === b.id)); });
      $$('.tm-chip').forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.gusto === gusto)));
      const L = BARRIOS.filter((b) => gusto === 'todo' || gustosBarrio(b).includes(gusto));
      $('#tm-lista').innerHTML = L.length ? L.map((b) => { const F = FICHAS.filter((f) => f.barrio === b.t && (gusto === 'todo' || f.gustos.includes(gusto))); return `<li class="gt"><div class="gt-a"><span class="gt-meta">Barrio</span><span class="gt-t">${esc(b.t)}</span><span class="gt-r">${esc(b.d)}</span>${F.map((f) => `<a class="enlace" href="${href(f.slug + '/')}">${esc(f.titulo)}</a>`).join('')}</div></li>`; }).join('') : '<li class="suave">Ningún barrio con ese gusto todavía.</li>';
    };
    $$('.tm-chip').forEach((el) => el.addEventListener('click', () => { gusto = el.dataset.gusto; log('mapa_filtro', { gusto }); pintar(); }));
    $$('.tm-pin').forEach((el) => el.addEventListener('click', () => { const b = BARRIOS.find((x) => x.id === el.dataset.barrio); sel = sel === b.id ? null : b.id; if (sel) detalle(b); else $('#tm-detalle').innerHTML = '<p class="suave">Toca un barrio para ver qué hay en él.</p>'; pintar(); }));
    pintar();
  };
  return { titulo: `${c.t} | Japonal`, html, post };
}

export function vistaSeleccion(p) {
  if (p === 'seleccion/tokio-a-tu-gusto') return vistaMapa();
  if (p === 'seleccion/inventario') return vistaInventario();
  const m = p.match(/^seleccion\/(comer-japon|barrios-y-aficiones)$/); if (m) return vistaColeccion(m[1]);
  const f = FICHAS.find((x) => x.slug === p); if (f) return vistaFicha(f);
  const pl = PLANES.find((x) => x.slug === p); if (pl) return vistaPlan(pl);
  return null;
}
