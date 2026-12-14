// Each issue is paired with a specific action in Spanish and English.
const areas = [
  {
    title: ['Ventas', 'Sales'],
    issues: [
      ['Muchos prospectos, pocos cierres', 'Many prospects, few sales',
        'Revisa las últimas 10 propuestas perdidas. Anota en qué etapa se detuvo cada una y pregunta a tres clientes qué les faltó para decidir.',
        'Review your last 10 lost proposals. Note where each one stalled and ask three prospects what they needed to make a decision.'],
      ['Seguimiento irregular', 'Inconsistent follow-up',
        'Asigna una persona y una fecha de próxima llamada a cada propuesta abierta. En una semana, cuenta cuántas siguen sin respuesta.',
        'Assign an owner and a date for the next call to each open proposal. After one week, count how many still have no response.'],
      ['Solo algunos vendedores logran cerrar', 'Sales depend on a few people',
        'Compara dos llamadas de tu mejor vendedor con dos del resto del equipo. Elijan una pregunta que todos puedan probar esta semana.',
        'Compare two calls from your top seller with two from their peers. Choose one question that everyone can try this week.']
    ]
  },
  {
    title: ['Marketing', 'Marketing'],
    issues: [
      ['Los contactos no encajan con la oferta', 'Leads are a poor fit',
        'Pide a ventas que clasifique los últimos 20 contactos según el motivo de descarte. Ajusta el anuncio para aclarar el requisito más frecuente.',
        'Ask sales to classify the last 20 leads by reason for disqualification. Clarify the most frequent requirement in your ad.'],
      ['No sé qué canal genera ventas', 'I can’t attribute sales to channels',
        'Registra el canal de origen en cada oportunidad. Al cierre del mes, compara el costo por cliente que pagó en cada canal.',
        'Record the source of every opportunity. At month-end, compare the cost per paying customer across channels.'],
      ['Dependemos de la publicidad paga', 'We depend on paid ads',
        'Invita a diez clientes satisfechos a recomendarte. Registra las conversaciones que llegan por esa vía y cuántas terminan en venta.',
        'Ask ten satisfied customers for referrals. Track the conversations they generate and how many convert to sales.']
    ]
  },
  {
    title: ['Operaciones', 'Operations'],
    issues: [
      ['Los pedidos se retrasan', 'Orders run late',
        'Sigue cinco pedidos desde el pago hasta la entrega. Mide el tiempo de espera entre etapas y asigna un responsable a la espera más larga.',
        'Follow five orders from payment to delivery. Measure wait times between stages and assign an owner to the longest delay.'],
      ['La información está dispersa', 'Information is scattered',
        'Elige una sola fuente para consultar el estado de cada pedido. Define quién la actualiza y prueba el cambio durante un turno.',
        'Choose one source for order status. Define who updates it and test this approach for one shift.'],
      ['Cada aumento de ventas causa atrasos', 'Sales spikes create backlogs',
        'Calcula cuántos pedidos entran y salen de cada etapa por día. Prueba reasignar apoyo a la primera etapa que acumula pendientes.',
        'Measure daily orders entering and leaving each stage. Try shifting support to the first stage where orders pile up.']
    ]
  },
  {
    title: ['Rentabilidad', 'Profitability'],
    issues: [
      ['Las ventas suben y la utilidad no', 'Sales rise but profit stays flat',
        'Calcula el margen de tus cinco productos más vendidos después de publicidad, comisiones, envíos y devoluciones. Compáralo con el mes anterior.',
        'Calculate margin for your five bestsellers after ads, fees, shipping and returns. Compare it with the previous month.'],
      ['Los descuentos se vuelven la norma', 'Discounts have become the norm',
        'Compara el margen por venta con y sin descuento. Define qué margen mínimo debe conservar el equipo antes de ofrecer una rebaja.',
        'Compare margin per sale with and without discounts. Define the minimum margin the team must preserve before offering a discount.'],
      ['Hay costos difíciles de explicar', 'Costs are hard to explain',
        'Ordena los gastos recurrentes por monto. Para los diez mayores, identifica quién los usa y qué resultado producen.',
        'Rank recurring expenses by amount. For the top ten, identify who uses each service and what outcome it produces.']
    ]
  },
  {
    title: ['E-commerce', 'E-commerce'],
    issues: [
      ['Se abandonan muchos carritos', 'Shoppers abandon their carts',
        'Completa una compra de prueba desde el celular. Anota cuándo aparecen los costos de envío y en qué paso se pide información repetida.',
        'Run a test purchase on mobile. Note when shipping fees appear and where customers must enter information twice.'],
      ['Los clientes no vuelven', 'Customers rarely return',
        'Compara la fecha de primera y segunda compra de tus clientes frecuentes. Prueba un recordatorio antes del intervalo típico con quienes aceptaron recibir mensajes.',
        'Compare first and second purchase dates for repeat buyers. Test a reminder just before the typical interval with customers who opted in.'],
      ['La conversión cambia sin explicación', 'Conversion fluctuates unexpectedly',
        'Separa la conversión por dispositivo y canal de tráfico. Compara semanas con promociones similares para ubicar dónde empezó la caída.',
        'Break down conversion by device and traffic source. Compare weeks with similar offers to find where the drop started.']
    ]
  },
  {
    title: ['Equipo', 'Team'],
    issues: [
      ['Todo requiere mi aprobación', 'Everything needs my approval',
        'Lista las decisiones que tomaste ayer. Delega una que se repita y acuerda con el responsable en qué casos debe consultarte.',
        'List yesterday’s decisions. Delegate one recurring decision and agree with its owner when they should check with you.'],
      ['No está claro quién responde', 'Ownership is unclear',
        'Elige una entrega que se atrasó. Acuerden un único responsable, el criterio de entrega y una fecha para el siguiente ciclo.',
        'Pick a late delivery. Agree on one owner, a definition of completion and a due date for the next cycle.'],
      ['Las reuniones terminan sin acciones', 'Meetings end without action',
        'Cierra la próxima reunión con una lista de decisiones, responsables y fechas. Empieza la siguiente revisando qué se cumplió.',
        'End your next meeting with a list of decisions, owners and dates. Start the following meeting by reviewing what got done.']
    ]
  },
  {
    title: ['Procesos', 'Processes'],
    issues: [
      ['Repetimos el mismo trabajo', 'We redo the same work',
        'Revisa las cinco últimas tareas devueltas. Convierte la causa más frecuente en un requisito que se compruebe al empezar.',
        'Review the last five tasks sent back for rework. Turn the most common reason into a requirement to check at the start.'],
      ['Las aprobaciones demoran la entrega', 'Approvals delay delivery',
        'Mide cuánto tarda cada revisión y qué errores detecta. Identifica las aprobaciones duplicadas y acuerda con los responsables cuáles se pueden unir.',
        'Measure how long each review takes and which errors it catches. Identify duplicate approvals and agree with owners on which can be combined.'],
      ['Cada persona trabaja de forma distinta', 'Everyone does things differently',
        'Documenta con el equipo una tarea frecuente en cinco pasos. Pide a otra persona que la ejecute y aclare las instrucciones ambiguas.',
        'Document a frequent task in five steps with the team. Ask another person to perform it and flag unclear instructions.']
    ]
  },
  {
    title: ['Automatización', 'Automation'],
    issues: [
      ['Copiamos datos entre herramientas', 'We copy data between tools',
        'Elige el dato que más se copia. Define dónde se origina y prueba su transferencia automática con tres registros ficticios.',
        'Pick the field copied most often. Define its source and test an automatic transfer with three dummy records.'],
      ['Enviamos recordatorios a mano', 'We send reminders manually',
        'Define qué evento inicia el aviso y cuál lo cancela. Prueba una alerta interna con casos de ejemplo antes de contactar a clientes.',
        'Define the events that trigger and cancel a reminder. Test an internal notification on sample cases before contacting customers.'],
      ['Las fallas pasan desapercibidas', 'Failures go unnoticed',
        'Registra la hora y el resultado de cada ejecución. Configura una alerta al responsable cuando falte el resultado esperado.',
        'Log the time and result of each run. Alert the owner when the expected result is missing.']
    ]
  },
  {
    title: ['IA', 'AI'],
    issues: [
      ['No sabemos por dónde empezar', 'We don’t know where to start',
        'Elige una tarea repetitiva de bajo riesgo. Prueba la IA con diez ejemplos sin datos personales y compara tiempo y errores con el trabajo manual.',
        'Pick a low-risk recurring task. Test AI on ten examples without personal data and compare time and errors with manual work.'],
      ['El asistente responde mal', 'Our assistant gives wrong answers',
        'Reúne diez preguntas reales sin datos sensibles y valida las respuestas con el equipo. Define en qué casos debe intervenir una persona.',
        'Collect ten real questions without sensitive data and verify answers with your team. Define when a human should step in.'],
      ['No podemos medir el impacto', 'We can’t measure the impact',
        'Mide el tiempo de una tarea con y sin IA, incluida la revisión humana. Compara el costo por resultado aprobado.',
        'Time the same task with and without AI, including human review. Compare cost per approved result.']
    ]
  }
];

const $ = selector => document.querySelector(selector);
const translate = (es, en) => document.documentElement.lang === 'es' ? es : en;
const nav = $('#menu');
const toggle = $('.toggle');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
}
toggle.addEventListener('click', () => {
  setMenu(!nav.classList.contains('open'));
  if (nav.classList.contains('open')) nav.querySelector('a').focus({ preventScroll: true });
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.querySelector('header').addEventListener('focusout', event => {
  if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});

const links = Array.from(nav.querySelectorAll('a'));
const sections = links.map(link => $(link.hash));
function updateNavigation() {
  const index = sections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * .36);
  links.forEach((link, i) => {
    if (index === i) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll', updateNavigation, { passive: true });
updateNavigation();

let area = areas[0];
let issue = area.issues[0];

const areaButtons = areas.map(entry => {
  const button = document.createElement('button');
  button.addEventListener('click', () => {
    if (area === entry) return;
    area = entry;
    issue = area.issues[0];
    renderDiagnosis();
  });
  $('#xrayTabs').append(button);
  return button;
});
const issueButtons = area.issues.map((_, i) => {
  const li = document.createElement('li');
  const button = document.createElement('button');
  button.addEventListener('click', () => {
    issue = area.issues[i];
    renderDiagnosis();
  });
  li.append(button);
  $('#diagList').append(li);
  return button;
});

function renderDiagnosis() {
  areaButtons.forEach((button, i) => {
    button.textContent = translate(...areas[i].title);
    button.setAttribute('aria-pressed', area === areas[i]);
  });
  $('#diagTitle').textContent = translate(...area.title);
  $('.counter').textContent = '0' + (areas.indexOf(area) + 1) + ' / 0' + areas.length;
  issueButtons.forEach((button, i) => {
    button.textContent = translate(...area.issues[i]);
    button.setAttribute('aria-pressed', issue === area.issues[i]);
  });
  $('#diagCopy').textContent = translate(issue[2], issue[3]);
  $('#discuss').href = whatsapp(translate('Hola Samuel, quisiera consultar mi caso. ', 'Hi Samuel, I’d like to discuss this issue. ') + translate(...issue) + '.');

}

$('#savePlan').addEventListener('click', () => window.print());

function whatsapp(message) {
  return 'https://wa.me/573028289997?text=' + encodeURIComponent(message);
}

const cover = $('.cover');
const pitch = $('.pitch');
const buttons = [...document.querySelectorAll('.choices button')];
const services = [...document.querySelectorAll('.services details')];
const posters = [...document.querySelectorAll('.model img')];
const slides = [
  {
    title: [['Escala tu', 'empresa'], ['Scale your', 'business']],
    copy: [$('.intro').textContent, $('.intro').dataset.en]
  },
  {
    title: [['Atrae más', 'clientes'], ['Reach new', 'customers']],
    copy: ['Conecto tus campañas, tu CRM y tu equipo comercial para que sepas qué anuncios generan ventas y quién necesita seguimiento.',
      'I connect campaigns, your CRM and your sales team so you know which ads generate sales and which prospects need a follow-up.']
  },
  {
    title: [['Automatiza', 'con IA'], ['Automate', 'with AI']],
    copy: ['Construyo agentes de IA que atienden por WhatsApp, registran pedidos y pasan cada conversación al asesor indicado.',
      'I build AI agents that answer WhatsApp messages, record orders and hand each conversation to the right person.']
  }
];

function showSlide(index) {
  cover.dataset.slide = index;
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
  const slide = slides[index];
  $('.pitch .kicker').textContent = services[index].querySelector('summary span:last-child').textContent;
  pitch.querySelectorAll('h1 span').forEach((line, i) => { line.textContent = translate(...slide.title)[i]; });
  $('.intro').textContent = translate(...slide.copy);
  $('#explore span').textContent = index === 2 ? translate('Ver soluciones','See solutions') : translate('Conocer el sistema','Explore the system');
  posters.forEach((poster, i) => { poster.hidden = i !== index; });
}

const motion = matchMedia('(prefers-reduced-motion: reduce)');
buttons.forEach((button, i) => {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') {
      $('#explore').click();
      return;
    }
    showSlide(i);
    services[i].open = true;
    cover.dispatchEvent(new CustomEvent('sculpture', { detail: i }));
    if (!motion.matches) {
      pitch.animate([{opacity: .15, transform: 'translateY(10px)'}, {opacity: 1, transform: 'none'}], {duration: 400, easing: 'ease-out'});
    }
    // On small screens return to the title when it has scrolled out of view.
    if (pitch.getBoundingClientRect().top < $('header').offsetHeight - 8) cover.scrollIntoView();
  });
});
$('#explore').addEventListener('click', () => {
  services[Number(cover.dataset.slide)].open = true;
});
function openAnchor() {
  const panel = services.find(item => '#' + item.id === location.hash);
  if (panel) panel.open = true;
}
openAnchor();
addEventListener('hashchange', openAnchor);

// Same sample advertising spend as ECOM Studio: 100 orders at COP 17,000.
const adSpend = 100 * 17000;
const rates = [...document.querySelectorAll('.rates button')];
const dots = Array.from({ length: 100 }, () => $('.dots').appendChild(document.createElement('span')));
function showUnitCost(paid) {
  const money = new Intl.NumberFormat(translate('es-CO', 'en-US'), { maximumFractionDigits: 0 });
  rates.forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.paid) === paid));
  dots.forEach((dot, i) => dot.classList.toggle('paid', i < paid));
  $('#unitCost').textContent = '$' + money.format(adSpend / paid) + ' COP';
  $('#costMath').textContent = '$' + money.format(adSpend) + ' ÷ ' + paid + translate(' ventas cobradas', ' paid orders');
}
rates.forEach(b => b.addEventListener('click', () => showUnitCost(Number(b.dataset.paid))));

const spanishTitle = document.title;
const localized = document.querySelectorAll('[data-en]');
localized.forEach(el => { el.dataset.es = el.textContent; });
const langButtons = document.querySelectorAll('[data-lang]');
function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.title = translate(spanishTitle, 'Samuel Acuña | Business scaling, marketing and AI automation');
  langButtons.forEach(button => button.setAttribute('aria-pressed', button.dataset.lang === lang));
  localized.forEach(el => { el.textContent = el.dataset[lang]; });
  toggle.setAttribute('aria-label', translate('Menú', 'Menu'));
  $('#xrayTabs').setAttribute('aria-label', translate('Áreas', 'Areas'));
  $('.choices').setAttribute('aria-label', translate('Servicios', 'Services'));
  $('#pause').setAttribute('aria-label', translate('Pausar movimiento', 'Pause motion'));
  services.forEach(item => {
    const name = item.querySelector('summary span:last-child').textContent;
    item.querySelector('.inquiry').href = whatsapp(translate('Hola Samuel, me interesa tu servicio de ', 'Hi Samuel, I’m interested in ') + name + '.');
  });
  showUnitCost(Number($('.rates [aria-pressed=true]').dataset.paid));
  showSlide(Number(cover.dataset.slide));
  renderDiagnosis();
}
langButtons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
setLanguage('es');
