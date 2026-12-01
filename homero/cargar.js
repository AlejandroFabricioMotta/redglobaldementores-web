/* Coloca el botón de HOMERO (Beta) en la página. Para quitarlo basta con borrar la línea que carga este archivo. */
(function () {
  var yo = document.currentScript; if (!yo) return;
  var raiz = yo.src.replace(/[^\/]*(\?.*)?$/, ""), v = (yo.src.match(/\?.*$/) || [""])[0];
  var lang = (document.documentElement.lang || "es").slice(0, 2);
  var css = document.createElement("link"); css.rel = "stylesheet"; css.href = raiz + "homero.css" + v;
  function script(nombre, listo) { var s = document.createElement("script"); s.src = raiz + nombre + v; s.onload = listo; document.head.appendChild(s); }
  css.onload = function () {
    script("homero_base.js", function () {
      script("homero.js", function () { window.HOMERO({ base: window.HOMERO_BASE, imagen: raiz + "homero.png" + v, lang: lang, abierto: false }); });
    });
  };
  document.head.appendChild(css);
})();
