const byId = id => document.getElementById(id);
const en = new URLSearchParams(location.search).get('lang') === 'en';
const languageLink = byId('lang');
if (en) {
  document.documentElement.lang = 'en';
  document.title = 'Mehmet Akif Çakır · Mechatronics projects';
  document.querySelectorAll('[data-en]').forEach(el => { el.textContent = el.dataset.en; });
  document.querySelectorAll('[data-href]').forEach(el => { el.href = el.dataset.href; });
  languageLink.lang = 'tr';
  languageLink.textContent = 'TR';
}
languageLink.href = (en ? '?lang=tr' : '?lang=en') + location.hash;
window.addEventListener('hashchange', () => { languageLink.hash = location.hash; });
byId('year').textContent = new Date().getFullYear();

// At 180°, the longest ground and crank give BD = 120.5 + 35.5.
// The shortest coupler and rocker must span BD. The drawing uses 2 px/mm.
function render() {
  const length = Number(byId('length').value);
  const b = length - 0.5, c = 60.5, d = 156;
  const margin = b + c - d;
  const open = margin < 0;
  const x = open ? b : (d*d + b*b - c*c) / (2*d);
  const y = open ? 0 : Math.sqrt(Math.max(0, b*b - x*x));
  const cx = 44 + 2*x, cy = 119 - 2*y;
  byId('links').setAttribute('d', 'M44 119L' + cx + ' ' + cy + ' M' + (open ? 235 : cx) + ' ' + cy + 'L356 119');
  byId('joint').setAttribute('cx', cx);
  byId('joint').setAttribute('cy', cy);
  byId('joint').style.display = open ? 'none' : '';
  byId('label').setAttribute('x', cx);
  byId('label').setAttribute('y', cy - 15);
  byId('label').textContent = open ? (en ? '1 mm gap' : '1 mm açıklık') : 'C';
  byId('mm').textContent = length + ' mm';
  byId('margin').value = (margin > 0 ? '+' : '') + margin + ' mm';
  byId('margin').className = open ? 'negative' : '';
}
byId('length').addEventListener('input', render);
render();
