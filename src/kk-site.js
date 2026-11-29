// Kinky Kreatures site-wide header strip and footer (Wix custom elements), plus the "Shipping to" button.
// <kk-strip>   the thin bar at the top of the header (reviews · made to order · plain packaging)
// <kk-footer>  the site footer
// <kk-ship-to compact>  the shipping-country button (defined in kk-ship-to.js)
// Design and wording come from the approved home page sample (design/home-sample.html via tools/site_from_sample.py).
import './kk-ship-to.js';
import './info-pages.js';
import { CHROME_CSS, STRIP_HTML, FOOTER_HTML } from './site-chrome.gen.js';
import { fitEditorSandbox } from './editor-sandbox.js';
import { currentCountry, onCountry, currencyOf, getPricing, onPricing, isUs, countryName, formatMoney, SITE_CURRENCY } from './ship-to.js';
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

// <kk-cart-note aud-total="140.63">  cart page: tells visitors outside Australia that the cart is in AUD (what they're charged in)
// and shows what the cart comes to in their own currency, so the switch from their currency to AUD isn't a surprise.
// The page code (Velo) sets aud-total from the cart. Hidden for Australian visitors.
const CART_CSS = `kk-cart-note{display:block;min-height:0!important}
kk-cart-note .kkcn{display:flex;gap:12px;align-items:flex-start;padding:12px 16px;border-radius:14px;background:#160E2A;border:1px solid rgba(159,125,232,.5);color:#E4DDF3;font:14px/1.45 Assistant,"Helvetica Neue",Arial,sans-serif}
kk-cart-note .kkcn svg{flex:none;width:22px;height:22px;color:#C9B4FF;margin-top:1px}
kk-cart-note .kkcn b{color:#fff}kk-cart-note .kkcn .big{font:800 15px/1.3 Montserrat,Arial,sans-serif;color:#fff;display:block;margin-bottom:2px}
kk-cart-note .kkcn .us{color:#FF9CC8;font-weight:600}
kk-cart-note[compact]{display:block;height:100%}kk-cart-note[compact] .kkcn{border:0;border-radius:0;background:#fff;color:#3a3348;padding:10px 0 8px 20px;font-size:12px;line-height:1.35;height:100%;box-sizing:border-box;align-items:center}kk-cart-note[compact] .kkcn b{color:#160E2A}kk-cart-note[compact] .kkcn .big{color:#160E2A;font-size:13.5px;margin-bottom:1px}kk-cart-note[compact] .kkcn svg{display:none}
kk-cart-note[compact]{container-type:inline-size}@container (max-width:330px){kk-cart-note[compact] .kkcn{padding:8px 0 6px 16px;font-size:11.5px;line-height:1.3}kk-cart-note[compact] .kkcn .big{font-size:12.5px}}
@media (max-width:760px){kk-cart-note .kkcn{font-size:12.5px;padding:10px 12px;gap:9px}kk-cart-note .kkcn .big{font-size:13px}kk-cart-note .kkcn svg{width:18px;height:18px}}`;
const AUD = (v) => 'A$' + Number(v).toFixed(2);
class KKCartNote extends HTMLElement {
  static get observedAttributes() { return ['aud-total']; }
  connectedCallback() {
    if (this._done) return; this._done = true;
    if (!document.getElementById('kk-cart-style')) { const st = document.createElement('style'); st.id = 'kk-cart-style'; st.textContent = CART_CSS; document.head.appendChild(st); }
    this.style.minHeight = '0px';
    onCountry(() => this._render()); onPricing(() => this._render()); this._render();
  }
  attributeChangedCallback() { if (this._done) this._render(); }
  _render() {
    const c = currentCountry(), cur = currencyOf(c), sandbox = window.self !== window.top;
    if (!sandbox && (!c || cur === SITE_CURRENCY)) { this.innerHTML = ''; this.hidden = true; this.dispatchEvent(new CustomEvent('kk-cart-note', { detail: { show: false }, bubbles: true })); return; }
    this.hidden = false;
    const showCur = sandbox && cur === SITE_CURRENCY ? 'USD' : cur;
    const rate = (getPricing().rates || {})[showCur];
    const tot = Number(this.getAttribute('aud-total'));
    if (this.hasAttribute('compact')) {
      const sub = tot > 0 && rate > 0 ? `${AUD(tot)} is about <b>${formatMoney(tot * rate, showCur)} ${showCur}</b> – same as our product pages.` : `Same amounts as the ${showCur} prices on our product pages.`;
      this.innerHTML = `<div class="kkcn" role="note"><svg></svg><div><span class="big">Prices in Australian dollars (AUD)</span>${sub}</div></div>`;
      this.dispatchEvent(new CustomEvent('kk-cart-note', { detail: { show: true }, bubbles: true }));
      return;
    }
    const line = tot > 0 && rate > 0 ? `Your subtotal of <b>${AUD(tot)}</b> is about <b>${formatMoney(tot * rate, showCur)} ${showCur}</b> – the same prices you saw on our product pages.` : `The prices you saw in ${showCur} on our product pages are the same amounts, shown here in AUD.`;
    this.innerHTML = `<div class="kkcn" role="note"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.5"/></svg><div><span class="big">Your cart is in Australian dollars (AUD)</span>${line} Your card is charged in AUD and your bank converts it at its own rate.${isUs(c) ? ' <span class="us">US import duty is already included.</span>' : ''}</div></div>`;
    this.dispatchEvent(new CustomEvent('kk-cart-note', { detail: { show: true }, bubbles: true }));
  }
}
if (!customElements.get('kk-cart-note')) customElements.define('kk-cart-note', KKCartNote);
