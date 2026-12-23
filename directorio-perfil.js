/* «Mejorar mi Perfil» · Directorio RGM (ES, PT, EN) */
(function () {
  var API = "https://rgm-perfil.alejandrofabriciomotta.workers.dev";
  var sel = document.getElementById("mc-esp"), intro = document.querySelector(".mc-herramientas");
  if (!sel || !intro) return;
  var lang = (document.documentElement.lang || "es").slice(0, 2), I = lang === "pt" ? 1 : lang === "en" ? 2 : 0;
  var T = [
    { boton: "Mejorar mi Perfil", ayuda: "¿No aparece en su especialidad? Elíjala aquí.", tit: "Mejorar mi Perfil", intro: "Disponible para Mentores Expertos. Confirme su email, registrado en el Directorio. Le enviaremos un enlace de ingreso.", email: "Su email", enviar: "Enviarme el enlace", enviando: "Enviando…", enviado: "Si ese email figura en el Directorio, le enviamos un enlace (vale 15 minutos; revise también el correo no deseado). Si no lo recibe, escriba a info@RGMentores.org.", vencido: "El enlace venció. Pida uno nuevo.", sinFicha: "No encontramos una ficha de Mentor Experto para su email. Escriba a info@RGMentores.org o ingrese con otro email.", hola: "Hola, ", regla: "Elija solo especialidades en las que tenga experiencia comprobable. Puede tener hasta 10 en total; las ya cargadas se conservan.", buscar: "Buscar especialidad", cuenta: " de 10 elegidas", tope: "Llegó al máximo de 10 especialidades.", fija: "Ya figura en su perfil.", nada: "Elija al menos una especialidad nueva.", confirmar: "Revise: una vez guardadas, no podrá quitarlas desde aquí. Se agregarán: ", guardar: "Guardar", si: "Sí, guardar", volver: "Volver", listo: "Listo. Sus especialidades quedaron guardadas.", error: "No pudimos completar la operación. Intente de nuevo.", cerrar: "Cerrar", otro: "Ingresar con otro email" },
    { boton: "Melhorar o meu Perfil", ayuda: "Não aparece na sua especialidade? Escolha-a aqui.", tit: "Melhorar o meu Perfil", intro: "Disponível para Mentores Expert. Confirme o seu email registado no Diretório. Enviaremos um link de acesso.", email: "O seu email", enviar: "Enviar-me o link", enviando: "A enviar…", enviado: "Se esse email constar no Diretório, enviámos um link (válido durante 15 minutos; veja também o spam). Se não o receber, escreva para info@RGMentores.org.", vencido: "O link expirou. Peça um novo.", sinFicha: "Não encontrámos uma ficha de Mentor Expert para o seu email. Escreva para info@RGMentores.org ou entre com outro email.", hola: "Olá, ", regla: "Escolha apenas especialidades em que tenha experiência comprovável. Pode ter até 10 no total; as já registadas mantêm-se.", buscar: "Procurar especialidade", cuenta: " de 10 escolhidas", tope: "Atingiu o máximo de 10 especialidades.", fija: "Já consta no seu perfil.", nada: "Escolha pelo menos uma especialidade nova.", confirmar: "Reveja: depois de guardadas, não poderá retirá-las aqui. Serão acrescentadas: ", guardar: "Guardar", si: "Sim, guardar", volver: "Voltar", listo: "Pronto. As suas especialidades ficaram guardadas.", error: "Não foi possível concluir. Tente novamente.", cerrar: "Fechar", otro: "Entrar com outro email" },
    { boton: "Improve my Profile", ayuda: "Not listed under your speciality? Choose it here.", tit: "Improve my Profile", intro: "Available to Expert Mentors. Confirm the email registered in the Directory. We will send you an access link.", email: "Your email", enviar: "Send me the link", enviando: "Sending…", enviado: "If that email is in the Directory, we have sent you a link (valid for 15 minutes; please check spam too). If it does not arrive, write to info@RGMentores.org.", vencido: "The link has expired. Please request a new one.", sinFicha: "We found no Expert Mentor profile for your email. Write to info@RGMentores.org or sign in with another email.", hola: "Hello, ", regla: "Choose only specialities in which you have demonstrable experience. You may have up to 10 in total; existing ones are kept.", buscar: "Search specialities", cuenta: " of 10 chosen", tope: "You have reached the maximum of 10 specialities.", fija: "Already on your profile.", nada: "Choose at least one new speciality.", confirmar: "Please check: once saved, they cannot be removed here. To be added: ", guardar: "Save", si: "Yes, save", volver: "Back", listo: "Done. Your specialities have been saved.", error: "We could not complete the request. Please try again.", cerrar: "Close", otro: "Sign in with another email" }
  ][I];
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  function leer(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function poner(k, v) { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} }
  function norm(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim(); }
  var css = el("style");
  css.textContent = ".mp-fila{display:flex;flex-wrap:wrap;gap:24px;align-items:center;justify-content:space-between}.mp-fila .texto-g{flex:1 1 520px}.mp-caja{flex:0 1 260px;text-align:center}.mp-caja .boton{width:100%;cursor:pointer}.mp-caja p{font-size:14px;margin:8px 0 0;opacity:.85}" +
    ".mp-dlg{width:min(720px,calc(100vw - 24px));max-height:92vh;overflow:auto;box-sizing:border-box;background:#1f2555;color:#fff;border:1px solid #a79738;border-radius:14px;padding:24px;font:400 16px/1.5 Poppins,Arial,sans-serif}.mp-dlg::backdrop{background:rgba(8,10,30,.72)}.mp-dlg h2{margin:0 40px 8px 0;font-size:22px}.mp-dlg p{margin:8px 0;font-size:15px}" +
    ".mp-dlg input{width:100%;box-sizing:border-box;padding:12px;border-radius:8px;border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.08);color:#fff;font:inherit}.mp-dlg button{font:inherit;cursor:pointer;border-radius:8px;border:1px solid #a79738;background:transparent;color:#fff;padding:10px 16px}.mp-dlg button.p{background:#a79738;color:#1f2555;font-weight:600}.mp-dlg .x{position:absolute;top:12px;right:12px;border:0;font-size:24px;padding:4px 10px}" +
    ".mp-lista{display:flex;flex-wrap:wrap;gap:8px;max-height:34vh;overflow:auto;margin:12px 0;padding:2px}.mp-dlg .mp-lista button{font-size:14px;padding:8px 12px;border-color:rgba(255,255,255,.35)}.mp-dlg .mp-lista button[aria-pressed=true]{background:#d9c7a5;color:#1f2555;border-color:#d9c7a5;font-weight:600}.mp-dlg .mp-lista button.f{background:#a79738;border-color:#a79738}.mp-lista button[hidden]{display:none}.mp-msg{color:#d9c7a5;min-height:1.5em}";
  document.head.appendChild(css);

  // botón junto al texto de presentación
  var sec = intro.parentNode, texto = sec.querySelector(".texto-g"), fila = el("div", "mp-fila"), caja = el("div", "mp-caja");
  var abrirBtn = el("button", "boton", T.boton); abrirBtn.type = "button"; caja.appendChild(abrirBtn); caja.appendChild(el("p", "", T.ayuda));
  if (texto) { sec.insertBefore(fila, texto); fila.appendChild(texto); fila.appendChild(caja); } else sec.insertBefore(caja, intro);
  var dlg = el("dialog", "mp-dlg"); dlg.setAttribute("aria-label", T.tit); document.body.appendChild(dlg);

  function marco() {
    dlg.textContent = "";
    var x = el("button", "x", "×"); x.type = "button"; x.setAttribute("aria-label", T.cerrar); x.onclick = function () { dlg.close(); };
    dlg.appendChild(x); dlg.appendChild(el("h2", "", T.tit));
  }
  function msg() { var p = el("p", "mp-msg"); p.setAttribute("role", "status"); return p; }
  function ingreso(aviso) {
    marco();
    dlg.appendChild(el("p", "", aviso || T.intro));
    var f = el("form"), i = el("input"), b = el("button", "p", T.enviar), m = msg();
    i.type = "email"; i.required = true; i.autocomplete = "email"; i.placeholder = T.email; i.setAttribute("aria-label", T.email);
    b.type = "submit"; b.style.marginTop = "12px";
    f.appendChild(i); f.appendChild(b); f.appendChild(m); dlg.appendChild(f);
    f.onsubmit = function (e) {
      e.preventDefault(); b.disabled = true; m.textContent = T.enviando;
      fetch(API + "/api/perfil/ingresar", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: i.value.trim(), lang: ["es", "pt", "en"][I] }) })
        .then(function (r) { if (!r.ok) throw 0; m.textContent = T.enviado; })
        .catch(function () { m.textContent = T.error; b.disabled = false; });
    };
  }
  function elegir(d, tk) {
    var fijas = d.actuales, nuevas = [];
    marco();
    dlg.appendChild(el("p", "", T.hola + d.nombre + ".")); dlg.appendChild(el("p", "", T.regla));
    var cuenta = el("p"); cuenta.style.fontWeight = "600"; cuenta.setAttribute("aria-live", "polite");
    var q = el("input"); q.type = "search"; q.placeholder = T.buscar; q.setAttribute("aria-label", T.buscar);
    var ls = el("div", "mp-lista"), m = msg(), pie = el("div"), g = el("button", "p", T.guardar); g.type = "button";
    dlg.appendChild(cuenta); dlg.appendChild(q); dlg.appendChild(ls); dlg.appendChild(m); dlg.appendChild(pie); pie.appendChild(g);
    function contar() { cuenta.textContent = (fijas.length + nuevas.length) + T.cuenta; }
    var orden = d.catalogo.slice().sort(function (a, b) {
      var fa = fijas.indexOf(a[0]) > -1, fb = fijas.indexOf(b[0]) > -1; return fa !== fb ? (fa ? -1 : 1) : a[I].localeCompare(b[I]);
    });
    orden.forEach(function (c) {
      var fija = fijas.indexOf(c[0]) > -1, b = el("button", fija ? "f" : "", (fija ? "✓ " : "") + c[I]);
      b.type = "button"; b.dataset.n = norm(c[I]); b.setAttribute("aria-pressed", fija ? "true" : "false"); ls.appendChild(b);
      b.onclick = function () {
        if (fija) { m.textContent = T.fija; return; }
        var k = nuevas.indexOf(c);
        if (k > -1) nuevas.splice(k, 1); else if (fijas.length + nuevas.length >= d.maximo) { m.textContent = T.tope; return; } else nuevas.push(c);
        b.setAttribute("aria-pressed", k > -1 ? "false" : "true"); m.textContent = ""; volver(); contar();
      };
    });
    q.oninput = function () { var t = norm(q.value); [].forEach.call(ls.children, function (b) { b.hidden = b.dataset.n.indexOf(t) < 0; }); };
    function volver() { pie.textContent = ""; pie.appendChild(g); }
    g.onclick = function () {
      if (!nuevas.length) { m.textContent = T.nada; return; }
      m.textContent = T.confirmar + nuevas.map(function (c) { return c[I]; }).join(", ") + ".";
      pie.textContent = "";
      var si = el("button", "p", T.si), no = el("button", "", T.volver); si.type = no.type = "button"; no.style.marginLeft = "8px";
      pie.appendChild(si); pie.appendChild(no);
      no.onclick = function () { m.textContent = ""; volver(); };
      si.onclick = function () {
        si.disabled = true;
        fetch(API + "/api/perfil/tags", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + tk }, body: JSON.stringify({ agregar: nuevas.map(function (c) { return c[0]; }) }) })
          .then(function (r) { if (!r.ok) throw 0; return r.json(); })
          .then(function () { marco(); var p = msg(); dlg.appendChild(p); p.textContent = T.listo; refrescar(true); })
          .catch(function () { m.textContent = T.error; volver(); });
      };
    };
    contar();
  }
  function abrir(aviso) {
    if (!dlg.open) dlg.showModal();
    var tks = ["rgm_perfil", "rgm_plus", "rgm_acceso"].filter(leer);
    (function probar(k) {
      if (k >= tks.length) { ingreso(aviso); return; }
      var tk = leer(tks[k]);
      fetch(API + "/api/perfil/yo", { headers: { Authorization: "Bearer " + tk } }).then(function (r) {
        if (r.status === 401) { if (tks[k] === "rgm_perfil") poner("rgm_perfil"); probar(k + 1); return; }
        if (r.status === 404) { ingreso(T.sinFicha); return; }
        if (!r.ok) throw 0;
        return r.json().then(function (d) { elegir(d, tk); });
      }).catch(function () { marco(); dlg.appendChild(el("p", "", T.error)); });
    })(0);
  }
  abrirBtn.onclick = function () { abrir(); };

  // suma al filtro lo guardado en D1 (solo agrega a lo que ya muestra la página)
  function refrescar(sinCache) {
    fetch(API + "/api/perfil/publico", sinCache ? { cache: "reload" } : {}).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d) return;
      var mapa = {}; d.fichas.forEach(function (f) { mapa[norm(f.n)] = f[["es", "pt", "en"][I]]; });
      document.querySelectorAll(".mc-card").forEach(function (c) {
        var h = c.querySelector("h3"), t = h && mapa[norm(h.textContent)]; if (!t) return;
        var v = (c.dataset.esp || "").split("|").filter(Boolean);
        t.forEach(function (x) { if (v.indexOf(x) < 0) v.push(x); });
        c.dataset.esp = v.join("|");
      });
      sel.dispatchEvent(new Event("change"));
    }).catch(function () {});
  }
  refrescar();

  var h = location.hash.match(/^#perfil=(.+)$/);
  if (h) {
    history.replaceState(null, "", location.pathname + location.search);
    if (h[1] === "vencido") abrir(T.vencido); else { poner("rgm_perfil", h[1]); abrir(); }
  }
})();
