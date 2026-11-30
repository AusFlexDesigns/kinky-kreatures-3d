// Kinky Kreatures "Shipping to" button — a Wix custom element for the site header.
// Usage: <kk-ship-to theme="dark"></kk-ship-to>
// Asks first-time visitors where we're shipping to, and lets them change it any time.
// Tells the page code (Velo) the country with a `kk-ship-to` event, so the cart can be re-priced:
// the page code sets the `listening` attribute once it is ready, and the element answers with the current country.
import { currentCountry, onCountry, ensureCountry, openPicker, countryName, currencyOf, setPricing } from './ship-to.js';
import { fitEditorSandbox } from './editor-sandbox.js';
fitEditorSandbox();

const CSS = `
kk-ship-to{display:inline-flex;align-items:center}
.kkst-chip{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 13px;border-radius:999px;cursor:pointer;font:600 13px/1 Montserrat,Arial,sans-serif;white-space:nowrap;
  background:rgba(136,88,237,.16);color:#E4DDF3;border:1px solid rgba(159,125,232,.45)}
.kkst-chip b{font-weight:800;color:#fff}
.kkst-cur{font-weight:700;color:#C9B4FF}
@media (max-width:560px){kk-ship-to[compact] .kkst-chip{padding:0 8px;gap:5px;font-size:12px}}
.kkst-chip svg{flex:none}
.kkst-chip:hover{background:rgba(136,88,237,.3)}
.kkst-chip:focus-visible{outline:3px solid #FF9CC8;outline-offset:2px}
kk-ship-to[theme="light"] .kkst-chip{background:#fff;color:#2A2140;border-color:#CFC4EA}
kk-ship-to[theme="light"] .kkst-chip b{color:#0F0A1C}
.kkst-short{display:none}
@media (max-width:640px){.kkst-long{display:none}.kkst-short{display:inline}}
kk-ship-to[compact] .kkst-long{display:none}kk-ship-to[compact] .kkst-short{display:inline}
kk-ship-to[compact] .kkst-chip{height:32px;padding:0 10px;border-radius:10px;background:transparent;border-color:rgba(159,125,232,.45)}
kk-ship-to[compact]{max-width:100%}kk-ship-to[compact] .kkst-chip{max-width:100%;overflow:hidden}
@media (max-width:560px){kk-ship-to[compact] .kkst-chip{padding:0 7px;gap:4px;font-size:11px;height:30px}kk-ship-to[compact] .kkst-chip>svg:last-child{display:none}}
`;
const PIN = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
const DOWN = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

class KKShipTo extends HTMLElement {
  static get observedAttributes() { return ['listening', 'pricing', 'offer-cart', 'offer-result']; }

  connectedCallback() {
    if (!document.getElementById('kkst-chip-css')) {
      const s = document.createElement('style'); s.id = 'kkst-chip-css'; s.textContent = CSS; document.head.appendChild(s);
    }
    this._render();
    if (!this._off) this._off = onCountry(() => { this._render(); this._tell(); });
    this.style.minHeight = '0px';
    // In the Wix editor each custom element runs in its own small iframe; don't pop the country picker there.
    if (window.self === window.top) ensureCountry();
  }
  disconnectedCallback() { if (this._off) this._off(); this._off = null; }
  attributeChangedCallback(name, o, n) {
    // tell the page code now, and again shortly after (its listener can be registered a moment after it sets `listening`)
    if (name === 'listening' && n) { this._tell(); setTimeout(() => this._tell(), 600); setTimeout(() => this._tell(), 2500); }
    // the page code answers with the exchange rate for the visitor's currency and the US pricing settings
    if (name === 'pricing' && n) { try { setPricing(JSON.parse(n)); } catch (e) { /* ignore */ } }
    // "Still deciding?" offer (kk-offer.js): cart state and answers from the page code
    if ((name === 'offer-cart' || name === 'offer-result') && n) {
      try { const d = JSON.parse(n); if (name === 'offer-cart') window.__kkOfferCart = d; window.dispatchEvent(new CustomEvent(name === 'offer-cart' ? 'kk:offer-cart' : 'kk:offer-result', { detail: d })); } catch (e) { /* ignore */ }
    }
  }

  _tell() {
    const c = currentCountry();
    if (c) this.dispatchEvent(new CustomEvent('kk-ship-to', { bubbles: true, detail: { country: c, currency: currencyOf(c) } }));
  }

  _render() {
    const c = currentCountry();
    const name = c ? countryName(c) : 'Choose country';
    const cur = c ? currencyOf(c) : '';
    this.innerHTML = `<button type="button" class="kkst-chip" aria-label="Shipping to ${name}${cur ? `, prices in ${cur}` : ''}. Change country">${PIN}<span class="kkst-long">Shipping to <b>${name}</b></span><span class="kkst-short"><b>${c || '—'}</b>${c ? `<span class="kkst-cur"> · ${currencyOf(c)}</span>` : ''}</span>${DOWN}</button>`;
    this.firstElementChild.addEventListener('click', () => openPicker());
  }
}

if (!customElements.get('kk-ship-to')) customElements.define('kk-ship-to', KKShipTo);
