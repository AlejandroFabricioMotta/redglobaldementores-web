/* Vista Calendario de la Agenda (ES, PT y EN). Usa EVENTOS, S, LANG y h() de cada página. */
(function(){
const T={
 es:{sym:'Forma de ver la agenda',central:'Evento central',hecho:'Realizado',pronto:'Próximamente',confirmar:'Agenda por confirmar',a:' a ',
  esp:'Encuentros especiales',em:'Expert Mentor',tm:'Teacher Mentor',pt:'Mentoria em Português',
  simp:'Simposio Internacional de la Mentoría 2027',simpF:'29 sep al 2 oct',cong:'V Congreso Internacional de la Mentoría · Barcelona',congF:'26 al 28 de octubre'},
 pt:{central:'Evento central',hecho:'Realizado',pronto:'Em breve',confirmar:'Agenda por confirmar',a:' a ',
  esp:'Encontros especiais',em:'Expert Mentor',tm:'Teacher Mentor',pt:'Mentoria em Português',
  simp:'Simpósio Internacional de Mentoria 2027',simpF:'29 set a 2 out',cong:'V Congresso Internacional da Mentoria · Barcelona',congF:'26 a 28 de outubro'},
 en:{central:'Main event',hecho:'Held',pronto:'Coming soon',confirmar:'Programme to be confirmed',a:' to ',
  esp:'Special meetings',em:'Expert Mentor',tm:'Teacher Mentor',pt:'Mentoring in Portuguese',
  simp:'International Mentoring Symposium 2027',simpF:'29 Sep to 2 Oct',cong:'5th International Mentoring Congress · Barcelona',congF:'26 to 28 October'}
}[LANG];
const CENTRALES=[
 {inicio:'2027-09-29T12:00:00-03:00',dia:'29',titulo:T.simp,fecha:T.simpF,url:'../simposio2027/'},
 {inicio:'2027-10-26T12:00:00-03:00',dia:'26',titulo:T.cong,fecha:T.congF,url:'../congreso2027/'}];
const TIPOS=[[T.em,'#EBD58E',/EXPERT MENTOR/],[T.tm,'#D79BE0',/TEACHER MENTOR/],[T.pt,'#7FD1AE',/Português/],[T.esp,'#FF9E6D',/./]];
const corto=t=>t
 .replace(/^(Espacios para hacer consultas|Espaços para esclarecer dúvidas|Open Q&A sessions) - (EXPERT|TEACHER) MENTOR$/,(m,a,x)=>({es:'Consultas',pt:'Dúvidas',en:'Q&A'})[LANG]+' '+(x==='EXPERT'?'Expert':'Teacher')+' Mentor')
 .replace('Reunión de Fin de Año de la Red Global de Mentores – Cierre 2026','Reunión de Fin de Año · Cierre 2026')
 .replace('Reunião de Fim de Ano da Rede Global de Mentores – Encerramento 2026','Reunião de Fim de Ano · Encerramento 2026')
 .replace('Global Mentoring Network Year-End Meeting – 2026 Close','Year-End Meeting · 2026 Close');
const $=id=>document.getElementById(id);
/* Banderas en forma de botón y hora de Portugal */
const SVG={
 PT:'<circle r="30" cx="12" cy="12" fill="#D8231F"/><rect width="10" height="24" fill="#046A38"/><circle cx="10" cy="12" r="4.6" fill="#FFD100"/><path d="M7.8 9.6h4.4v2.9a2.2 2.2 0 0 1-4.4 0z" fill="#D8231F" stroke="#fff" stroke-width=".9"/>',
 ES:'<rect width="24" height="24" fill="#AA151B"/><rect y="6" width="24" height="12" fill="#F1BF00"/>'};
const PAIS={PT:'Portugal',ES:LANG==='es'?'España':LANG==='pt'?'Espanha':'Spain'};
const paises=t=>/Português/.test(t)?['PT']:/EXPERT MENTOR/.test(t)?['PT','ES']:/TEACHER MENTOR/.test(t)?['ES']:/liderazgo femenino|liderança feminina|women's leadership/.test(t)?['PT','ES']:[];
function banderas(t){
  const l=paises(t); if(!l.length)return null;
  const s=h('span',{class:'banderas'});
  s.innerHTML=l.map(c=>'<svg class="bandera" viewBox="0 0 24 24" role="img" aria-label="'+PAIS[c]+'"><title>'+PAIS[c]+'</title>'+SVG[c]+'</svg>').join('');
  return s;
}
const enPortugal=t=>/Português/.test(t);
const horaPT=d=>new Intl.DateTimeFormat(S.loc,{timeZone:'Europe/Lisbon',hour:'2-digit',minute:'2-digit',hour12:false}).format(d)+' '+S.tz.replace('Argentina','Portugal');
const base=tarjeta;
tarjeta=ev=>{
  const el=base(ev),d=new Date(ev.inicio),b=banderas(ev.titulo);
  if(b)el.querySelector('h3').append(b);
  if(enPortugal(ev.titulo))el.querySelectorAll('.ag-cuando,.ag-conf p,.ag-tile .h').forEach(n=>{n.textContent=n.textContent.replace(fH.format(d)+' '+S.tz,horaPT(d))});
  return el;
};
function vista(cal){
  $('calendario').hidden=!cal;$('vistaLista').hidden=cal;
  $('v-cal').setAttribute('aria-pressed',cal);$('v-lista').setAttribute('aria-pressed',!cal);
}
function verEvento(id){vista(false);const el=$('ev-'+id);if(el){el.scrollIntoView({block:'start'});el.setAttribute('tabindex','-1');el.focus({preventScroll:true})}}
/* Mes según la hora de Argentina (UTC-3) */
const mes=t=>{const d=new Date(new Date(t).getTime()-3*3600e3);return d.getUTCFullYear()*12+d.getUTCMonth()};
const nombre=k=>cap(fM.format(new Date(Date.UTC(Math.floor(k/12),k%12,15))));
function carta(e,ahora){
  const d=new Date(e.inicio);
  if(e.url)return h('a',{class:'cal-card central',href:e.url},h('span',{class:'cal-dia'},e.dia),h('span',{class:'cal-sem'},T.central),h('span',{class:'cal-tit'},e.titulo),h('span',{class:'cal-hora'},e.fecha));
  const pas=d.getTime()+2*3600e3<=ahora,color=TIPOS.find(t=>t[2].test(e.titulo))[1];
  const k=[h('span',{class:'cal-dia'},fD.format(d)),h('span',{class:'cal-sem'},fWd.format(d)),h('span',{class:'cal-tit'},corto(e.titulo)),h('span',{class:'cal-hora'},pas?T.hecho:enPortugal(e.titulo)?horaPT(d):fH.format(d)+' '+S.tz),banderas(e.titulo)];
  return pas?h('div',{class:'cal-card pasado',style:'--c:'+color},...k):h('button',{type:'button',class:'cal-card',style:'--c:'+color,onclick:()=>verEvento(e.id)},...k);
}
function calendario(){
  const ahora=Date.now(),desde=mes(ahora);
  const todos=[...EVENTOS,...CENTRALES].filter(e=>mes(e.inicio)>=desde).sort((a,b)=>new Date(a.inicio)-new Date(b.inicio));
  const bloque=(titulo,...cartas)=>h('section',{class:'cal-mes'},h('h2',{},titulo),h('div',{class:'cal-fila'},...cartas));
  const bloques=[];let prev=null;
  for(const e of todos){
    const k=mes(e.inicio);
    if(k!==prev){
      if(prev!==null&&k-prev>1){const a=prev+1,z=k-1;bloques.push(bloque((a===z?nombre(a):nombre(a)+T.a+(LANG==='en'?nombre(z):nombre(z).toLowerCase()))+' '+Math.floor(z/12),
        h('div',{class:'cal-card vacio'},h('span',{class:'cal-dia'},T.pronto),h('span',{class:'cal-tit'},T.confirmar))))}
      bloques.push(bloque(nombre(k)+' '+Math.floor(k/12)));prev=k;
    }
    bloques[bloques.length-1].lastChild.append(carta(e,ahora));
  }
  const ref=h('ul',{class:'cal-ref'},...TIPOS.map(t=>h('li',{style:'--c:'+t[1]},h('i'),t[0])),h('li',{class:'central'},h('i'),T.central));
  $('calendario').replaceChildren(ref,...bloques);
}
$('v-cal').addEventListener('click',()=>vista(true));
$('v-lista').addEventListener('click',()=>vista(false));
calendario();
render();
})();
