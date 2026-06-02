const heInput = document.getElementById('he');
const fineInput = document.getElementById('fine');
const result = document.getElementById('result');
const resetBtn = document.getElementById('resetBtn');

const moneyFormatter = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0
});

function toNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : 0;
}

function calculateBail() {
  const he = toNumber(heInput.value);
  const fine = toNumber(fineInput.value);
  const bail = he * 2000 + fine;

  result.textContent = moneyFormatter.format(bail).replace('US$', '$');
}

heInput.addEventListener('input', calculateBail);
fineInput.addEventListener('input', calculateBail);

resetBtn.addEventListener('click', () => {
  heInput.value = '';
  fineInput.value = '';
  calculateBail();
  heInput.focus();
});

calculateBail();
