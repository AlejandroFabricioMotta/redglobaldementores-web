/* HOMERO · versión 0.3 Beta (respuestas fijas, sin IA).
   No usa claves, no guarda datos y no envía nada a ningún servidor. */
(function (root) {
  "use strict";

  /* ---------- Búsqueda ---------- */
  // Cada regla es [expresión, puntos] sobre el texto sin acentos.
  var REGLAS = {
    es: {
      "que-mentoria": [["(que es|que significa|definicion de|en que consiste) (la )?(mentoria|mentoring)", 20]],
      "que-mentor": [["(que es|que hace|rol (de|del)|funcion del|para que sirve) (un |el )?mentor\\b", 20]],
      "vs-coaching": [["coach", 20]],
      "vs-psicoterapia": [["terapia|terapeut|psicolog", 20]],
      "vs-consultoria": [["consultor|docencia|docente|profesor", 20]],
      "componentes": [["(componentes|pilares|elementos).*mentoria", 20]],
      "ambitos": [["ambitos|(donde|para que) (se aplica|sirve).*(mentoria|mentoring)|mentoria.*(empresa|organizacion)", 20]],
      "no-directiva": [["mentor.*(dice|decir|decide|consejos?|aconseja)", 20]],
      "confidencial": [["confidencial|secreto|mentor.*(contar|cuenta) lo que", 20]],
      "principios": [["principios", 18]],
      "incumplimiento": [["(mentor.*(no cumpl|incumpl|falta))|denunci|sancion|tribunal", 24]],
      "que-rgm": [["que (es|hace) (la )?(rgm|red global|red de mentores|red)$", 20]],
      "proposito": [["proposito|mision|objetivo de|para que existe", 20]],
      "valores": [["\\bvalores\\b", 20]],
      "compromisos": [["compromisos|obligaciones|se espera de un miembro", 20]],
      "lucro": [["lucro|holding|representa legal|figura (legal|juridica)", 24]],
      "idiomas": [["idiomas?|en (portugues|ingles)", 18]],
      "carta-magna": [["carta magna|reglamento|estatuto", 24]],
      "colaborar": [["colaborar|voluntari|ayudar (a|en) la", 20]],
      "embajador": [["(ser|hacerme|convertirme|postul\\w*).*embajador", 24]],
      "experiencia": [["sin (formar|curs|estudiar|hacer (la )?formacion)|certific.*experiencia|experiencia.*certific", 24]],
      "zona-privada": [["(zona|area) privada", 30]],
      "entradas": [["(entradas?|inscri\\w*|ticket).*congreso|congreso.*(entradas?|inscri\\w*|precio|cuesta)|(entradas?).*barcelona", 30]],
      cursos: [["plataforma|e ?learning", 6], ["\\bcursos?\\b", 4], ["estudiar (en linea|online|virtual)", 6]],
      libros: [["bookstore|tienda|libreria|\\bventa\\b|comprar|\\bcompro\\b", 6], ["\\blibros?\\b|magazines?|antologias?", 3]],
      publicar: [["\\b(mi|mis) (libros?|obras?)\\b|publicar|\\bpublico\\b|escribir un libro|\\bautor(es)?\\b", 14]],
      agenda: [["agenda|\\bencuentros\\b|proximo encuentro|encuentro (virtual|online)|\\bforos?\\b|\\bzoom\\b|reunion", 8]],
      beneficios: [["beneficios?|miembro activo|membresia", 8]],
      directorio: [["directorio|galeria|mentores certificados|(buscar|contratar|encontrar|busco).*\\bmentor(es)?\\b", 8]],
      distinguidos: [["distinguid|master ?mentors?|emeritos?|legado ?activo|distincion", 14]],
      manuales: [["\\bmanual(es)?\\b|guias? de (la )?mentoria", 8]],
      "programa-intensivo": [["intensiv", 20]],
      certificarme: [["certific(arme|arse|arte|ar\\b|acion|aciones|o\\b)|expert mentor|trainee|professional mentor", 8]],
      "buscar-centro": [["(encontrar|buscar|busco|encuentro un|donde hay).*centro|centros? de formacion|centros? formador", 8]],
      "ser-centro": [["\\b(ser|hacerme|convertir(me)? en|abrir|certificar (mi|un))\\b.*\\bcentro|franquicia", 18]],
      universidades: [["universidad|posgrado|maestria|diplomatura", 12]],
      autoridades: [["autoridad|president|director(es|a|as)?\\b|vicepresident|embajador|quien(es)? (dirige|conduce|lidera)", 10]],
      etica: [["\\betica\\b|deontolog|conducta", 14]],
      congreso: [["congreso", 14]],
      rgmplus: [["rgm ?plus|portal multimedia|suscrib|suscripcion|\\bvideos?\\b", 10]],
      grabaciones: [["grabacion|grabad|volver a ver|(foros?|encuentros?|simposios?|congresos?)\\b.*(pasad|\\bpaso\\b|pasaron|anterior)", 18]],
      comunidad: [["comunidad|participar|participo|interactuar|grupos? de (whatsapp|wapp)|unirme|sumarme", 10]]
    },
    pt: {
      "que-mentoria": [["(o que e|que significa|definicao de|em que consiste) (a |o )?(mentoria|mentoring)", 20]],
      "que-mentor": [["(o que e|o que faz|papel do|funcao do|para que serve) (um |o )?mentor\\b", 20]],
      "vs-coaching": [["coach", 20]],
      "vs-psicoterapia": [["terapia|terapeut|psicolog", 20]],
      "vs-consultoria": [["consultor|docencia|docente|professor", 20]],
      "componentes": [["(componentes|pilares|elementos).*mentoria", 20]],
      "ambitos": [["ambitos|(onde|para que) (se aplica|serve).*mentoria|mentoria.*(empresa|organizac)", 20]],
      "no-directiva": [["mentor.*(diz|decide|conselhos?|aconselha)", 20]],
      "confidencial": [["confidencial|segredo|mentor.*(contar|conta) o que", 20]],
      "principios": [["principios", 18]],
      "incumplimiento": [["(mentor.*(nao cumpr|incumpr))|denunci|sanc|tribunal", 24]],
      "que-rgm": [["o que (e|faz) (a )?(rgm|rede global|rede de mentores|rede)$", 20]],
      "proposito": [["proposito|missao|objetivo da|para que existe", 20]],
      "valores": [["\\bvalores\\b", 20]],
      "compromisos": [["compromissos|obrigacoes|se espera de um membro", 20]],
      "lucro": [["lucrativ|lucro|holding|representa legal", 24]],
      "idiomas": [["linguas?|idiomas?|em (portugues|ingles)", 18]],
      "carta-magna": [["carta magna|regulamento|estatuto", 24]],
      "colaborar": [["colaborar|voluntari|ajudar a", 20]],
      "embajador": [["(ser|tornar|candidat\\w*).*embaixador", 24]],
      "experiencia": [["sem (formacao|formar|estudar)|certific.*experiencia|experiencia.*certific", 24]],
      "zona-privada": [["(zona|area) privada", 30]],
      "entradas": [["(bilhetes?|inscri\\w*|entradas?).*congresso|congresso.*(bilhetes?|inscri\\w*|preco|custa)|bilhetes?.*barcelona", 30]],
      cursos: [["plataforma|e ?learning", 6], ["\\bcursos?\\b", 4], ["estudar online", 6]],
      libros: [["bookstore|\\bloja\\b|livraria|\\bvenda\\b|comprar|\\bcompro\\b", 6], ["\\blivros?\\b|revistas?|antologias?", 3]],
      publicar: [["\\b(meu|meus) (livros?|obras?)\\b|publicar|escrever um livro|\\bautor(es)?\\b", 14]],
      agenda: [["agenda|\\bencontros\\b|proximo encontro|encontro (virtual|online)|\\bforum\\b|\\bzoom\\b|reuniao", 8]],
      beneficios: [["beneficios?|membro ativo|adesao|\\bquota\\b", 8]],
      directorio: [["diretorio|galeria|mentores certificados|(procurar|contratar|encontrar|procuro).*\\bmentor(es)?\\b", 8]],
      distinguidos: [["distinguid|master ?mentors?|emeritos?|legado ?a(c)?tivo|distinc", 14]],
      manuales: [["\\bmanua(l|is)\\b|guias? da mentoria", 8]],
      "programa-intensivo": [["intensiv", 20]],
      certificarme: [["certificar me|certificar\\b|certificacao|certificacoes|me certifico|expert mentor|trainee|professional mentor", 8]],
      "buscar-centro": [["(encontrar|procurar|procuro|onde ha).*centro|centros? de formacao", 8]],
      "ser-centro": [["\\b(ser|tornar( me)?|abrir|certificar (o )?(meu|um))\\b.*\\bcentro|franquia", 18]],
      universidades: [["universidade|pos graduacao|mestrado", 12]],
      autoridades: [["autoridade|president|\\bdiretor(es|a|as)?\\b|vice president|embaixador|quem (dirige|lidera)", 10]],
      etica: [["\\betica\\b|deontologi|conduta", 14]],
      congreso: [["congresso", 14]],
      rgmplus: [["rgm ?plus|portal multimedia|subscrever|subscricao|\\bvideos?\\b", 10]],
      grabaciones: [["gravac|gravad|\\brever\\b|(foruns?|forum|encontros?|simposios?|congressos?)\\b.*(passad|passou|passaram|realizaram|realizou|anterior)", 18]],
      comunidad: [["comunidade|participar|participo|interagir|grupos? (de|do) whatsapp", 10]]
    },
    en: {
      "que-mentoria": [["(what is|what does|definition of|meaning of) (a |the )?(mentoring|mentorship)", 20]],
      "que-mentor": [["(what is|what does|role of) (a |the )?mentor\\b", 20]],
      "vs-coaching": [["coach", 20]],
      "vs-psicoterapia": [["therap|psycholog", 20]],
      "vs-consultoria": [["consult|teach", 20]],
      "componentes": [["(components|pillars|elements).*mentoring", 20]],
      "ambitos": [["(where|what).*mentoring.*(appl|used)|mentoring.*(company|organi)", 20]],
      "no-directiva": [["mentor.*(tell me|decide|advice|advise)", 20]],
      "confidencial": [["confidential|secret|mentor.*share what", 20]],
      "principios": [["principles", 18]],
      "incumplimiento": [["breach|report a mentor|complain|sanction|tribunal|mentor.*(not follow|breaks)", 24]],
      "que-rgm": [["what (is|does) (the )?(rgm|gmn|global mentoring network|network)( do)?$", 20]],
      "proposito": [["purpose|mission|goal of", 20]],
      "valores": [["\\bvalues\\b", 20]],
      "compromisos": [["commitments|obligations|expected of a member", 20]],
      "lucro": [["profit|holding|legally represent", 24]],
      "idiomas": [["languages?|(english|portuguese) community", 18]],
      "carta-magna": [["carta magna|charter", 24]],
      "colaborar": [["collaborat|volunteer|help the", 20]],
      "embajador": [["(be|become|apply).*ambassador", 24]],
      "experiencia": [["without (training|studying|a course)|certif.*experience|experience.*certif", 24]],
      "zona-privada": [["private (area|zone)", 30]],
      "entradas": [["(tickets?|regist\\w*).*congress|congress.*(tickets?|regist\\w*|price|cost)|tickets?.*barcelona", 30]],
      cursos: [["platform|e ?learning", 6], ["\\bcourses?\\b", 4], ["study online", 6]],
      libros: [["bookstore|\\bshop\\b|\\bbuy\\b|\\bsale\\b", 6], ["\\bbooks?\\b|magazines?|antholog", 3]],
      publicar: [["\\bmy (books?|work)\\b|publish|write a book|\\bauthors?\\b", 14]],
      agenda: [["agenda|\\bmeetings?\\b|\\bzoom\\b|\\bforums?\\b", 8]],
      beneficios: [["benefits?|active member|membership", 8]],
      directorio: [["directory|gallery|certified mentors?|(find|hire|search).*\\bmentors?\\b", 8]],
      distinguidos: [["distinguished|master ?mentors?|emerit|legado ?activo|distinction", 14]],
      manuales: [["\\bmanuals?\\b", 8]],
      "programa-intensivo": [["intensiv", 20]],
      certificarme: [["get certified|certification|become certified|get a certificate|expert mentor|trainee|professional mentor", 8]],
      "buscar-centro": [["(find|search).*cent(re|er)|training cent(re|er)s?", 8]],
      "ser-centro": [["\\b(become|open|certify)\\b.*\\bcent(re|er)|franchise", 18]],
      universidades: [["universit|postgraduate|\\bdegree\\b", 12]],
      autoridades: [["authorit|president|\\bdirectors?\\b|who (leads|runs)", 10]],
      etica: [["\\bethics?\\b|conduct|deontolog", 14]],
      congreso: [["\\bcongress\\b|conference", 14]],
      rgmplus: [["rgm ?plus|multimedia portal|subscri|\\bvideos?\\b", 10]],
      grabaciones: [["recording|recorded|replay|watch again|(past|previous|missed)\\b.*(forum|meeting|event|symposi|congress)|(forums?|meetings?|events?|symposi\\w*|congress)\\b.*(past|already|missed)", 18]],
      comunidad: [["community|take part|participat|interact|whatsapp groups?", 10]]
    }
  };

  var REIMPRESION = {
    es: /(reimpr|copia|duplicado|perdi|reenvi).*diploma|diploma.*(reimpr|copia|duplicado|perdi)/,
    pt: /(reimpr|copia|segunda via|perdi|reenvi).*diploma|diploma.*(reimpr|copia|segunda via|perdi)/,
    en: /(reprint|copy|duplicate|lost|resend).*diploma|diploma.*(reprint|copy|duplicate|lost)/
  };

  function normalizar(t) {
    return String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\+/g, " plus ")
      .replace(/[^a-z0-9]+/g, " ").trim();
  }

  // Devuelve {tipo:"derivacion"|"respuesta"|"opciones"|"nada", ...}
  function buscar(base, lang, texto) {
    var q = normalizar(texto);
    if (!q) return { tipo: "nada" };
    function igual(r) { return [r.q[lang]].concat((r.v && r.v[lang]) || []).some(function (f) { return normalizar(f) === q; }); }
    var exacta = base.respuestas.filter(igual)[0];
    if (exacta) return { tipo: "respuesta", ids: [exacta.id] };
    if (REIMPRESION[lang].test(q)) return { tipo: "respuesta", ids: ["diploma"] };
    for (var i = 0; i < base.derivaciones.length; i++) {
      var d = base.derivaciones[i];
      if (new RegExp(d.patron[lang]).test(q)) return { tipo: "derivacion", derivacion: d };
    }
    var puntos = base.respuestas.map(function (r) {
      var p = (REGLAS[lang][r.id] || []).reduce(function (s, regla) {
        return s + (new RegExp(regla[0]).test(q) ? regla[1] : 0);
      }, 0);
      return { id: r.id, p: p };
    }).filter(function (x) { return x.p >= 3; }).sort(function (a, b) { return b.p - a.p; });
    if (!puntos.length) return { tipo: "nada" };
    var cercanas = puntos.filter(function (x) { return puntos[0].p - x.p <= 2; });
    if (cercanas.length === 1) return { tipo: "respuesta", ids: [cercanas[0].id] };
    return { tipo: "opciones", ids: cercanas.slice(0, 3).map(function (x) { return x.id; }) };
  }

  // Precio de Miembro Activo según la fecha en Argentina.
  function precio(lang, fecha) {
    var hoy = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Argentina/Cordoba" }).format(fecha || new Date());
    var valor = hoy <= "2026-12-31" ? 50 : 100;
    return (lang === "es" ? "u$s " : "USD ") + valor;
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { buscar: buscar, normalizar: normalizar, precio: precio, REGLAS: REGLAS };
    return;
  }

  /* ---------- Pantalla ---------- */
  var TXT = {
    es: { sub: "Beta · en prueba", abrir: "Abrir HOMERO, el asistente de la RGM (en prueba)", cerrar: "Cerrar",
      hola: "Hola, soy HOMERO, el asistente virtual de la Red Global de Mentores. Estoy en prueba (Beta). Elija una pregunta o escriba la suya.",
      sitio: "El sitio", mentoria: "Mentoría", campo: "Escriba su pregunta", enviar: "Preguntar",
      otras: "Ver las preguntas frecuentes", varias: "¿Cuál de estas preguntas desea hacer?",
      nada: "Todavía no tengo esa respuesta. Escríbanos por WhatsApp y una persona le atenderá.",
      prox: "Preguntas sobre Mentoría y la Red, según nuestra Carta Magna. Elija una o escriba la suya.",
      verMan: "Ver los Manuales", wa: "WhatsApp +54 9 341 5421624", mail: "Escribir a info@RGMentores.org",
      pie: "HOMERO no solicita ni guarda datos personales." },
    pt: { sub: "Beta · em teste", abrir: "Abrir o HOMERO, o assistente da RGM (em teste)", cerrar: "Fechar",
      hola: "Olá, sou o HOMERO, o assistente virtual da Rede Global de Mentores. Estou em fase de teste (Beta). Escolha uma pergunta ou escreva a sua.",
      sitio: "O site", mentoria: "Mentoria", campo: "Escreva a sua pergunta", enviar: "Perguntar",
      otras: "Ver as perguntas frequentes", varias: "Qual destas perguntas deseja fazer?",
      nada: "Ainda não tenho essa resposta. Contacte-nos por WhatsApp e uma pessoa irá responder-lhe.",
      prox: "Perguntas sobre Mentoria e sobre a Rede, segundo a nossa Carta Magna. Escolha uma ou escreva a sua.",
      verMan: "Ver os Manuais", wa: "WhatsApp +54 9 341 5421624", mail: "Escrever para info@redeglobaldementores.org",
      pie: "O HOMERO não pede nem guarda dados pessoais." },
    en: { sub: "Beta · being tested", abrir: "Open HOMERO, the RGM assistant (beta)", cerrar: "Close",
      hola: "Hello, I am HOMERO, the virtual assistant of the Global Mentoring Network. I am being tested (Beta). Choose a question or type your own.",
      sitio: "The website", mentoria: "Mentoring", campo: "Type your question", enviar: "Ask",
      otras: "See the frequent questions", varias: "Which of these questions would you like to ask?",
      nada: "I do not have that answer yet. Please contact us on WhatsApp and a member of our team will help you.",
      prox: "Questions about Mentoring and the Network, based on our Carta Magna. Choose one or type your own.",
      verMan: "See the manuals", wa: "WhatsApp +54 9 341 5421624", mail: "Email info@globalmentoringnetwork.org",
      pie: "HOMERO does not ask for or store personal data." }
  };

  root.HOMERO = function (op) {
    var base = op.base, lang = TXT[op.lang] ? op.lang : "es", pestana = "sitio";
    function el(tag, clase, texto) {
      var n = document.createElement(tag);
      if (clase) n.className = clase;
      if (texto != null) n.textContent = texto;
      return n;
    }
    var boton = el("button", "homero-btn"); boton.type = "button";
    var img = el("img"); img.src = op.imagen; img.alt = "";
    boton.appendChild(img); boton.appendChild(el("span", "homero-punto"));

    var panel = el("div", "homero-panel"); panel.id = "homero-panel"; panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "HOMERO"); panel.hidden = true;
    boton.setAttribute("aria-controls", "homero-panel");

    var cab = el("div", "homero-cab");
    var foto = el("img"); foto.src = op.imagen; foto.alt = "";
    var nombre = el("div", "homero-nombre"); nombre.appendChild(el("strong", null, "HOMERO"));
    var estado = el("span", "homero-estado"); var p1 = el("i"); var estadoTxt = el("span");
    estado.appendChild(p1); estado.appendChild(estadoTxt); nombre.appendChild(estado);
    var cerrar = el("button", "homero-cerrar", "×"); cerrar.type = "button";
    cab.appendChild(foto); cab.appendChild(nombre); cab.appendChild(cerrar);

    var tabs = el("div", "homero-tabs");
    var tSitio = el("button"), tMent = el("button"); tSitio.type = tMent.type = "button";
    tabs.appendChild(tSitio); tabs.appendChild(tMent);

    var charla = el("div", "homero-charla"); charla.setAttribute("aria-live", "polite");
    var forma = el("form", "homero-forma");
    var campo = el("input"); campo.type = "text"; campo.maxLength = 200; campo.autocomplete = "off";
    var enviar = el("button"); enviar.type = "submit";
    forma.appendChild(campo); forma.appendChild(enviar);
    var pie = el("p", "homero-pie");
    [cab, tabs, charla, forma, pie].forEach(function (n) { panel.appendChild(n); });
    document.body.appendChild(panel); document.body.appendChild(boton);

    function porId(id) { return base.respuestas.filter(function (r) { return r.id === id; })[0]; }
    function conPrecio(t) { return t.replace("{PRECIO}", precio(lang)); }
    function bajar(n) { charla.scrollTop = n ? n.offsetTop - charla.offsetTop - 8 : charla.scrollHeight; }
    function globo(texto, quien) { var g = el("div", "homero-globo homero-" + quien); g.appendChild(el("p", null, texto)); charla.appendChild(g); return g; }
    function enlace(g, texto, url) { var a = el("a", "homero-enlace", texto); a.href = url; a.target = "_blank"; a.rel = "noopener"; g.appendChild(a); }
    function preguntas(ids) {
      var c = el("div", "homero-lista");
      ids.forEach(function (id) {
        var b = el("button", null, porId(id).q[lang]); b.type = "button";
        b.addEventListener("click", function () { var m = globo(porId(id).q[lang], "yo"); responder(id); bajar(m); });
        c.appendChild(b);
      });
      charla.appendChild(c); return c;
    }
    function todas() { return preguntas(base.respuestas.filter(function (r) { return (r.grupo || "sitio") === pestana; }).map(function (r) { return r.id; })); }
    function volver() {
      var b = el("button", "homero-volver", TXT[lang].otras); b.type = "button";
      b.addEventListener("click", function () { b.remove(); bajar(todas()); });
      charla.appendChild(b);
    }
    function responder(id) {
      var r = porId(id), g = globo(conPrecio(r.a[lang]), "bot");
      r.enlaces.forEach(function (e) { enlace(g, e[lang][0], e[lang][1]); });
      volver();
    }
    function derivar(texto, via) {
      var g = globo(texto, "bot");
      if (via === "email") enlace(g, TXT[lang].mail, "mailto:"+({es:"info@RGMentores.org",pt:"info@redeglobaldementores.org",en:"info@globalmentoringnetwork.org"})[lang]); else enlace(g, TXT[lang].wa, base.whatsapp);
      volver();
    }
    function pintar() {
      var t = TXT[lang];
      panel.lang = lang === "pt" ? "pt-PT" : lang === "en" ? "en-GB" : "es";
      boton.setAttribute("aria-label", t.abrir); boton.title = t.abrir; cerrar.setAttribute("aria-label", t.cerrar);
      estadoTxt.textContent = t.sub; tSitio.textContent = t.sitio; tMent.textContent = t.mentoria;
      tSitio.setAttribute("aria-pressed", pestana === "sitio"); tMent.setAttribute("aria-pressed", pestana === "mentoria");
      campo.placeholder = t.campo; campo.setAttribute("aria-label", t.campo); enviar.textContent = t.enviar; pie.textContent = t.pie;
      charla.textContent = "";
      globo(pestana === "sitio" ? t.hola : t.prox, "bot"); todas();
      charla.scrollTop = 0;
    }
    function ver(abierto) { panel.hidden = !abierto; boton.setAttribute("aria-expanded", abierto); }

    boton.addEventListener("click", function () { ver(panel.hidden); });
    cerrar.addEventListener("click", function () { ver(false); boton.focus(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) { ver(false); boton.focus(); } });
    tSitio.addEventListener("click", function () { pestana = "sitio"; pintar(); });
    tMent.addEventListener("click", function () { pestana = "mentoria"; pintar(); });
    forma.addEventListener("submit", function (e) {
      e.preventDefault();
      var texto = campo.value.trim(); if (!texto) return;
      campo.value = "";
      var m = globo(texto, "yo"), r = buscar(base, lang, texto);
      if (r.tipo === "respuesta") responder(r.ids[0]);
      else if (r.tipo === "opciones") { globo(TXT[lang].varias, "bot"); preguntas(r.ids); }
      else if (r.tipo === "derivacion") derivar(r.derivacion.a[lang], r.derivacion.via);
      else derivar(TXT[lang].nada, "whatsapp");
      bajar(m);
    });

    pintar(); ver(!!op.abierto);
    return { idioma: function (l) { if (TXT[l]) { lang = l; pintar(); } } };
  };
})(typeof window !== "undefined" ? window : this);
