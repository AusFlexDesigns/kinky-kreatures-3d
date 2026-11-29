// Kinky Kreatures site-wide header strip and footer (Wix custom elements), plus the "Shipping to" button.
// <kk-strip>   the thin bar at the top of the header (reviews · made to order · plain packaging)
// <kk-footer>  the site footer
// <kk-ship-to compact>  the shipping-country button (defined in kk-ship-to.js)
// Design and wording come from the approved home page sample (design/home-sample.html via tools/site_from_sample.py).
import './kk-ship-to.js';
import { CHROME_CSS, STRIP_HTML, FOOTER_HTML } from './site-chrome.gen.js';
import { fitEditorSandbox } from './editor-sandbox.js';
fitEditorSandbox();

const SCRIPT_SRC = (document.currentScript && document.currentScript.src) || '';
const VERSION = typeof __VERSION__ !== 'undefined' ? __VERSION__ : 'main';
const BASE = /\/dist\/kk-site(\.min)?\.js(\?.*)?$/.test(SCRIPT_SRC)
  ? SCRIPT_SRC.replace(/dist\/kk-site(\.min)?\.js(\?.*)?$/, '')
  : 'https://cdn.jsdelivr.net/gh/AusFlexDesigns/kinky-kreatures-3d@' + VERSION + '/';

function injectStyle() {
  if (document.getElementById('kk-site-style')) return;
  if (!document.querySelector('link[data-kk-fonts]')) {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.dataset.kkFonts = '1';
    l.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Assistant:wght@400;600;700&display=swap';
    document.head.appendChild(l);
  }
  const st = document.createElement('style'); st.id = 'kk-site-style'; st.textContent = CHROME_CSS + '\n/* Fera review app: its "Overall Average Rating" banner under the footer, smaller (William, 29 Nov) */\n.fera-overallRatingBanner-widget{zoom:.65}@media (max-width:760px){.fera-overallRatingBanner-widget{zoom:.5}}'; document.head.appendChild(st);
}

// Wix places custom elements in its 980 px grid; stretch to the full window width and let the Wix box size to the content.
function fullWidth(el) {
  el.style.minHeight = '0px';
  if (window.self !== window.top) return; // Wix editor sandbox: keep the element's own box
  const fit = () => { const vw = document.documentElement.clientWidth; el.style.width = vw + 'px'; el.style.marginLeft = '0px';
    el.style.marginLeft = (-el.getBoundingClientRect().left) + 'px'; };
  const unpin = () => { el.style.minHeight = '0px'; let n = el.parentElement;
    for (let i = 0; n && i < 1; i++, n = n.parentElement) { if (/^(BODY|HTML|HEADER|FOOTER)$/.test(n.tagName) || /^SITE_(HEADER|FOOTER)$/.test(n.id)) break; n.style.minHeight = '0px'; } };
  fit(); unpin(); window.addEventListener('resize', fit); new ResizeObserver(fit).observe(document.documentElement); setTimeout(() => { fit(); unpin(); }, 1200);
}

class KKStrip extends HTMLElement {
  connectedCallback() {
    if (this._done) return; this._done = true; injectStyle(); this.innerHTML = STRIP_HTML; fullWidth(this);
    // On phones the bar shows one message at a time, rotating, so it stays one line.
    const items = [...this.querySelectorAll('.strip span')]; let i = 0;
    const show = () => items.forEach((el, k) => el.classList.toggle('on', k === i));
    show(); setInterval(() => { i = (i + 1) % items.length; show(); }, 4000);
  }
}
class KKFooter extends HTMLElement {
  connectedCallback() {
    if (this._done) return; this._done = true; injectStyle();
    this.innerHTML = FOOTER_HTML.split('__BASE__').join(BASE);
    const y = this.querySelector('[data-year]'); if (y) y.textContent = String(new Date().getFullYear());
    fullWidth(this);
  }
}
if (!customElements.get('kk-strip')) customElements.define('kk-strip', KKStrip);
if (!customElements.get('kk-footer')) customElements.define('kk-footer', KKFooter);
