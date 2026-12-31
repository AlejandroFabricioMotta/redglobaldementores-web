/* Directorio RGM: etiqueta «Miembro Activo» sobre la foto.
   Fuente: D1, base alumnos, columnas «Miembro Activo» y «Miembro Activo vence» (leídas el 24/12/2026, 17:20; Antonio Guimaraes agregado el 26/12/2026; Vladimir Estrada, el 27/12/2026; Miguel Perez Figuera, el 28/12/2026; Laura Choriego de Miranda, el 30/12/2026 (dato aprobado por Ale); Niurka Perez Gonzalez, el 30/12/2026 (dato aprobado por Ale); Dora Consuelo Rozo Cruz, el 30/12/2026 (dato aprobado por Ale); Guillermo Defilippi y María Victoria Manjarrés, el 31/12/2026 (pedido de Ale)).
   La etiqueta se muestra hasta la fecha de vencimiento inclusive. */
(function () {
  var VENCE = {
  "Alberto Loyarte": "2027-09-18",
  "Alejandra Correa": "2027-09-10",
  "Alejandro Motta": "2030-12-31",
  "Antonio Guimaraes": "2027-12-26",
  "Barbara Osorio Montoya": "2027-09-02",
  "Beatriz Santiago Gonzalez": "2027-10-23",
  "Carolina Gomez Zayas": "2027-07-03",
  "CEO-Leadership University": "2027-09-23",
  "Cindy Cuervo Vargas": "2027-09-13",
  "Claudia Ximena Moncayo Tascon": "2027-10-23",
  "Diana Milena Muriel Muñoz": "2027-09-25",
  "Dora Consuelo Rozo Cruz": "2027-12-30",
  "Dora Luz Carmona": "2027-10-27",
  "Eduardo Rodríguez García": "2027-10-10",
  "Emelly Suarez": "2027-09-16",
  "Erica Johana Henao Florez": "2027-09-15",
  "Esteban Rodriguez": "2027-05-21",
  "Esther Elizabeth Sadin Gadhai Guillén": "2027-12-18",
  "Etna Martínez": "2027-03-06",
  "Ferran L. Tognetta": "2027-11-06",
  "Guillermo Miguel Defilippi Rodriguez": "2027-12-31",
  "Ines Cristina Gregorio De Cinacchi": "2027-12-14",
  "Ivonne Virginia Espinosa Ubilla": "2027-05-30",
  "Jesús Antonio Landáez Camejo": "2027-12-20",
  "Josep Maria Verdaguer Lopez": "2027-10-30",
  "José Manuel Bustos": "2027-10-23",
  "Laura Choriego de Miranda": "2027-12-30",
  "Laura Vanegas Hincapie": "2027-09-02",
  "Liliana Arévalo": "2027-06-08",
  "Luis Carlos García Mercé": "2027-12-10",
  "Mariana Saadia": "2027-12-08",
  "María Victoria Manjarrés Betancour": "2027-12-31",
  "Maribel Belaval": "2030-12-29",
  "Maureen Villalobos Montero": "2027-09-18",
  "Mayrely Yubery Vivas": "2027-09-18",
  "Miguel Perez Figuera": "2027-12-28",
  "Nelson de J. Rueda Restrepo": "2030-12-31",
  "Niurka Perez Gonzalez": "2027-12-30",
  "Rosa De Vincentis": "2027-12-21",
  "Roxana Alvarez": "2027-09-18",
  "Serafín Contreras Galeano": "2027-12-18",
  "Sonia Rojas Delgado": "2027-09-20",
  "Teresa del Carmen Niquén Aguilar": "2027-12-22",
  "Viola Edward": "2030-12-31",
  "Vladimir Estrada": "2027-12-27",
  "Walter Tapia Stumpf": "2027-10-28",
  "Walter Tejada": "2027-09-27",
  "Zelma Acosta-Rubio": "2027-10-01"
};
  var IDIOMAS = {
    es: ['Miembro Activo', '/es/miembro-activo/'],
    pt: ['Membro Ativo', '/pt/membro-ativo/'],
    en: ['Active Member', '/en/active-member/']
  };
  var idioma = IDIOMAS[(document.documentElement.lang || 'es').slice(0, 2)] || IDIOMAS.es;

  function clave(s) {
    return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
      .replace(/\.?\s*dr\. c\.e\./, '').replace(/\s+/g, ' ').trim();
  }

  var d = new Date();
  var hoy = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  var activos = {};
  Object.keys(VENCE).forEach(function (n) { if (VENCE[n] >= hoy) activos[clave(n)] = true; });

  var estilo = document.createElement('style');
  estilo.textContent = '.mc-foto{position:relative}' +
    '.mc-foto .mc-activo{position:absolute;right:10px;bottom:10px;z-index:2;background:#c9b64a;color:#141a42;' +
    'font:600 12px/1 Poppins,system-ui,sans-serif;padding:7px 12px;border-radius:999px;text-decoration:none;' +
    'white-space:nowrap;box-shadow:0 1px 6px rgba(0,0,0,.45)}' +
    '.mc-foto .mc-activo:hover,.mc-foto .mc-activo:focus-visible{background:#e0cd63;outline:2px solid #fff;outline-offset:2px}';
  document.head.appendChild(estilo);

  Array.prototype.forEach.call(document.querySelectorAll('.mc-card'), function (card) {
    var nombre = card.querySelector('h3'), foto = card.querySelector('.mc-foto');
    if (!nombre || !foto || !activos[clave(nombre.textContent)]) return;
    var a = document.createElement('a');
    a.className = 'mc-activo';
    a.href = idioma[1];
    a.textContent = idioma[0];
    foto.appendChild(a);
  });
})();
