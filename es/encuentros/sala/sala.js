/* Sala de Encuentros. No contiene ningún enlace ni código de Zoom: los entrega el servidor. */
(function () {
  var API = window.SALA_API || 'https://rgm-sala.alejandrofabriciomotta.workers.dev', K = 'rgm_sala';
  var L = (document.documentElement.lang || 'es').slice(0, 2); if (!/^(es|pt|en)$/.test(L)) L = 'es';
  var LOC = { es: 'es-AR', pt: 'pt-PT', en: 'en-GB' }[L];
  var T = {
    es: { curso: 'En curso', abierto: 'Ingreso abierto', prox: 'Próximo encuentro', luego: 'Más tarde, el mismo día', cancel: 'Cancelado', nada: 'No hay encuentros programados por ahora.', ref: 'Hora de referencia', local: 'Su hora local', abre: 'El ingreso se habilita a las', entrar: 'Ingresar a Zoom', aqui: 'Ingresar aquí', app: 'Abrir en la aplicación Zoom', ins: 'Usted está inscripto.', noins: 'No figura inscripto en este encuentro. Puede ingresar igual.', tit: 'Identifíquese para ingresar', sub: 'El ingreso es gratuito y sin contraseña. Le enviaremos un enlace a su correo.', nom: 'Nombre y apellido', em: 'Correo electrónico', pais: 'País', pedir: 'Enviarme el enlace', enviando: 'Enviando…', ok: 'Listo. Revise su correo (también la carpeta de correo no deseado) y abra el enlace. Vale 30 minutos.', como: 'Ingresa como', noyo: 'No soy yo', id: 'ID de reunión', cod: 'Código', abrir: 'Si Zoom no se abrió, toque aquí', agenda: 'Ver la Agenda',
      e: { datos: 'Complete su nombre, un correo válido y su país.', demasiados: 'Hizo varios pedidos seguidos. Espere una hora o use el enlace que ya le enviamos.', limite_diario: 'Hoy se alcanzó el límite de correos. Si se inscribió, use el enlace que está en su correo de confirmación o recordatorio. Si no, escriba a rgmentores@gmail.com.', vencido: 'Ese enlace venció. Pida uno nuevo aquí abajo.', invalido: 'Ese enlace no es válido. Pida uno nuevo aquí abajo.', fuera_de_horario: 'El ingreso no está habilitado en este momento.', inactiva: 'La Sala todavía no está habilitada.', otro: 'No pudimos completar la operación. Revise su conexión e inténtelo de nuevo.' },
      uso: 'Sobre sus datos: la Red Global de Mentores guarda su nombre, correo y país, a qué encuentro ingresó, cuándo y si estaba inscripto, para registrar la asistencia y darle acceso. No los vende ni los cede; para funcionar se usan los servicios de Cloudflare, Resend y Zoom. Este dispositivo lo recordará; puede borrarlo con «No soy yo». Para consultar, corregir o eliminar sus datos, escriba a rgmentores@gmail.com.' },
    pt: { curso: 'A decorrer', abierto: 'Entrada aberta', prox: 'Próximo encontro', luego: 'Mais tarde, no mesmo dia', cancel: 'Cancelado', nada: 'Não há encontros programados de momento.', ref: 'Hora de referência', local: 'A sua hora local', abre: 'A entrada abre às', entrar: 'Entrar no Zoom', aqui: 'Entrar aqui', app: 'Abrir na aplicação Zoom', ins: 'A sua inscrição consta.', noins: 'Não consta inscrição neste encontro. Pode entrar na mesma.', tit: 'Identifique-se para entrar', sub: 'A entrada é gratuita e sem palavra-passe. Enviaremos uma ligação para o seu email.', nom: 'Nome e apelido', em: 'Email', pais: 'País', pedir: 'Enviar-me a ligação', enviando: 'A enviar…', ok: 'Feito. Verifique o seu email (também o correio não solicitado) e abra a ligação. É válida durante 30 minutos.', como: 'Entra como', noyo: 'Não sou eu', id: 'ID da reunião', cod: 'Código', abrir: 'Se o Zoom não abriu, toque aqui', agenda: 'Ver a Agenda',
      e: { datos: 'Preencha o nome, um email válido e o país.', demasiados: 'Fez vários pedidos seguidos. Aguarde uma hora ou use a ligação já enviada.', limite_diario: 'Hoje foi atingido o limite de emails. Se fez a inscrição, use a ligação do email de confirmação ou de lembrete. Caso contrário, escreva para rgmentores@gmail.com.', vencido: 'Essa ligação expirou. Peça uma nova abaixo.', invalido: 'Essa ligação não é válida. Peça uma nova abaixo.', fuera_de_horario: 'A entrada não está aberta neste momento.', inactiva: 'A Sala ainda não está disponível.', otro: 'Não foi possível concluir. Verifique a ligação à internet e tente de novo.' },
      uso: 'Sobre os seus dados: a Red Global de Mentores guarda o seu nome, email e país, o encontro em que entrou, quando e se havia inscrição, para registar a presença e dar-lhe acesso. Não os vende nem cede; o funcionamento recorre aos serviços da Cloudflare, Resend e Zoom. Este dispositivo vai recordar os dados; pode apagá-los com «Não sou eu». Para consultar, corrigir ou eliminar os seus dados, escreva para rgmentores@gmail.com.' },
    en: { curso: 'In progress', abierto: 'Room open', prox: 'Next meeting', luego: 'Later the same day', cancel: 'Cancelled', nada: 'There are no meetings scheduled at the moment.', ref: 'Reference time', local: 'Your local time', abre: 'The room opens at', entrar: 'Join on Zoom', aqui: 'Join here', app: 'Open in the Zoom app', ins: 'You are registered.', noins: 'You are not registered for this meeting. You may still join.', tit: 'Identify yourself to enter', sub: 'Entry is free and needs no password. We will email you a link.', nom: 'Full name', em: 'Email', pais: 'Country', pedir: 'Send me the link', enviando: 'Sending…', ok: 'Done. Check your email (and your spam folder) and open the link. It is valid for 30 minutes.', como: 'Entering as', noyo: 'This is not me', id: 'Meeting ID', cod: 'Passcode', abrir: 'If Zoom did not open, tap here', agenda: 'View the Agenda',
      e: { datos: 'Please enter your name, a valid email and your country.', demasiados: 'Several requests were made in a row. Please wait an hour or use the link already sent.', limite_diario: 'Today’s email limit has been reached. If you registered, use the link in your confirmation or reminder email. Otherwise, write to rgmentores@gmail.com.', vencido: 'That link has expired. Request a new one below.', invalido: 'That link is not valid. Request a new one below.', fuera_de_horario: 'Entry is not open right now.', inactiva: 'The Room is not available yet.', otro: 'We could not complete the request. Check your connection and try again.' },
      uso: 'About your data: Red Global de Mentores keeps your name, email and country, which meeting you entered, when and whether you had registered, in order to record attendance and give you access. It does not sell or pass them on; the service runs on Cloudflare, Resend and Zoom. This device will remember you; you can erase this with “This is not me”. To see, correct or delete your data, write to rgmentores@gmail.com.' }
  }[L];
  var $ = function (id) { return document.getElementById(id); };
  function leer() { try { return localStorage.getItem(K); } catch (e) { return mem; } }
  function guardar(v) { mem = v; try { v ? localStorage.setItem(K, v) : localStorage.removeItem(K); } catch (e) {} }
  var PROBAR = /[?&]integrada=1(&|$)/.test(location.search);
  var conWeb = function () { return datos.integrada === 'si' || (datos.integrada === 'prueba' && PROBAR); };
  var mem = null, datos = null, desfase = 0, firma = '', zoom = {};
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }
  function aviso(c) { $('aviso').textContent = c ? (T.e[c] || T.e.otro) : ''; }
  function api(ruta, cuerpo) {
    var h = {}, tk = leer(); if (tk) h.authorization = 'Bearer ' + tk;
    var o = { headers: h, cache: 'no-store' };
    if (cuerpo) { o.method = 'POST'; h['content-type'] = 'application/json'; o.body = JSON.stringify(cuerpo); }
    return fetch(API + ruta, o).then(function (r) { return r.json(); });
  }
  function fecha(iso, zona) {
    var o = { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }; if (zona) o.timeZone = zona;
    return new Intl.DateTimeFormat(LOC, o).format(new Date(iso));
  }
  function hora(iso) { return new Intl.DateTimeFormat(LOC, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(iso)); }
  var ahora = function () { return Date.now() + desfase; };

  function tarjeta(ev, principal) {
    var abre = Date.parse(ev.abre), ini = Date.parse(ev.inicio), fin = Date.parse(ev.fin), t = ahora(), ab = t >= abre && t < fin;
    var c = el('article', 'sala-caja');
    c.appendChild(el('span', 'sala-estado' + (ab ? ' vivo' : ''), ab ? (t >= ini ? T.curso : T.abierto) : T.prox));
    c.appendChild(el('h2', '', ev.nombre));
    c.appendChild(el('p', '', T.ref + ' (' + ev.pais + '): ' + fecha(ev.inicio, ev.zona)));
    c.appendChild(el('p', '', T.local + ': ' + fecha(ev.inicio)));
    if (datos.sesion) c.appendChild(el('p', 'sala-datos', ev.inscripto ? T.ins : T.noins));
    if (!ab && principal) c.appendChild(el('p', '', T.abre + ' ' + hora(ev.abre) + ' (' + T.local.toLowerCase() + ').'));
    if (datos.sesion && principal) {
      if (conWeb()) {
        var w = el('button', 'boton boton--oro', T.aqui); w.type = 'button'; w.disabled = !ab;
        w.addEventListener('click', function () { location.assign('reunion/#e=' + encodeURIComponent(ev.id)); });
        c.appendChild(w);
      }
      var b = el('button', conWeb() ? 'sala-link sala-otra' : 'boton boton--oro', conWeb() ? T.app : T.entrar); b.type = 'button'; b.disabled = !ab;
      b.addEventListener('click', function () { entrar(ev.id, b); });
      c.appendChild(b);
      var z = zoom[ev.id];
      if (z && ab) {
        var d = el('div', 'sala-zoom');
        if (z.id) d.appendChild(el('p', '', T.id + ': ' + z.id));
        if (z.codigo) d.appendChild(el('p', '', T.cod + ': ' + z.codigo));
        var a = el('a', '', T.abrir); a.href = z.url; a.rel = 'noopener noreferrer'; d.appendChild(a); c.appendChild(d);
      }
    }
    return c;
  }
  function entrar(id, b) {
    b.disabled = true; aviso();
    api('/entrar', { encuentro: id, idioma: L }).then(function (r) {
      if (!r.ok) { if (r.error === 'sin_sesion') guardar(null); aviso(r.error); return cargar(); }
      zoom[id] = r; pintar(true); (window.SALA_ABRIR || function (u) { location.assign(u); })(r.url);
    }).catch(function () { aviso('otro'); b.disabled = false; });
  }
  function estadoDe(ev) { var t = ahora(); return ev.id + ':' + (t >= Date.parse(ev.inicio)) + (t >= Date.parse(ev.abre)) + (t >= Date.parse(ev.fin)) + ev.inscripto; }
  function pintar(forzar) {
    var principales = datos.abiertos.length ? datos.abiertos : datos.proximo ? [datos.proximo] : [];
    var f = principales.concat(datos.luego, datos.cancelados).map(estadoDe).join('|') + !!datos.sesion;
    if (f === firma && !forzar) return; firma = f;
    var z = $('encuentros'); z.textContent = '';
    datos.cancelados.forEach(function (ev) { var c = el('article', 'sala-caja'); c.appendChild(el('span', 'sala-estado', T.cancel)); c.appendChild(el('h2', '', ev.nombre)); c.appendChild(el('p', '', fecha(ev.inicio))); z.appendChild(c); });
    principales.forEach(function (ev) { z.appendChild(tarjeta(ev, true)); });
    if (!principales.length) z.appendChild(el('p', 'sala-caja', T.nada));
    if (datos.luego.length) { z.appendChild(el('h2', '', T.luego)); datos.luego.forEach(function (ev) { z.appendChild(tarjeta(ev, false)); }); }
    $('ingreso').hidden = !!datos.sesion;
    var q = $('quien'); q.textContent = ''; q.hidden = !datos.sesion;
    if (datos.sesion) {
      q.appendChild(document.createTextNode(T.como + ' ' + datos.sesion.nombre + ' (' + datos.sesion.email + '). '));
      var s = el('button', 'sala-link', T.noyo); s.type = 'button';
      s.addEventListener('click', function () { guardar(null); zoom = {}; aviso(); cargar(); }); q.appendChild(s);
    }
  }
  function cargar() {
    return api('/estado?l=' + L).then(function (r) {
      if (!r.ok) throw new Error();
      if (leer() && !r.sesion) guardar(null);
      datos = r; desfase = Date.parse(r.ahora) - Date.now(); pintar(true);
    }).catch(function () { aviso('otro'); });
  }

  $('t-tit').textContent = T.tit; $('t-sub').textContent = T.sub; $('t-nom').textContent = T.nom; $('t-em').textContent = T.em; $('t-pais').textContent = T.pais; $('pedir').textContent = T.pedir; $('uso').textContent = T.uso; $('agenda').textContent = T.agenda;
  $('frm').addEventListener('submit', function (e) {
    e.preventDefault(); var f = e.target.elements, b = $('pedir'), m = $('resultado');
    var c = { nombre: f.nombre.value.trim(), email: f.email.value.trim(), pais: f.pais.value.trim(), botcheck: f.botcheck.value, idioma: L };
    function falla(cod) { m.className = 'sala-aviso'; m.textContent = T.e[cod] || T.e.otro; }
    m.textContent = ''; m.className = ''; aviso();
    if (!c.nombre || !c.pais || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c.email)) return falla('datos');
    b.disabled = true; b.textContent = T.enviando;
    api('/pedir', c).then(function (r) { if (r.ok) m.textContent = T.ok; else falla(r.error); })
      .catch(function () { falla('otro'); })
      .then(function () { b.disabled = false; b.textContent = T.pedir; });
  });

  // El enlace llega después de «#», que no viaja al servidor web; se borra de la barra enseguida.
  function arrancar() {
    var h = location.hash.match(/^#([tp])=([A-Za-z0-9_.-]+)$/);
    if (!h) return cargar();
    history.replaceState(null, '', location.pathname + location.search);
    var cuerpo = {}; cuerpo[h[1]] = h[2];
    api('/canjear', cuerpo).then(function (r) { if (r.ok) { guardar(r.sesion); aviso(); } else aviso(r.error); }).catch(function () { aviso('otro'); }).then(cargar);
  }
  window.addEventListener('hashchange', arrancar);
  arrancar();
  setInterval(function () { if (datos) pintar(false); }, 5000);
  setInterval(function () { if (!document.hidden) cargar(); }, 60000);
})();
