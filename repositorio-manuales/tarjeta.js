/* Agrega en /privado/ el acceso a "Repositorio de Manuales", con el mismo diseño de la tarjeta "Avances de la Nueva Gobernanza". */
(function () {
  var URL = "/repositorio-manuales/", TIT = "Repositorio de Manuales";
  var DESC = "En esta sección se encuentran los Manuales que rigen el funcionamiento de las diferentes áreas del ECOSISTEMA RGM.";
  function poner() {
    if (document.querySelector('a[href="' + URL + '"]')) return;
    var a = document.querySelector('a[href*="Avances-NuevaGobernanza"]');
    if (a && /Avances de la Nueva/i.test(a.textContent)) {
      var n = a.cloneNode(true); n.href = URL; n.removeAttribute("id"); n.removeAttribute("target");
      var w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT), t, hechoT = false, hechoD = false;
      while ((t = w.nextNode())) {
        var s = t.nodeValue.trim(); if (!s) continue;
        if (!hechoT && /Avances de la Nueva/i.test(s) && s.length < 60) { t.nodeValue = TIT; hechoT = true; }
        else if (/En esta secci[oó]n|Carta Magna/i.test(s)) { t.nodeValue = hechoD ? "" : DESC; hechoD = true; }
        else if (hechoD && /Gobernanza/i.test(s)) t.nodeValue = "";
      }
      if (hechoT && hechoD) { n.style.marginTop = "16px"; a.parentNode.insertBefore(n, a.nextSibling); return; }
    }
    // Respaldo: tarjeta propia, si la estructura de la página cambiara.
    var x = document.createElement("a"); x.href = URL;
    x.style.cssText = "display:block;max-width:1000px;margin:20px auto;padding:22px 26px;border-radius:16px;background:#5c1a30;border:1px solid #8d3a52;color:#fff;text-decoration:none;font-family:Poppins,Arial,sans-serif";
    var h = document.createElement("strong"); h.textContent = TIT; h.style.cssText = "display:block;font-size:20px";
    var p = document.createElement("span"); p.textContent = DESC; x.appendChild(h); x.appendChild(p);
    (document.querySelector("main") || document.body).appendChild(x);
  }
  if (document.querySelector('a[href*="Avances-NuevaGobernanza"]') || document.readyState === "complete") poner();
  else window.addEventListener("load", poner);
})();
