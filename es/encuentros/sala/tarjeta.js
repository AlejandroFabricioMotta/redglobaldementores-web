/* Tarjeta «Sala de Encuentros» para la portada de la Agenda (es, pt, en).
   Lee el estado público de la Sala; no contiene enlaces ni códigos de Zoom. Si la Sala no responde, no se muestra. */
(function () {
  var API = window.SALA_API || 'https://rgm-sala.alejandrofabriciomotta.workers.dev';
  var L = (document.documentElement.lang || 'es').slice(0, 2); if (!/^(es|pt|en)$/.test(L)) L = 'es';
  var LOC = { es: 'es-AR', pt: 'pt-PT', en: 'en-GB' }[L];
  var T = {
    es: { tit: 'Sala de Encuentros', vivo: 'En vivo ahora', abierta: 'Sala abierta', quieta: 'Sin actividad en este momento', prox: 'Próximo encuentro', nada: 'No hay encuentros programados por ahora.', empieza: 'Empieza a las', hasta: 'Hasta las', local: 'su hora local', entrar: 'Ingresar', ver: 'Ver la Sala', nota: 'Ingrese aunque no se haya inscripto.' },
    pt: { tit: 'Sala de Encontros', vivo: 'Em direto agora', abierta: 'Sala aberta', quieta: 'Sem atividade neste momento', prox: 'Próximo encontro', nada: 'Não há encontros programados de momento.', empieza: 'Começa às', hasta: 'Até às', local: 'a sua hora local', entrar: 'Entrar', ver: 'Ver a Sala', nota: 'Entre mesmo sem inscrição.' },
    en: { tit: 'Meeting Room', vivo: 'Live now', abierta: 'Room open', quieta: 'No activity right now', prox: 'Next meeting', nada: 'There are no meetings scheduled at the moment.', empieza: 'Starts at', hasta: 'Until', local: 'your local time', entrar: 'Join', ver: 'View the Room', nota: 'Join even if you have not registered.' }
  }[L];
  var hero = document.querySelector('.ag-hero .contenedor'); if (!hero) return;
  var datos = null, desfase = 0, caja = null;
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }
  function hora(iso) { return new Intl.DateTimeFormat(LOC, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(iso)); }
  function fecha(iso) { return new Intl.DateTimeFormat(LOC, { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(iso)); }

  function armar() {
    var css = el('style');
    css.textContent = '.ag-hero .contenedor.con-sala{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:40px;align-items:center}'
      + '.sala-t{border-radius:18px;padding:24px 22px;text-align:center;border:1px solid var(--linea);background:rgba(255,255,255,.06);color:var(--texto-suave)}'
      + '.sala-t p{margin:0 0 8px;font-size:.92rem;line-height:1.5}.sala-t .sala-t-tit{font-size:1.25rem;font-weight:700;color:#fff}'
      + '.sala-t .sala-t-estado{font-size:.72rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase}'
      + '.sala-t .sala-t-nombre{font-weight:600;color:#fff}.sala-t .boton{width:100%;justify-content:center;margin:8px 0 10px}'
      + '.sala-t.abierta{background:#F4EBD0;border:2px solid var(--oro);color:#3A0B22;box-shadow:0 8px 28px rgba(0,0,0,.3)}'
      + '.sala-t.abierta .sala-t-tit,.sala-t.abierta .sala-t-nombre{color:#651A3D}'
      + '.sala-t.abierta .sala-t-estado{color:#9B1140}.sala-t.abierta .sala-t-estado::before{content:"● "}'
      + '@media(max-width:900px){.ag-hero .contenedor.con-sala{grid-template-columns:minmax(0,1fr);gap:22px}}';
    document.head.appendChild(css);
    var texto = el('div'); while (hero.firstChild) texto.appendChild(hero.firstChild);
    caja = el('aside'); caja.setAttribute('aria-live', 'polite'); hero.classList.add('con-sala'); hero.appendChild(texto); hero.appendChild(caja);
  }
  var firma = '';
  function pintar() {
    var t = Date.now() + desfase;
    var lista = datos.abiertos.concat(datos.proximo ? [datos.proximo] : [], datos.luego).filter(function (e) { return t < Date.parse(e.fin); });
    var ev = lista.filter(function (e) { return t >= Date.parse(e.abre); })[0], ab = !!ev;
    ev = ev || lista[0];
    var vivo = ab && t >= Date.parse(ev.inicio), f = [ev && ev.id, ab, vivo].join();
    if (f === firma) return; firma = f;
    if (!caja) armar();
    caja.className = 'sala-t' + (ab ? ' abierta' : ''); caja.textContent = '';
    caja.appendChild(el('p', 'sala-t-tit', T.tit));
    caja.appendChild(el('p', 'sala-t-estado', ab ? (vivo ? T.vivo : T.abierta) : T.quieta));
    if (!ev) caja.appendChild(el('p', '', T.nada));
    else if (ab) {
      caja.appendChild(el('p', 'sala-t-nombre', ev.nombre));
      caja.appendChild(el('p', '', (vivo ? T.hasta + ' ' + hora(ev.fin) : T.empieza + ' ' + hora(ev.inicio)) + ' (' + T.local + ')'));
    } else {
      caja.appendChild(el('p', '', T.prox + ':'));
      caja.appendChild(el('p', 'sala-t-nombre', ev.nombre));
      caja.appendChild(el('p', '', fecha(ev.inicio) + ' (' + T.local + ')'));
    }
    var a = el('a', 'boton ' + (ab ? 'boton--oro' : 'boton--borde'), ab ? T.entrar : T.ver); a.href = '../sala/'; caja.appendChild(a);
    caja.appendChild(el('p', '', T.nota));
  }
  function cargar() {
    return fetch(API + '/estado?l=' + L, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (r) {
      if (!r.ok) return; datos = r; desfase = Date.parse(r.ahora) - Date.now(); firma = ''; pintar();
    }).catch(function () {});
  }
  cargar();
  setInterval(function () { if (datos) pintar(); }, 5000);
  setInterval(function () { if (!document.hidden) cargar(); }, 60000);
})();
