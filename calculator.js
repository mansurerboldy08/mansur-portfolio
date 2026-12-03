// main.py калькуляторының JavaScript нұсқасы. BigInt арқылы дәл есептейді.
const $ = (id) => document.getElementById(id);
const START = 'Тауар деректерін енгізіп, «Есептеу» батырмасын басыңыз.';

// "12.5" -> { n: 125n, d: 10n }
function toDecimal(text) {
  const m = /^([+-]?)(\d*)(?:\.(\d*))?$/.exec(text);
  if (!m || !(m[2] + (m[3] || ''))) return null;
  const frac = m[3] || '';
  const n = BigInt(m[2] + frac);
  return { n: m[1] === '-' ? -n : n, d: 10n ** BigInt(frac.length) };
}

const clean = (id) => $(id).value.trim().replace(/ /g, '');
const roundHalfUp = (n, d) => (n * 2n + d) / (d * 2n); // тек оң сандар үшін

function formatMoney(cents) {
  const whole = (cents / 100n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${whole}.${(cents % 100n).toString().padStart(2, '0')}`;
}

function parseInputs() {
  const fail = (field, error) => ({ field, error });
  const name = $('name').value.trim();
  if (!name) return fail('name', 'Тауар атауын енгізіңіз.');

  if (!clean('price')) return fail('price', 'Бір тауардың бағасын енгізіңіз.');
  const price = toDecimal(clean('price'));
  if (!price) return fail('price', 'Бір тауардың бағасы сан болуы керек. Ондық бөлшек үшін нүкте қойыңыз.');
  if (price.n <= 0n) return fail('price', 'Бір тауардың бағасы 0-ден үлкен болуы керек.');

  const q = clean('quantity');
  if (!q) return fail('quantity', 'Санын енгізіңіз.');
  if (!/^\d+$/.test(q)) return fail('quantity', 'Саны бүтін сан болуы керек.');
  const quantity = BigInt(q);
  if (quantity < 1n) return fail('quantity', 'Саны кемінде 1 болуы керек.');

  const raw = clean('discount');
  if (!raw) return fail('discount', 'Жеңілдік пайызын енгізіңіз. Жеңілдік болмаса, 0 енгізіңіз.');
  const discount = toDecimal(raw);
  if (!discount) return fail('discount', 'Жеңілдік 0-ден 100-ге дейінгі сан болуы керек.');
  if (discount.n < 0n || discount.n > 100n * discount.d) return fail('discount', 'Жеңілдік 0 мен 100 аралығында болуы керек.');

  const discountText = raw.replace(/^[+-]/, '').replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '').replace(/^0+(?=\d)/, '').replace(/^\./, '0.');
  return { name, price, quantity, discount, discountText };
}

function show(name, sub, disc, final) {
  $('r-name').textContent = name;
  $('r-sub').textContent = sub;
  $('r-disc').textContent = disc;
  $('r-final').textContent = final;
}

function setStatus(text, kind = '') {
  $('status').textContent = text;
  $('status').className = kind;
}

$('form').addEventListener('submit', (event) => {
  event.preventDefault();
  const v = parseInputs();
  if (v.error) {
    show('—', '0.00', '0.00', '0.00');
    setStatus(v.error, 'error');
    $(v.field).focus();
    return;
  }
  const subtotal = roundHalfUp(v.price.n * v.quantity * 100n, v.price.d);
  const discount = roundHalfUp(subtotal * v.discount.n, v.discount.d * 100n);
  const final = formatMoney(subtotal - discount);
  show(v.name, formatMoney(subtotal), formatMoney(discount), final);
  setStatus(`${v.name}: ${v.discountText}% жеңілдіктен кейін ${final} төленеді.`, 'success');
});

function clearForm() {
  $('form').reset();
  show('—', '0.00', '0.00', '0.00');
  setStatus(START);
  $('name').focus();
}
$('clear').addEventListener('click', clearForm);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') clearForm(); });
