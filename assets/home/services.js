const lab = $('.simulation');
const control = action => lab.querySelector('[data-action="' + action + '"]');
const meters = [...lab.querySelectorAll('.meter')];

function selectAction(action) {
  lab.querySelectorAll('.switches button').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.action === action);
  });
}

function result(title, explanation) {
  $('.result strong').textContent = title;
  $('.result p').textContent = explanation;
}

function updateMeter(index, value, fraction) {
  meters[index].querySelector('strong').textContent = value;
  meters[index].querySelector('i').style.width = fraction * 100 + '%';
}

// One shift, no starting backlog. The slowest stage determines total output.
function capacityDemo() {
  let orders = 120;
  let expanded = false;
  return action => {
    if (action === 'expand') expanded = !expanded;
    else if (action) orders = Number(action);
    selectAction(String(orders));
    control('expand').setAttribute('aria-pressed', expanded);
    const capacity = [150, expanded ? 140 : 100, 130];
    const limit = Math.min(...capacity);
    const shipped = Math.min(orders, limit);
    const pending = orders - shipped;
    capacity.forEach((count, i) => {
      updateMeter(i, count, count / 160);
      meters[i].classList.toggle('limit', pending > 0 && count === limit);
    });
    const step = expanded ? translate('despacho', 'shipping') : translate('preparación', 'packing');
    result(
      translate(shipped + ' de ' + orders + ' pedidos despachados', shipped + ' of ' + orders + ' orders shipped'),
      pending
        ? translate('Quedan ' + pending + ' pendientes. El límite está en ' + step + ', con capacidad para ' + limit + ' pedidos por día.',
          pending + ' left to process. The limit is in ' + step + ', which can handle ' + limit + ' orders a day.')
        : translate('Todo sale hoy. Puedes recibir hasta ' + (limit - shipped) + ' pedidos más antes de llegar al límite de ' + step + '.',
          'Everything ships today. You can take up to ' + (limit - shipped) + ' more orders before reaching the ' + step + ' limit.')
    );
  };
}

function campaignDemo() {
  let metric = 'lead';
  return action => {
    if (action) metric = action;
    selectAction(metric);
    const leads = metric === 'lead';
    const money = new Intl.NumberFormat(translate('es-CO', 'en-US'));
    const costs = (leads ? [120, 80] : [6, 12]).map(n => 1200000 / n);
    const [a, b] = costs.map(value => '$' + money.format(value));
    costs.forEach((cost, i) => {
      updateMeter(i, i === 0 ? a : b, cost / Math.max(...costs));
      meters[i].classList.toggle('best', cost === Math.min(...costs));
    });
    if (leads) {
      result(translate('La consulta cuesta menos en A.', 'A has a lower cost per inquiry.'),
        translate('Cada consulta cuesta ' + a + ' COP en A y ' + b + ' COP en B. ¿Qué cambia al mirar las ventas?',
          'An inquiry costs COP ' + a + ' in A and COP ' + b + ' in B. What happens when you look at sales?'));
    } else {
      result(translate('La venta cuesta la mitad en B.', 'B costs half as much per sale.'),
        translate('Pagas ' + b + ' COP por venta en B y ' + a + ' COP en A. Antes de invertir más, revisa cuánto margen deja cada venta.',
          'You pay COP ' + b + ' per sale in B and COP ' + a + ' in A. Check the margin on each sale before spending more.'));
    }
  };
}

// This is a local simulation with a single editable order. No chat service is contacted.
function orderDemo() {
  let quinoa = false;
  let avocado = false;
  let handedOff = false;
  return action => {
    if (action === 'transfer') {
      handedOff = !handedOff;
      if (!handedOff) quinoa = avocado = false;
    }
    if (action === 'base') quinoa = !quinoa;
    if (action === 'extra') avocado = !avocado;
    const base = quinoa ? 'quinoa' : translate('arroz', 'rice');
    const extra = avocado ? translate(' y aguacate extra', ' and extra avocado') : '';
    const order = translate('bowl de salmón con ', 'salmon bowl with ') + base + extra;
    $('#order').textContent = '1 × ' + order;
    $('#order-state').textContent = handedOff ? translate('Con el asesor', 'With the rep') : translate('En curso', 'In progress');
    $('.agent').textContent = handedOff
      ? translate('Tu asesor tiene el pedido actualizado. Va a confirmar la dirección, los extras y el valor del domicilio.',
        'Your rep has the updated order and will confirm the address, extras and delivery fee.')
      : translate('Listo, anoté un ' + order + '. ¿Quieres cambiar algo?', 'Got it, one ' + order + '. Any changes?');
    control('base').hidden = control('extra').hidden = handedOff;
    control('base').textContent = quinoa ? translate('Volver al arroz', 'Back to rice') : translate('Cambiar a quinoa', 'Switch to quinoa');
    control('extra').textContent = avocado ? translate('Quitar aguacate', 'Remove avocado') : translate('Agregar aguacate', 'Add avocado');
    control('transfer').textContent = handedOff ? translate('Reiniciar ejemplo', 'Start over') : translate('Pasar al asesor', 'Talk to a rep');
    if (action === 'transfer' && !handedOff) control('base').focus({ preventScroll: true });
  };
}

const demo = { escala: capacityDemo, marketing: campaignDemo, ia: orderDemo }[document.body.dataset.service]();
lab.querySelectorAll('[hidden]').forEach(el => { el.hidden = false; });
lab.addEventListener('click', event => {
  const button = event.target.closest('[data-action]');
  if (button) demo(button.dataset.action);
});
const contactLinks = document.querySelectorAll('[data-wa-en]');
contactLinks.forEach(link => { link.dataset.waEs = link.href; });
initLanguage(() => {
  contactLinks.forEach(link => { link.href = translate(link.dataset.waEs, whatsapp(link.dataset.waEn)); });
  demo();
});
