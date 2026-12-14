(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const WA = 'https://wa.me/573028289997?text=';
const cop = n => '$' + Math.round(n).toLocaleString('es-CO');
const sleep = ms => new Promise(r => setTimeout(r, RM ? 0 : ms));
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- NAV ---------- */
const nav = $('#nav'), bar = $('.progress i'), fab = $('.fab');
const onScroll = () => {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  nav.classList.toggle('is-solid', y > 20);
  bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  fab.classList.toggle('is-on', y > innerHeight * .9 && y < h - 400);
};
addEventListener('scroll', onScroll, {passive: true}); onScroll();

const burger = $('.nav__burger'), menu = $('#menu');
const setMenu = open => { burger.setAttribute('aria-expanded', open); menu.hidden = !open; nav.classList.toggle('is-solid', open || scrollY > 20); };
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
$$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

const links = $$('.nav__links a');
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + e.target.id));
}), {rootMargin: '-45% 0px -50% 0px'});
$$('main > section[id]').forEach(t => spy.observe(t));

/* ---------- HERO TITLE ---------- */
$$('.hero__title .ln').forEach(l => { l.innerHTML = `<span>${l.innerHTML}</span>`; });

/* ---------- REVEAL ---------- */
const rvTargets = $$('.sec__head, .svc, .extras, .flow, .case, .agents, .arch, .calc-wrap > *, .props > *, .method li, .principles > div, .diag, .about > *, .course, .faq details, .num');
rvTargets.forEach((el, i) => { el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 60 + 'ms'; });
const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'});
rvTargets.forEach(el => rv.observe(el));

/* ---------- COUNT UP ---------- */
const cu = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cu.unobserve(e.target);
  const el = e.target, to = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
  const t0 = performance.now(), d = RM ? 1 : 1400;
  const tick = t => { const p = Math.min(1, (t - t0) / d), v = Math.round(to * (1 - Math.pow(1 - p, 3)));
    el.textContent = pre + v.toLocaleString('es-CO') + suf; if (p < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}), {threshold: .6});
$$('[data-count]').forEach(el => cu.observe(el));

/* ---------- CHAT HELPERS ---------- */
async function play(box, script, {loop = false, onStep, token} = {}) {
  do {
    box.innerHTML = '';
    for (const [who, text, step] of script) {
      if (token && token.dead) return;
      if (who === 'out') {
        const t = document.createElement('div'); t.className = 'typing'; t.innerHTML = '<i></i><i></i><i></i>';
        box.append(t); await sleep(Math.min(1500, 500 + text.length * 14)); t.remove();
      } else await sleep(who === 'sys' ? 500 : 900);
      if (token && token.dead) return;
      const m = document.createElement('div'); m.className = 'msg msg--' + who; m.textContent = text; box.append(m);
      while (box.scrollHeight > box.clientHeight + 2 && box.firstChild) box.firstChild.remove();
      if (step != null && onStep) onStep(step);
      await sleep(who === 'in' ? 500 : 700);
    }
    if (loop) await sleep(3200);
  } while (loop && !(token && token.dead));
}

/* ---------- HERO CONSOLE ---------- */
const heroScript = [
  ['sys', 'Llega desde: anuncio “Combo x3 bóxer”', 0],
  ['in', 'Hola! Vi el combo de 3 bóxer, ¿cuánto vale?'],
  ['out', '¡Hola! 🙌 El combo de 3 tiene envío gratis y pago contraentrega. ¿Para hombre, mujer o niño?'],
  ['in', 'Hombre, talla M. Uno negro y dos azules'],
  ['out', 'Perfecto: 3 bóxer largos talla M (1 negro, 2 azules). ¿A qué ciudad y dirección te lo enviamos?'],
  ['in', 'Bucaramanga, Cra 27 #45-12, barrio Sotomayor'],
  ['out', 'Listo ✅ Te dejo el resumen para confirmar con un asesor.', 1],
  ['sys', 'Pedido creado en CRM · Bodega 2 surte completo', 2],
  ['sys', 'Guía generada · inventario descontado', 3],
  ['sys', 'Pago contraentrega recibido · venta cobrada', 4]
];
const pipe = $$('#heroPipe li'), kS = $('#kSales'), kP = $('#kProfit');
let sales = 37, profit = 1563000;
kS.textContent = sales; kP.textContent = cop(profit);
const heroStep = s => {
  pipe.forEach(li => li.classList.toggle('on', +li.dataset.k <= s));
  if (s === 4) { sales++; profit += 41200; kS.textContent = sales; kP.textContent = cop(profit); }
};
const heroBox = $('#heroChat');
const heroTok = {dead: false};
(async () => { while (!heroTok.dead) { pipe.forEach(li => li.classList.remove('on')); await play(heroBox, heroScript, {onStep: heroStep, token: heroTok}); await sleep(3000); } })();

/* ---------- SERVICES ROUTER ---------- */
const tabs = $$('.router__tab');
const selectTab = (t, focus) => {
  tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
  if (focus) t.focus();
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectTab(t));
  t.addEventListener('keydown', e => {
    const d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key];
    if (d) { e.preventDefault(); selectTab(tabs[(i + d + tabs.length) % tabs.length], true); }
  });
});

/* ---------- FLOW ---------- */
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
const rail = $('.flow__rail');
FLOW.forEach((f, i) => {
  const li = document.createElement('li');
  li.innerHTML = `<button role="tab" aria-selected="false" tabindex="-1"><span>${String(i + 1).padStart(2, '0')}</span>${f.t}</button>`;
  rail.append(li);
});
const fBtns = $$('button', rail);
let fIdx = 0, fTimer, fUser = false;
const showFlow = (i, focus) => {
  fIdx = i; const f = FLOW[i];
  fBtns.forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; b.classList.toggle('done', j < i); });
  if (focus) fBtns[i].focus();
  const copy = $('.flow__copy'), ex = $('.flow__ex');
  [copy, ex].forEach(el => { el.style.animation = 'none'; el.offsetWidth; el.style.animation = ''; });
  $('.flow__n').textContent = `Etapa ${i + 1} de ${FLOW.length}`;
  $('.flow__t').textContent = f.t;
  $('.flow__d').textContent = f.d;
  $('.flow__b').innerHTML = f.b.map(x => `<li>${esc(x)}</li>`).join('');
  $('.flow__exd').textContent = f.ex;
  $('.flow__tools').innerHTML = f.tools.map(x => `<span>${esc(x)}</span>`).join('');
  if (innerWidth <= 1100) fBtns[i].scrollIntoView({block: 'nearest', inline: 'center', behavior: RM ? 'auto' : 'smooth'});
};
fBtns.forEach((b, i) => {
  b.addEventListener('click', () => { fUser = true; clearInterval(fTimer); showFlow(i); });
  b.addEventListener('keydown', e => {
    const d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key];
    if (d) { e.preventDefault(); fUser = true; clearInterval(fTimer); showFlow((i + d + FLOW.length) % FLOW.length, true); }
  });
});
showFlow(0);
if (!RM) new IntersectionObserver(([e]) => {
  clearInterval(fTimer);
  if (e.isIntersecting && !fUser) fTimer = setInterval(() => showFlow((fIdx + 1) % FLOW.length), 4200);
}, {threshold: .4}).observe($('#flow'));

/* ---------- CASES FILTER ---------- */
const chips = $$('.chip');
chips.forEach(c => c.addEventListener('click', () => {
  chips.forEach(x => { x.classList.toggle('is-on', x === c); x.setAttribute('aria-pressed', x === c); });
  const f = c.dataset.f;
  $$('.case').forEach(k => k.classList.toggle('is-hidden', f !== 'all' && k.dataset.c !== f));
}));

/* ---------- AGENTS ---------- */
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
const aList = $('.agents__list'), aChat = $('.phone__chat');
let aTok = {dead: true};
AGENTS.forEach((a, i) => {
  const b = document.createElement('button');
  b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', 'false'); b.tabIndex = -1;
  b.innerHTML = `${a.n}<small>${a.p.split(' · ')[0]}</small>`;
  b.addEventListener('click', () => showAgent(i));
  b.addEventListener('keydown', e => {
    const d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key];
    if (d) { e.preventDefault(); const j = (i + d + AGENTS.length) % AGENTS.length; showAgent(j); aList.children[j].focus(); }
  });
  aList.append(b);
});
function showAgent(i) {
  const a = AGENTS[i];
  [...aList.children].forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
  $('.phone__name').textContent = a.who; $('.phone__sub').textContent = 'en línea · agente IA';
  $('.agents__kind').textContent = a.k; $('.agents__name').textContent = a.n; $('.agents__desc').textContent = a.d;
  $('.steps').innerHTML = a.s.map(x => `<li>${esc(x)}</li>`).join('');
  $('.agents__plat').textContent = 'Plataforma: ' + a.p + ' · Conversación ilustrativa';
  aTok.dead = true; aTok = {dead: false};
  if (agentsVisible) play(aChat, a.c, {token: aTok}); else aChat.innerHTML = '';
  curAgent = i;
}
let agentsVisible = false, curAgent = 0;
showAgent(0);
new IntersectionObserver(([e]) => {
  if (e.isIntersecting && !agentsVisible) { agentsVisible = true; showAgent(curAgent); }
}, {threshold: .35}).observe($('#agents'));

/* ---------- CALCULATOR ---------- */
const ids = ['cAds', 'cOrders', 'cTicket', 'cCost', 'cPct'];
const calc = () => {
  const [ads, orders, ticket, cost, pct] = ids.map(id => Math.max(0, +$('#' + id).value || 0));
  const paid = Math.max(1, Math.round(orders * pct / 100));
  $('#cPctOut').textContent = pct + '%';
  $('#oOrder').textContent = cop(ads / Math.max(1, orders));
  $('#oPaid').textContent = cop(ads / paid);
  const profit = paid * (ticket - cost) - ads;
  const o = $('#oProfit'); o.textContent = cop(profit); o.style.color = profit < 0 ? '#ff7a7a' : '';
  $('#oNote').textContent = `${cop(ads)} ÷ ${paid} ventas cobradas de ${orders} pedidos. Ejemplo simplificado: no incluye devoluciones con flete ni comisiones.`;
};
ids.forEach(id => $('#' + id).addEventListener('input', calc)); calc();

/* ---------- DIAGNOSTIC ---------- */
const AREAS = [{"t":"Ventas","i":[["Muchos prospectos, pocos cierres","Revisa las últimas 10 propuestas perdidas. Anota en qué etapa se detuvo cada una y pregunta a tres clientes qué les faltó para decidir."],["Seguimiento irregular","Asigna una persona y una fecha de próxima llamada a cada propuesta abierta. En una semana, cuenta cuántas siguen sin respuesta."],["Solo algunos vendedores logran cerrar","Compara dos llamadas de tu mejor vendedor con dos del resto del equipo. Elijan una pregunta que todos puedan probar esta semana."]]},{"t":"Marketing","i":[["Los contactos no encajan con la oferta","Pide a ventas que clasifique los últimos 20 contactos según el motivo de descarte. Ajusta el anuncio para aclarar el requisito más frecuente."],["No sé qué canal genera ventas","Registra el canal de origen en cada oportunidad. Al cierre del mes, compara el costo por cliente que pagó en cada canal."],["Dependemos de la publicidad paga","Invita a diez clientes satisfechos a recomendarte. Registra las conversaciones que llegan por esa vía y cuántas terminan en venta."]]},{"t":"Operaciones","i":[["Los pedidos se retrasan","Sigue cinco pedidos desde el pago hasta la entrega. Mide el tiempo de espera entre etapas y asigna un responsable a la espera más larga."],["La información está dispersa","Elige una sola fuente para consultar el estado de cada pedido. Define quién la actualiza y prueba el cambio durante un turno."],["Cada aumento de ventas causa atrasos","Calcula cuántos pedidos entran y salen de cada etapa por día. Prueba reasignar apoyo a la primera etapa que acumula pendientes."]]},{"t":"Rentabilidad","i":[["Las ventas suben y la utilidad no","Calcula el margen de tus cinco productos más vendidos después de publicidad, comisiones, envíos y devoluciones. Compáralo con el mes anterior."],["Los descuentos se vuelven la norma","Compara el margen por venta con y sin descuento. Define qué margen mínimo debe conservar el equipo antes de ofrecer una rebaja."],["Hay costos difíciles de explicar","Ordena los gastos recurrentes por monto. Para los diez mayores, identifica quién los usa y qué resultado producen."]]},{"t":"E-commerce","i":[["Se abandonan muchos carritos","Completa una compra de prueba desde el celular. Anota cuándo aparecen los costos de envío y en qué paso se pide información repetida."],["Los clientes no vuelven","Compara la fecha de primera y segunda compra de tus clientes frecuentes. Prueba un recordatorio antes del intervalo típico con quienes aceptaron recibir mensajes."],["La conversión cambia sin explicación","Separa la conversión por dispositivo y canal de tráfico. Compara semanas con promociones similares para ubicar dónde empezó la caída."]]},{"t":"Equipo","i":[["Todo requiere mi aprobación","Lista las decisiones que tomaste ayer. Delega una que se repita y acuerda con el responsable en qué casos debe consultarte."],["No está claro quién responde","Elige una entrega que se atrasó. Acuerden un único responsable, el criterio de entrega y una fecha para el siguiente ciclo."],["Las reuniones terminan sin acciones","Cierra la próxima reunión con una lista de decisiones, responsables y fechas. Empieza la siguiente revisando qué se cumplió."]]},{"t":"Procesos","i":[["Repetimos el mismo trabajo","Revisa las cinco últimas tareas devueltas. Convierte la causa más frecuente en un requisito que se compruebe al empezar."],["Las aprobaciones demoran la entrega","Mide cuánto tarda cada revisión y qué errores detecta. Identifica las aprobaciones duplicadas y acuerda con los responsables cuáles se pueden unir."],["Cada persona trabaja de forma distinta","Documenta con el equipo una tarea frecuente en cinco pasos. Pide a otra persona que la ejecute y aclare las instrucciones ambiguas."]]},{"t":"Automatización","i":[["Copiamos datos entre herramientas","Elige el dato que más se copia. Define dónde se origina y prueba su transferencia automática con tres registros ficticios."],["Enviamos recordatorios a mano","Define qué evento inicia el aviso y cuál lo cancela. Prueba una alerta interna con casos de ejemplo antes de contactar a clientes."],["Las fallas pasan desapercibidas","Registra la hora y el resultado de cada ejecución. Configura una alerta al responsable cuando falte el resultado esperado."]]},{"t":"IA","i":[["No sabemos por dónde empezar","Elige una tarea repetitiva de bajo riesgo. Prueba la IA con diez ejemplos sin datos personales y compara tiempo y errores con el trabajo manual."],["El asistente responde mal","Reúne diez preguntas reales sin datos sensibles y valida las respuestas con el equipo. Define en qué casos debe intervenir una persona."],["No podemos medir el impacto","Mide el tiempo de una tarea con y sin IA, incluida la revisión humana. Compara el costo por resultado aprobado."]]}];
const dA = $('.diag__areas'), dI = $('.diag__issues'), tip = $('.diag__tip'), dWa = $('.diag__wa');
let ai = 0;
const renderIssues = () => {
  dI.innerHTML = '';
  AREAS[ai].i.forEach(([label], j) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => pickIssue(j)); dI.append(b);
  });
  pickIssue(0);
};
const pickIssue = j => {
  [...dI.children].forEach((b, k) => b.setAttribute('aria-pressed', k === j));
  const [label, text] = AREAS[ai].i[j];
  tip.style.animation = 'none'; tip.offsetWidth; tip.style.animation = '';
  tip.textContent = text;
  dWa.href = WA + encodeURIComponent(`Hola Samuel, hice el diagnóstico de tu web. Área: ${AREAS[ai].t}. Situación: ${label}. ¿Lo revisamos?`);
};
AREAS.forEach((a, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.textContent = a.t; b.setAttribute('aria-pressed', i === 0);
  b.addEventListener('click', () => { ai = i; [...dA.children].forEach((x, k) => x.setAttribute('aria-pressed', k === i)); renderIssues(); });
  dA.append(b);
});
renderIssues();

})();
