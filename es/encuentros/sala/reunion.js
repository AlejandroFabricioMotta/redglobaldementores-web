/* Reunión de Zoom dentro de la web (Meeting SDK, vista de página completa). Sin claves: la firma la entrega el servidor. */
(function () {
  var API = window.SALA_API || 'https://rgm-sala.alejandrofabriciomotta.workers.dev';
  var V = '6.10.5', BASE = 'https://source.zoom.us/';
  var L = (document.documentElement.lang || 'es').slice(0, 2); if (!/^(es|pt|en)$/.test(L)) L = 'es';
  var T = {
    es: { cargando: 'Preparando la sala…', volver: 'Volver a la Sala', app: 'Abrir en la aplicación Zoom', sin: 'Primero identifíquese en la Sala.', fuera: 'El ingreso no está habilitado en este momento.', falla: 'No pudimos abrir la reunión aquí.' },
    pt: { cargando: 'A preparar a sala…', volver: 'Voltar à Sala', app: 'Abrir na aplicação Zoom', sin: 'Primeiro identifique-se na Sala.', fuera: 'A entrada não está aberta neste momento.', falla: 'Não foi possível abrir a reunião aqui.' },
    en: { cargando: 'Preparing the room…', volver: 'Back to the Room', app: 'Open in the Zoom app', sin: 'Please identify yourself in the Room first.', fuera: 'Entry is not open right now.', falla: 'We could not open the meeting here.' }
  }[L];
  var IDIOMA_ZOOM = { es: 'es-ES', pt: 'pt-PT', en: 'en-US' }[L];
  var $ = function (id) { return document.getElementById(id); };
  var respaldo = null, listo = false;
  $('volver').textContent = T.volver; $('app').textContent = T.app; $('estado').textContent = T.cargando;
  function falla(texto) {
    if (listo) return;
    $('previo').hidden = false; $('estado').textContent = texto || T.falla;
    // Zoom agrega su pantalla y sus ventanas al final de la página: se ocultan todas para que se vea el aviso.
    Array.prototype.forEach.call(document.body.children, function (e) { if (e.id !== 'previo') e.style.setProperty('display', 'none', 'important'); });
    if (respaldo) { $('app').href = respaldo; $('app').hidden = false; }
  }
  function script(src) {
    return new Promise(function (ok, mal) {
      var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = mal; document.head.appendChild(s);
    });
  }
  function sdk() {
    if (window.ZoomMtg) return Promise.resolve();
    // En orden: el SDK necesita que estas piezas ya estén cargadas.
    return ['react', 'react-dom', 'redux', 'redux-thunk', 'react-redux', 'lodash']
      .map(function (n) { return BASE + V + '/lib/vendor/' + n + '.min.js'; })
      .concat(BASE + 'zoom-meeting-' + V + '.min.js')
      .reduce(function (p, u) { return p.then(function () { return script(u); }); }, Promise.resolve());
  }
  function unirse(d) {
    var Z = window.ZoomMtg;
    Z.setZoomJSLib(BASE + V + '/lib', '/av');
    Z.preLoadWasm(); Z.prepareWebSDK();
    try { Z.i18n.load(IDIOMA_ZOOM); Z.i18n.reload(IDIOMA_ZOOM); } catch (e) {}
    var z = document.getElementById('zmmtg-root'); if (z) z.style.display = 'block';
    Z.init({
      leaveUrl: new URL('../', location.href).href, patchJsMedia: true,
      success: function () {
        Z.join({
          signature: d.signature, meetingNumber: d.meetingNumber, passWord: d.passWord, userName: d.userName,
          success: function () { listo = true; $('previo').hidden = true; },
          error: function (e) { console.log('zoom join', e && e.errorCode); falla(); }
        });
      },
      error: function (e) { console.log('zoom init', e && e.errorCode); falla(); }
    });
    $('previo').hidden = true;
  }
  var sesion = null; try { sesion = localStorage.getItem('rgm_sala'); } catch (e) {}
  var h = location.hash.match(/^#e=([^&]+)$/);
  if (!sesion || !h) return falla(T.sin);
  fetch(API + '/entrar', { method: 'POST', cache: 'no-store', headers: { authorization: 'Bearer ' + sesion, 'content-type': 'application/json' }, body: JSON.stringify({ encuentro: decodeURIComponent(h[1]), idioma: L, modo: 'web' }) })
    .then(function (r) { return r.json(); })
    .then(function (r) {
      if (r.error === 'sin_sesion') return falla(T.sin);
      if (r.error === 'fuera_de_horario') return falla(T.fuera);
      if (!r.ok || !r.sdk) return falla();
      respaldo = r.url;
      return sdk().then(function () { unirse(r.sdk); });
    })
    .catch(function () { falla(); });
})();
