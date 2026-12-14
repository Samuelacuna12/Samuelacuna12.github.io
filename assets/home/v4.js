(() => {
const q = (s, r = document) => r.querySelector(s);
const qa = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep = ms => new Promise(r => setTimeout(r, RM ? 0 : ms));
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* Reveal on scroll */
const rvEls = qa('.promise .lead, .figures, .deep-head, .areas-grid li, .deep-box, .plan, .plan-cta, .flow, .months, .ia-card, .agents, .more-cases a, .proposal-box, .method li, .principles p');
rvEls.forEach((el, i) => { el.classList.add('rv'); el.style.transitionDelay = (i % 3) * 70 + 'ms'; });
const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), {rootMargin: '0px 0px -6% 0px'});
rvEls.forEach(el => rv.observe(el));

/* Count-up figures */
const cu = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cu.unobserve(e.target);
  const el = e.target, to = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
  const t0 = performance.now(), d = RM ? 1 : 1500;
  const fmt = v => v.toLocaleString(document.documentElement.lang === 'en' ? 'en-US' : 'es-CO');
  const tick = t => { const p = Math.min(1, (t - t0) / d); el.textContent = pre + fmt(Math.round(to * (1 - Math.pow(1 - p, 3)))) + suf; if (p < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}), {threshold: .5});
qa('[data-count]').forEach(el => cu.observe(el));

/* Chat player */
async function play(box, script, token) {
  box.innerHTML = '';
  for (const [who, text] of script) {
    if (token.dead) return;
    if (who === 'out') {
      const t = document.createElement('div'); t.className = 'typing'; t.innerHTML = '<i></i><i></i><i></i>';
      box.append(t); await sleep(Math.min(1500, 500 + text.length * 14)); t.remove();
    } else await sleep(who === 'sys' ? 500 : 900);
    if (token.dead) return;
    const m = document.createElement('div'); m.className = 'msg msg--' + who; m.textContent = text; box.append(m);
    while (box.scrollHeight > box.clientHeight + 2 && box.firstChild) box.firstChild.remove();
    await sleep(who === 'in' ? 500 : 700);
  }
}

const keyNav = (list, i, go) => e => {
  const d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key];
  if (d) { e.preventDefault(); const j = (i + d + list.length) % list.length; go(j); list[j].focus(); }
};

/* Flow */
const FLOW = [
  {t: 'Anuncio', d: 'La venta empieza con una promesa clara. Cada anuncio tiene una oferta, un público y un destino, y su origen queda registrado.',
   b: ['Oferta coherente entre anuncio, web y conversación', 'Variantes de gancho, argumento y llamada a la acción', 'Creativos y video producidos con IA'],
   ex: 'En Invicto trabajé estructuras de venta a landing y a WhatsApp. Un agente público responde los comentarios del anuncio y lleva al cliente al chat privado.', tools: ['Meta Ads', 'Creativos con IA', 'Video']},
  {t: 'Landing', d: 'La página de destino explica la misma oferta que vio el cliente y le deja elegir sin reconstruir su intención.',
   b: ['Selección de pack o servicio en pocos toques', 'Carga rápida en celular', 'Continuidad directa a WhatsApp o checkout'],
   ex: 'Nucasa tiene un recorrido 3D controlado por scroll; Invicto, landings de Shopify por combo; Mr. Morrón, un catálogo que arma el pedido y lo envía a WhatsApp.', tools: ['Shopify', 'React', 'Three.js', 'GSAP']},
  {t: 'Agente IA', d: 'El agente entiende de qué anuncio viene la persona, responde con el catálogo correcto y pregunta solo lo que falta.',
   b: ['Conocimiento separado por marca y línea', 'Memoria de lo que el cliente ya dijo', 'Traspaso a una persona con todo el contexto'],
   ex: 'Alicia, en Aliviana, aplica una matriz de elegibilidad de crédito y sabe cuándo está pendiente el extracto y cuándo la revisión del especialista.', tools: ['LucidBot', 'Pancake / Botcake', 'OpenAI', 'Claude']},
  {t: 'CRM', d: 'Cada conversación es una oportunidad con etapa, responsable y siguiente paso. Las etiquetas reflejan señales reales, no suposiciones.',
   b: ['Etapas con criterios de entrada', 'Seguimiento según intención y horario', 'Origen de cada venta medible'],
   ex: 'En Aliviana definí las etapas LEAD, INTERESADO, EVALUACIÓN y REQUIERE ASESOR, con condiciones específicas para avanzar.', tools: ['WhatsApp API', 'CRM', 'Etiquetas y etapas']},
  {t: 'Pedido y bodega', d: 'El pedido confirmado llega al sistema de operación sin que nadie copie datos. Se asigna a quien puede cumplirlo completo.',
   b: ['Validación de cantidades y dirección', 'Reserva de inventario al confirmar', 'Sin pedidos duplicados por mensajes repetidos'],
   ex: 'INVICTO OPS conecta Shopify con cuatro bodegas y elige la que puede surtir el pedido completo.', tools: ['Shopify', 'Supabase', 'n8n', 'Webhooks']},
  {t: 'Despacho', d: 'Cada estado del pedido es visible: preparado, despachado, entregado. Las alertas avisan antes de que el cliente reclame.',
   b: ['Descuento de inventario al despachar', 'Alertas de retrasos por etapa', 'Postventa con el contexto del pedido'],
   ex: 'En Asu Mare el recorrido distingue solicitud recibida, pago verificado, preparación y despacho.', tools: ['Sistemas a medida', 'Alertas', 'Tableros']},
  {t: 'Cobro', d: 'Un pedido no es una venta hasta que el dinero entra. Medimos la tasa de cobro y el costo de pauta por venta cobrada.',
   b: ['Pago anticipado vs. contraentrega con números', 'Seguimiento de devoluciones y rechazos', 'Conciliación con proveedores'],
   ex: 'Cuentas Carlos registra entregas, abonos y saldos con un proveedor; la guía de pagos compara margen y caja de cada modalidad.', tools: ['ECOM Studio', 'Cuentas', 'Conciliación']},
  {t: 'Utilidad', d: 'El tablero final responde la única pregunta que importa: ¿cuánto nos quedó? Por canal, por producto y por semana.',
   b: ['Margen después de pauta, envíos y devoluciones', 'Costo por cliente cobrado por canal', 'Decisiones semanales con datos'],
   ex: 'RestoOps calcula costo por porción y margen bruto por plato para tres marcas de restaurantes.', tools: ['Tableros', 'Finanzas', 'Proyecciones']}
];
const rail = q('.flow-rail');
FLOW.forEach((f, i) => {
  const li = document.createElement('li');
  li.innerHTML = `<button role="tab" aria-selected="false" tabindex="-1"><span>${String(i + 1).padStart(2, '0')}</span>${f.t}</button>`;
  rail.append(li);
});
const fBtns = qa('button', rail);
let fIdx = 0, fTimer, fUser = false;
function showFlow(i) {
  fIdx = i; const f = FLOW[i];
  fBtns.forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; b.classList.toggle('done', j < i); });
  qa('.flow-copy, .flow-ex').forEach(el => { el.style.animation = 'none'; el.offsetWidth; el.style.animation = ''; });
  q('.flow-n').textContent = `Etapa ${i + 1} de ${FLOW.length}`;
  q('.flow-t').textContent = f.t;
  q('.flow-d').textContent = f.d;
  q('.flow-b').innerHTML = f.b.map(x => `<li>${esc(x)}</li>`).join('');
  q('.flow-exd').textContent = f.ex;
  q('.flow-tools').innerHTML = f.tools.map(x => `<span>${esc(x)}</span>`).join('');
  if (innerWidth <= 960 && fUser) fBtns[i].scrollIntoView({block: 'nearest', inline: 'center', behavior: RM ? 'auto' : 'smooth'});
}
fBtns.forEach((b, i) => {
  b.addEventListener('click', () => { fUser = true; clearInterval(fTimer); showFlow(i); });
  b.addEventListener('keydown', e => { fUser = true; clearInterval(fTimer); keyNav(fBtns, i, showFlow)(e); });
});
showFlow(0);
if (!RM) new IntersectionObserver(([e]) => {
  clearInterval(fTimer);
  if (e.isIntersecting && !fUser) fTimer = setInterval(() => {
    const r = rail.scrollLeft; showFlow((fIdx + 1) % FLOW.length);
    if (innerWidth <= 960) rail.scrollTo({left: fBtns[fIdx].offsetLeft - 20, behavior: 'smooth'}); else rail.scrollLeft = r;
  }, 4500);
}, {threshold: .45}).observe(q('#flow'));

/* Agents */
const AGENTS = [
  {n: 'Invicto', who: 'Asesor Invicto', k: 'Venta de producto · Moda íntima', d: 'Un agente público responde los comentarios del anuncio y uno privado toma el pedido: línea, combo, tallas, diseños y datos de entrega, sin mezclar catálogos.', s: ['Detectar producto', 'Elegir combo y tallas', 'Validar datos', 'Preparar pedido'], p: 'WhatsApp · Comentarios en Meta',
   c: [['in', 'Quiero el combo de 6 pero 2 de mujer'], ['out', '¡Claro! Combo de 6: 4 bóxer largos de hombre + 2 de mujer. ¿Qué tallas necesitas para cada uno?'], ['in', 'Hombre L, mujer S'], ['out', 'Anotado. ¿Prefieres diseños surtidos o eliges colores?'], ['in', 'Surtidos'], ['out', 'Perfecto. Solo me falta ciudad, dirección y barrio para dejar tu pedido listo 📦']]},
  {n: 'Aliviana', who: 'Alicia · Aliviana', k: 'Servicios financieros · Crédito hipotecario', d: 'Alicia convierte consultas de crédito hipotecario y leasing en casos ordenados con una matriz de elegibilidad, y los pasa al especialista sin prometer ahorros que aún no se calculan.', s: ['Entender el crédito', 'Calificar el caso', 'Recibir extracto', 'Pasar a asesor'], p: 'WhatsApp · Etapas en CRM',
   c: [['in', 'Tengo un crédito con el banco y la cuota está muy alta'], ['out', 'Te entiendo. Para orientarte: ¿cuántas cuotas llevas pagadas y estás al día?'], ['in', 'Llevo 48 y voy al día'], ['out', 'Gracias. Con eso podemos revisarlo. ¿Me compartes el extracto más reciente? Un especialista lo analiza y te explica las alternativas.'], ['in', '📄 extracto_octubre.pdf'], ['out', 'Recibido ✅ Tu caso pasa a evaluación. Un asesor te escribe con el análisis.']]},
  {n: 'Asu Mare', who: 'Asu Mare', k: 'Gastronomía · Pedidos a domicilio', d: 'Presenta el menú pertinente, personaliza bowls y acompañamientos, conserva cada cambio en el mismo pedido y separa el subtotal del domicilio que valida el equipo.', s: ['Presentar menú', 'Personalizar pedido', 'Recoger dirección', 'Entregar solicitud'], p: 'Botcake',
   c: [['in', 'Quiero un bowl mediano de pollo'], ['out', '¡Buena elección! 🥗 ¿Con qué base: arroz, quinoa o mix de verdes?'], ['in', 'Quinoa. Ah no, mejor hazlo grande'], ['out', 'Listo, actualicé tu pedido: Bowl grande de pollo con quinoa. ¿Le agregas bebida?'], ['in', 'Una limonada'], ['out', 'Hecho. ¿A qué dirección y barrio lo enviamos? El asesor confirma domicilio y pago.']]},
  {n: 'Nucasa', who: 'Nucasa Remodelaciones', k: 'Remodelación · Visita técnica', d: 'Califica ubicación, tipo de espacio, fotos y presupuesto antes de la visita, y entrega al diseñador un contexto útil. No compromete precios que dependen de medidas.', s: ['Ubicar proyecto', 'Conocer espacio', 'Revisar necesidad', 'Coordinar con equipo'], p: 'WhatsApp · Campañas a mensajes',
   c: [['in', 'Quiero remodelar la cocina'], ['out', '¡Qué bien! ¿En qué ciudad y barrio está el proyecto?'], ['in', 'Floridablanca, Cañaveral'], ['out', 'Perfecto, tenemos cobertura. ¿Me envías 2 o 3 fotos del espacio actual?'], ['in', '📷📷📷'], ['out', 'Gracias. Con esto el diseñador prepara la visita técnica. ¿Qué rango de inversión tienes en mente?']]},
  {n: 'Nicho', who: 'David · Nicho', k: 'Venta consultiva de IA', d: 'David diagnostica país, operación, canales y herramientas antes de proponer: distingue quien necesita WhatsApp API, quien busca un bot y quien requiere un sistema completo.', s: ['Conocer negocio', 'Detectar proceso', 'Calificar oportunidad', 'Agendar conversación'], p: 'WhatsApp',
   c: [['in', 'Hola, quiero un bot para mi tienda'], ['out', '¡Hola! Para recomendarte bien: ¿qué vendes y por dónde te llegan hoy los clientes?'], ['in', 'Ropa, casi todo por WhatsApp desde anuncios'], ['out', '¿Cuántas conversaciones reciben al día y cuántas personas responden?'], ['in', 'Unas 200 y somos 2'], ['out', 'Ahí un agente libera mucho tiempo. Te propongo una reunión corta para ver tu operación. ¿Te sirve mañana?']]},
  {n: 'Vexor', who: 'Vexor', k: 'Retail · Catálogo', d: 'Selección de producto, cantidades, tallas y combinaciones de color dentro de la conversación, con el mismo lenguaje de marca de los creativos.', s: ['Identificar interés', 'Orientar catálogo', 'Resolver objeciones', 'Preparar compra'], p: 'WhatsApp',
   c: [['in', '¿Qué colores tienen en brief?'], ['out', 'Tenemos negro, gris, azul y vino. ¿Buscas uno solo o un pack combinado?'], ['in', 'Pack de 3, ¿la tela es buena?'], ['out', 'Es algodón con elastano, no se estira con el lavado. ¿Qué talla usas normalmente?'], ['in', 'M'], ['out', 'Listo: pack x3 talla M. ¿Eliges colores o te los combinamos?']]},
  {n: 'Crown', who: 'Javier · Boxer Crown', k: 'Venta de producto · Paquetes', d: 'Javier organiza paquetes, cantidades, colores, tallas, envío y pago con la voz de la marca, y conduce a una solicitud clara para el equipo.', s: ['Entender la intención', 'Presentar opciones', 'Resolver dudas', 'Preparar compra'], p: 'Demo guiada',
   c: [['in', '¿Qué paquetes manejan?'], ['out', 'Tenemos paquetes de 3, 6 y 12 unidades. Entre más llevas, menor el precio por unidad. ¿Para ti o para revender?'], ['in', 'Para mí'], ['out', 'Entonces el de 6 suele ser el favorito. ¿Qué talla y colores prefieres?']]},
  {n: 'Urban Moda', who: 'Daniel · Urban Moda', k: 'Venta de producto · Bermudas', d: 'Daniel apoya la elección con imágenes agrupadas por referencia y color, y conecta la elección visual con cantidades y datos de entrega para evitar pedidos ambiguos.', s: ['Elegir producto', 'Definir talla', 'Revisar oferta', 'Preparar pedido'], p: 'Demo guiada',
   c: [['in', 'Me gustan las bermudas cargo'], ['out', '¡Son las más pedidas! Te comparto las referencias por color 👇'], ['sys', 'Imágenes: Cargo arena · oliva · negro'], ['in', 'La oliva en 32'], ['out', 'Bermuda cargo oliva, talla 32. ¿Agregas otra con la promo de 2?']]}
];
const aList = q('.agents-list'), aChat = q('.phone-chat');
let aTok = {dead: true}, seen = false, cur = 0;
AGENTS.forEach((a, i) => {
  const b = document.createElement('button');
  b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', 'false'); b.tabIndex = -1; b.textContent = a.n;
  b.addEventListener('click', () => showAgent(i));
  aList.append(b);
});
const aBtns = qa('button', aList);
aBtns.forEach((b, i) => b.addEventListener('keydown', keyNav(aBtns, i, showAgent)));
function showAgent(i) {
  const a = AGENTS[i]; cur = i;
  aBtns.forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
  q('.phone-name').textContent = a.who;
  q('.agents-kind').textContent = a.k; q('.agents-name').textContent = a.n; q('.agents-desc').textContent = a.d;
  q('.agents-steps').innerHTML = a.s.map(x => `<li>${esc(x)}</li>`).join('');
  q('.agents-plat').textContent = (document.documentElement.lang === 'en' ? 'Platform: ' : 'Plataforma: ') + a.p + (document.documentElement.lang === 'en' ? ' · Illustrative conversation' : ' · Conversación ilustrativa');
  aTok.dead = true; aTok = {dead: false};
  if (seen) play(aChat, a.c, aTok); else aChat.innerHTML = '';
}
showAgent(0);
new IntersectionObserver(([e]) => { if (e.isIntersecting && !seen) { seen = true; showAgent(cur); } }, {threshold: .3}).observe(q('#agentes'));
})();
