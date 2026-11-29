// Shared behaviour: theme, mobile nav, Mermaid loading/rendering
const root = document.documentElement;
const theme = () => root.dataset.theme;

// Theme toggle (preference stored in LocalStorage)
const tbtn = document.getElementById('theme');
function paint() { tbtn.setAttribute('aria-pressed', theme() === 'dark'); tbtn.textContent = theme() === 'dark' ? '☀' : '☾'; }
tbtn.addEventListener('click', () => {
  root.dataset.theme = theme() === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('ms-theme', theme()); } catch (e) {}
  paint(); document.dispatchEvent(new Event('themechange'));
});
paint();

// Mobile navigation
const menu = document.getElementById('menu'), nav = document.getElementById('nav');
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', nav.classList.toggle('open')));

// Mermaid is bundled locally and loaded only on pages that have diagrams
let mm, n = 0;
const loadMermaid = () => mm || (mm = new Promise((ok, no) => {
  const s = document.createElement('script');
  s.src = 'js/vendor/mermaid.min.js'; s.onload = () => ok(window.mermaid); s.onerror = no;
  document.head.append(s);
}));
window.renderDiagrams = async function () {
  const els = [...document.querySelectorAll('.diagram[data-src]')].filter(e => !e.closest('[hidden]') && e.dataset.done !== theme());
  if (!els.length) return;
  const d = theme() === 'dark';
  try {
    const m = await loadMermaid();
    m.initialize({ startOnLoad: false, theme: 'base', securityLevel: 'strict',
      themeVariables: { primaryColor: d ? '#1d2945' : '#E8E9EC', primaryTextColor: d ? '#e8e9ec' : '#14213D', primaryBorderColor: d ? '#8fb0d8' : '#496A91',
        lineColor: d ? '#8fb0d8' : '#496A91', secondaryColor: d ? '#16203a' : '#F8F7F3', tertiaryColor: d ? '#0e1524' : '#fff',
        noteBkgColor: d ? '#3a3320' : '#f6e7c4', noteTextColor: d ? '#e8e9ec' : '#14213D', actorBkg: d ? '#1d2945' : '#E8E9EC',
        actorTextColor: d ? '#e8e9ec' : '#14213D', signalColor: d ? '#e8e9ec' : '#14213D', signalTextColor: d ? '#e8e9ec' : '#14213D', fontFamily: 'system-ui,sans-serif' } });
    for (const el of els) {
      try { const { svg } = await m.render('d' + (++n), el.dataset.src); el.innerHTML = svg; el.dataset.done = theme(); }
      catch (e) { el.textContent = 'This diagram could not be drawn. Reload the page to try again.'; }
    }
  } catch (e) { els.forEach(el => el.textContent = 'Diagrams need js/vendor/mermaid.min.js. Check that the file exists.'); }
};
document.addEventListener('DOMContentLoaded', renderDiagrams);
document.addEventListener('themechange', renderDiagrams);
