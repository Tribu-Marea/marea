
const WA_NUMBER = "573156689856";
const WA_URL = (message) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

const menuToggle=document.getElementById('menuToggle');
const navlinks=document.getElementById('navlinks');
menuToggle.setAttribute('aria-expanded','false');
menuToggle.addEventListener('click',()=>{const opened=navlinks.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(opened));menuToggle.setAttribute('aria-label',opened?'Cerrar menú':'Abrir menú');});
navlinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navlinks.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Abrir menú');}));

const expData={
 gym:{eyebrow:'Movimiento y desarrollo',title:'Baby Gym',text:'Sesiones de juego y movimiento en grupos pequeños, con propuestas de exploración y materiales que invitan a los bebés a descubrir su cuerpo y su entorno. Escríbenos para conocer los grupos según la edad de tu bebé y los próximos cupos.',img:'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=85',cta:'Consultar Baby Gym'},
 workshops:{eyebrow:'Crear y descubrir',title:'Talleres',text:'Actividades temáticas para compartir, crear y descubrir en familia. La programación cambia durante el año; contáctanos para conocer los próximos talleres y reservar tu lugar.',img:'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=900&q=85',cta:'Consultar talleres'},
 moms:{eyebrow:'Encuentro y bienestar',title:'Tribu de mamás',text:'Encuentros para conversar sin juicios, compartir experiencias y recordar que no tenemos que vivir la maternidad solas. Pregúntanos por las próximas fechas.',img:'https://images.unsplash.com/photo-1492721650713-5f6c5e2f5b20?auto=format&fit=crop&w=900&q=85',cta:'Conocer la tribu'},
 events:{eyebrow:'Momentos especiales',title:'Eventos MAREA',text:'Experiencias especiales, encuentros y colaboraciones con otras marcas para crear recuerdos junto a tu bebé. Consulta la agenda vigente y los cupos disponibles.',img:'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=85',cta:'Ver próximos eventos'},
 store:{eyebrow:'Detalles con intención',title:'Tienda MAREA',text:'Una selección de detalles, kits y pequeños rituales pensados para regalar, acompañar y celebrar momentos importantes. Escríbenos para conocer los productos disponibles.',img:'https://images.unsplash.com/photo-1607453998774-d533f65dac99?auto=format&fit=crop&w=900&q=85',cta:'Consultar tienda'},
 gift:{eyebrow:'Regala una experiencia',title:'Bonos de regalo',text:'Un regalo pensado para esa mamá especial y su bebé. Puedes elegir una experiencia o consultar por un valor personalizado y preparar una dedicatoria.',img:'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=900&q=85',cta:'Crear un bono'}
};
const panel=document.getElementById('detailPanel');
document.querySelectorAll('.exp-card').forEach(card=>{
 const open=()=>{
  const d=expData[card.dataset.exp]; if(!d)return;
  document.getElementById('detailImage').src=d.img;
  document.getElementById('detailImage').alt=d.title;
  document.getElementById('detailEyebrow').textContent=d.eyebrow;
  document.getElementById('detailTitle').textContent=d.title;
  document.getElementById('detailText').textContent=d.text;
  const cta=document.getElementById('detailCta');
  cta.textContent=d.cta+' ↗';
  cta.onclick=(e)=>{if(card.dataset.exp==='gift'){e.preventDefault();window.location.href='bonos.html';}};
  panel.classList.add('active');panel.scrollIntoView({behavior:'smooth',block:'nearest'});
 };
 card.addEventListener('click',open);
 card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});
});
document.getElementById('detailClose').addEventListener('click',()=>panel.classList.remove('active'));

const dateInput=document.getElementById('bookingDate');
const timeSelect=document.getElementById('bookingTime');
const today=new Date();today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
dateInput.min=today.toISOString().slice(0,10);
dateInput.addEventListener('change',()=>{
 timeSelect.innerHTML='';
 if(!dateInput.value){timeSelect.innerHTML='<option value="">Primero elige un día</option>';return;}
 const day=new Date(dateInput.value+'T12:00:00').getDay();
 if(day===0){timeSelect.innerHTML='<option value="">No abrimos los domingos</option>';return;}
 ['10:30 a. m. – 11:30 a. m.','2:00 p. m. – 3:00 p. m.'].forEach(t=>{const o=document.createElement('option');o.value=t;o.textContent=t;timeSelect.appendChild(o);});
});
document.getElementById('bookingForm').addEventListener('submit',e=>{
 e.preventDefault();
 const exp=document.getElementById('experience').value;
 const date=dateInput.value;
 const time=timeSelect.value;
 const name=document.getElementById('parentName').value.trim();
 const age=document.getElementById('babyAge').value.trim()||'No indicado';
 const notes=document.getElementById('bookingNotes').value.trim()||'Sin comentarios';
 const phone=document.getElementById('parentPhone')?.value.trim()||'No indicado';
 const email=document.getElementById('parentEmail')?.value.trim()||'No indicado';
 const baby=document.getElementById('babyName')?.value.trim()||'No indicado';
 const birth=document.getElementById('babyBirth')?.value||'No indicado';
 const neighborhood=document.getElementById('neighborhood')?.value.trim()||'No indicado';
 const rules=document.getElementById('acceptRules')?.checked;
 const privacy=document.getElementById('acceptPrivacy')?.checked;
 const photo=document.getElementById('photoConsent')?.checked?'Sí':'No';
 if(!exp||!date||!time||!name||!rules||!privacy){alert('Completa los datos obligatorios y acepta el reglamento y la política de privacidad para continuar.');return;}
 const [y,m,d]=date.split('-'); const formatted=`${d}/${m}/${y}`;
 const msg=`Hola MAREA 🤎 Quiero solicitar una reserva.\n\nExperiencia: ${exp}\nFecha: ${formatted}\nHorario: ${time}\nAdulto responsable: ${name}\nCelular: ${phone}\nCorreo: ${email}\nBarrio: ${neighborhood}\nBebé: ${baby}\nFecha de nacimiento: ${birth}\nEdad indicada: ${age}\nReglamento aceptado: Sí\nTratamiento de datos aceptado: Sí\nAutorización de imagen: ${photo}\nNotas: ${notes}\n\n¿Me confirman si hay disponibilidad?`;
 document.getElementById('bookingResult').style.display='block';
 document.getElementById('bookingResult').textContent='Se abrirá WhatsApp con tu solicitud. La reserva queda pendiente de confirmación. La conexión automática con Airtable todavía debe configurarse en el backend seguro.';
 window.open(WA_URL(msg),'_blank','noopener');
});
document.getElementById('voucherForm').addEventListener('submit',e=>{
 e.preventDefault();
 const type=document.getElementById('voucherType').value;
 const design=document.getElementById('voucherDesign').value;
 const from=document.getElementById('giftFrom').value.trim();
 const to=document.getElementById('giftTo').value.trim();
 const dedication=document.getElementById('giftMessage').value.trim()||'Sin dedicatoria por ahora';
 const msg=`Hola MAREA 🤎 Quiero comprar un bono de regalo.\n\nTipo de bono: ${type}\nDiseño elegido: ${design}\nDe parte de: ${from}\nPara: ${to}\nDedicatoria: ${dedication}\n\nCuéntame cómo puedo realizar el pago y recibir el bono.`;
 window.open(WA_URL(msg),'_blank','noopener');
});
document.getElementById('modalClose').addEventListener('click',()=>document.getElementById('modalBackdrop').classList.remove('show'));
document.getElementById('modalGoGift').addEventListener('click',()=>document.getElementById('modalBackdrop').classList.remove('show'));


// CALENDARIO MAREA — EDITABLE POR EL EQUIPO.
// Agrega aquí únicamente eventos confirmados con formato YYYY-MM-DD.
// Ejemplo: {date:'2027-01-15', title:'Nombre del evento', time:'11:00 a. m.', description:'Descripción, edad sugerida, precio y cupos.'}
// Este arreglo se edita en el archivo; todavía no está conectado a Airtable ni a un panel administrativo.
const mareaEvents = [
];
(function initMareaCalendar(){
 const grid=document.getElementById('calendarGrid'); if(!grid) return;
 let shown=new Date(); shown.setDate(1); let selected=null;
 const monthLabel=document.getElementById('calMonthLabel');
 const eventBox=document.getElementById('calendarEvent');
 const fmt=(d)=>{const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');return `${y}-${m}-${day}`;};
 function render(){
  const y=shown.getFullYear(),m=shown.getMonth(); monthLabel.textContent=new Intl.DateTimeFormat('es-CO',{month:'long',year:'numeric'}).format(shown);
  grid.innerHTML=''; ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'].forEach(x=>{const h=document.createElement('div');h.className='calendar-weekday';h.textContent=x;grid.appendChild(h);});
  const first=new Date(y,m,1), offset=(first.getDay()+6)%7, days=new Date(y,m+1,0).getDate();
  for(let i=0;i<offset;i++){const blank=document.createElement('div');blank.className='calendar-day empty';grid.appendChild(blank);}
  for(let d=1;d<=days;d++){const date=new Date(y,m,d), key=fmt(date), ev=mareaEvents.filter(e=>e.date===key);const b=document.createElement('button');b.type='button';b.className='calendar-day'+(ev.length?' has-event':'')+(selected===key?' selected':'');b.innerHTML='<span>'+d+'</span>'+(ev.length?'<i aria-hidden="true">✦</i>':'');b.setAttribute('aria-label',d+' '+monthLabel.textContent+(ev.length?', '+ev.length+' actividades':''));b.addEventListener('click',()=>{selected=key;render();const items=mareaEvents.filter(e=>e.date===key);eventBox.innerHTML=items.length?items.map(e=>'<article><strong>'+escapeHtml(e.title)+'</strong><p>'+escapeHtml(e.time||'Horario por confirmar')+'</p><p>'+escapeHtml(e.description||'Escríbenos para conocer los detalles.')+'</p></article>').join(''):'<strong>'+d+' de '+monthLabel.textContent+'</strong><p>Por ahora no tenemos actividades publicadas para esta fecha. ¡Vuelve pronto!</p>';});grid.appendChild(b);}
 }
 document.getElementById('calPrev').addEventListener('click',()=>{shown.setMonth(shown.getMonth()-1);selected=null;render();});
 document.getElementById('calNext').addEventListener('click',()=>{shown.setMonth(shown.getMonth()+1);selected=null;render();});
 render();
})();
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
const voucherDesign=document.getElementById('voucherDesign');
if(voucherDesign){voucherDesign.addEventListener('change',()=>{document.getElementById('voucherDesignPreview').textContent=voucherDesign.value+'.';});}

function openBuChat(){document.getElementById('buChat').classList.add('open');}
function closeBuChat(){document.getElementById('buChat').classList.remove('open');}
const buAnswers=[
 {keys:['edad','mes','año','cuantos','cuántos'],answer:'En Baby Gym Montessori recibimos bebés de 6 meses a 3 años. 🤎 Si me cuentas la edad de tu peque, el equipo de MAREA puede orientarte sobre el grupo adecuado.'},
 {keys:['reserva','reserv','cupo','inscrib','agendar'],answer:'¡Qué emoción que quieras venir! Puedes completar el formulario de reserva de esta página. La solicitud se envía por WhatsApp y el equipo confirma disponibilidad; no queda reservada automáticamente.'},
 {keys:['horario','hora','abren','atienden'],answer:'Los horarios habituales que tenemos publicados son de lunes a sábado, de 10:30 a. m. a 11:30 a. m. y de 2:00 p. m. a 3:00 p. m. Confirma siempre la disponibilidad con el equipo.'},
 {keys:['actividad','taller','evento','agenda','baby gym','montessori'],answer:'En MAREA encontrarás Baby Gym Montessori, talleres y eventos para bebés, experiencias para mamá, encuentros de tribu y actividades en alianza. Revisa la agenda o escríbenos para conocer la programación vigente.'},
 {keys:['ubicación','ubicacion','dirección','direccion','donde','dónde','llegar'],answer:'Estamos en Palmira, Valle del Cauca. La dirección exacta se comparte por WhatsApp para orientarte antes de tu visita.'},
 {keys:['psicolog','terapia','pareja','crianza'],answer:'También contamos con servicios de psicología, terapia de pareja y orientación familiar. Para cuidar tu privacidad, estas consultas se atienden por un canal independiente. Puedes solicitar información directamente al equipo.'},
 {keys:['club','lectura','libro'],answer:'¡Se viene el Club de Lectura MAREA! Estamos preparando las lecturas y los primeros encuentros. Puedes dejarnos tu interés desde la sección del club.'},
 {keys:['precio','valor','cuesta','costo','pagar'],answer:'Los precios pueden variar según la experiencia y la programación. Para darte un valor actualizado, lo mejor es consultar directamente con el equipo de MAREA por WhatsApp.'}
];
function askBu(q){
 const body=document.getElementById('buChatBody');
 const user=document.createElement('div');user.className='bu-msg user';user.textContent=q;body.appendChild(user);
 const normalized=q.toLowerCase();
 const found=buAnswers.find(item=>item.keys.some(k=>normalized.includes(k)));
 const answer=found?found.answer:'¡Buena pregunta! No quiero darte información equivocada. 🤎 El equipo de MAREA puede ayudarte por WhatsApp con ese detalle.';
 const reply=document.createElement('div');reply.className='bu-msg';reply.textContent=answer;body.appendChild(reply);
 const link=document.createElement('a');link.className='btn sage small';link.href=WA_URL('Hola MAREA 🤎 BU me sugirió consultar con ustedes. Mi pregunta es: '+q);link.target='_blank';link.rel='noopener';link.textContent='Hablar con el equipo ↗';body.appendChild(link);
 body.scrollTop=body.scrollHeight;
}
document.getElementById('buChatForm').addEventListener('submit',e=>{
 e.preventDefault();const input=document.getElementById('buQuestion');const q=input.value.trim();if(!q)return;askBu(q);input.value='';
});



/* MAREA · revelado progresivo al recorrer la página */
(()=>{
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduce)return;
 document.body.classList.add('motion-ready');
 const titleSelectors='h1,h2,.section-head h2,.eyebrow,.hero-copy,.hero-note,.trust-grid>div,.bu-welcome,.image-tag,.footer-grid>div,.extra-card,.story-card,.editorial-copy,.bu-art';
 const targets=[...document.querySelectorAll(titleSelectors)].filter(el=>!el.closest('.bu-chat'));
 targets.forEach((el,i)=>{if(!el.hasAttribute('data-reveal'))el.setAttribute('data-reveal',''); if(el.matches('h1,h2')&&!el.dataset.words){
   el.dataset.words='1';
   const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
   nodes.forEach(node=>{const parts=node.textContent.split(/(\s+)/);const frag=document.createDocumentFragment();let word=0;parts.forEach(part=>{if(!part)return;if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(part));}else{const span=document.createElement('span');span.className='motion-word';span.textContent=part;span.style.setProperty('--word-delay',(word++*65)+'ms');frag.appendChild(span);}});node.parentNode.replaceChild(frag,node);});
 }});
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');entry.target.querySelectorAll('.motion-word').forEach(w=>w.classList.add('is-visible'));observer.unobserve(entry.target);}})},{threshold:.14,rootMargin:'0px 0px -36px 0px'});
 targets.forEach(el=>observer.observe(el));
 // Subrayado/entrada sutil en titulares al pasar el cursor, sin bloquear la lectura.
 document.querySelectorAll('h1,h2').forEach(el=>{el.addEventListener('mouseenter',()=>el.classList.add('title-hover'));el.addEventListener('mouseleave',()=>el.classList.remove('title-hover'));});
})();

