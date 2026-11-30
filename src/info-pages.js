// Info pages in the new site style (Wix custom elements, loaded with kk-site.js):
// <kk-care>  the whole Toy Care page (/silicone-toy-care)
// <kk-gift>  the intro band on the Gift Card page (/gift-card), plus a restyle of Wix's gift card widget below it
// Look and colours follow the approved home page design (design/home-sample.html).
import { currentCountry, onCountry, currencyOf, SITE_CURRENCY } from './ship-to.js';

const BASE_CSS = `
.kki{--ink:#060506;--card:#0F0A1C;--card2:#160E2A;--line:rgba(159,125,232,.24);--line2:rgba(159,125,232,.45);--lav:#C9B4FF;--soft:#C8BFDB;--text:#E4DDF3;--btn:#8858ED;--pink:#FF7AB6;--green:#6BE39A;--h:Montserrat,"Helvetica Neue",Arial,sans-serif;
  display:block;background:var(--ink);color:#fff;font:17px/1.55 Assistant,"Helvetica Neue",Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.kki *{box-sizing:border-box;min-width:0}
.kki a{color:inherit}
.kki h1,.kki h2,.kki h3{font-family:var(--h);margin:0;line-height:1.05;text-wrap:balance}
.kki h1{font-size:clamp(40px,6vw,76px);font-weight:900;text-transform:uppercase;letter-spacing:-.02em}
.kki h1 em{font-style:normal;background:linear-gradient(90deg,#C9B4FF,#FF7AB6);-webkit-background-clip:text;background-clip:text;color:transparent}
.kki h2{font-size:clamp(28px,3.6vw,42px);font-weight:900;text-transform:uppercase;letter-spacing:-.01em}
.kki h3{font-size:19px;font-weight:800;text-transform:uppercase;letter-spacing:.02em}
.kki .wrap{max-width:1180px;margin:0 auto;padding:0 max(4vw,16px)}
.kki .band{padding:clamp(48px,6vw,88px) 0}
.kki .eyebrow{font-family:var(--h);font-weight:800;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--lav);margin:0 0 12px}
.kki .lede{color:var(--soft);max-width:60ch;margin:16px 0 0;font-size:18px}
.kki .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 26px;border-radius:999px;border:0;background:var(--btn);color:#fff;font-family:var(--h);font-weight:800;font-size:15px;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;transition:transform .15s,background .15s}
.kki .btn:hover{background:#9a6cff;transform:translateY(-2px)}
.kki .btn.ghost{background:transparent;border:2px solid var(--line2)}
.kki .btn.ghost:hover{border-color:var(--lav);background:rgba(136,88,237,.12)}
.kki a:focus-visible,.kki .btn:focus-visible{outline:3px solid #fff;outline-offset:3px}
.kki .top{position:relative;overflow:hidden;background:radial-gradient(60% 90% at 85% 0%,rgba(136,88,237,.34),transparent 70%),radial-gradient(40% 70% at 0% 100%,rgba(255,122,182,.14),transparent 70%),var(--ink);border-bottom:1px solid var(--line)}
.kki .top .wrap{padding-block:clamp(48px,7vw,96px) clamp(40px,5vw,64px)}
.kki .pills{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px;padding:0;list-style:none}
.kki .pills li{display:flex;align-items:center;gap:9px;padding:9px 16px 9px 10px;border-radius:999px;background:rgba(136,88,237,.14);border:1px solid var(--line);font-weight:600;color:var(--text);font-size:15px}
.kki .pills svg{flex:none;width:26px;height:26px;padding:4px;border-radius:50%;background:rgba(136,88,237,.3);color:var(--lav)}
.kki .ico{width:52px;height:52px;padding:12px;border-radius:16px;background:rgba(136,88,237,.18);color:var(--lav);flex:none}
`;

const ICON = {
  soap: '<path d="M7 11h10a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3z"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/><circle cx="17" cy="4" r="1.5"/><circle cx="20.5" cy="7" r="1"/>',
  towel: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 4a3 3 0 0 0-3 3v2h3"/><path d="M9 14h6M9 17h6"/>',
  boil: '<path d="M4 11h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M2 11h20"/><path d="M8 7c0-1.5 1.5-1.5 1.5-3M12 7c0-1.5 1.5-1.5 1.5-3M16 7c0-1.5 1.5-1.5 1.5-3"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
  box: '<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  eye: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/><path d="M11 8v3l2 1.5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  cross: '<path d="M6 6l12 12M18 6L6 18"/>',
  gift: '<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M3 13h18M12 9v12"/><path d="M12 9S9.5 3.5 7 5.5 9 9 12 9zm0 0s2.5-5.5 5-3.5S15 9 12 9z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  infinity: '<path d="M7 9c-3 0-4 1.5-4 3s1 3 4 3 7-6 10-6 4 1.5 4 3-1 3-4 3-7-6-10-6z"/>',
  cube: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  gem: '<path d="M6 4h12l4 5-10 11L2 9z"/><path d="M2 9h20M9 4l3 16 3-16"/>',
  heart: '<path d="M12 20s-7.5-4.6-9.2-9.3C1.6 7.4 3.9 4.5 7 4.5c2 0 3.5 1.2 5 3 1.5-1.8 3-3 5-3 3.1 0 5.4 2.9 4.2 6.2C19.5 15.4 12 20 12 20z"/>',
  vote: '<path d="M4 20h16"/><rect x="6" y="4" width="12" height="12" rx="2"/><path d="M9 10l2 2 4-4"/>',
  truck: '<path d="M2 7h11v9H2zM13 10h4l4 3.5V16h-8z"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  palette: '<path d="M12 3a9 9 0 0 0 0 18c1.4 0 2-1 2-2s-1-1.5-1-2.5S14 15 15 15h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/>',
};
const svg = (k, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

function addStyle(id, css) {
  if (document.getElementById(id)) return;
  const st = document.createElement('style'); st.id = id; st.textContent = css; document.head.appendChild(st);
}
// Wix places custom elements in its 980 px grid; stretch to the full window width (same as the header strip and footer).
function fullWidth(el) {
  el.style.minHeight = '0px';
  if (window.self !== window.top) return; // Wix editor sandbox: keep the element's own box
  const fit = () => { const vw = document.documentElement.clientWidth; el.style.width = vw + 'px'; el.style.marginLeft = '0px';
    el.style.marginLeft = (-el.getBoundingClientRect().left) + 'px'; };
  fit(); window.addEventListener('resize', fit); new ResizeObserver(fit).observe(document.documentElement); setTimeout(fit, 1200);
}
function addLd(id, data) {
  if (document.getElementById(id) || window.self !== window.top) return;
  const s = document.createElement('script'); s.type = 'application/ld+json'; s.id = id; s.textContent = JSON.stringify(data); document.head.appendChild(s);
}

// ---------------------------------------------------------------- Toy Care
const CARE = [
  ['soap', 'Cleaning', 'Wash your Kreature before and after every use with warm water and a mild soap. Skip harsh chemicals like alcohol or bleach – they can damage the surface of the silicone.'],
  ['towel', 'Drying', 'Dry it thoroughly with a soft, clean towel, or let it air-dry. Make sure all the moisture is gone so bacteria can’t grow.'],
  ['boil', 'Disinfecting', 'Sharing with a partner? Disinfect before and after. Wash it with mild soap and water, then submerge it in boiling water for 3 minutes. Our platinum silicone handles the heat.'],
  ['drop', 'Lubricants', 'Always use a water-based lube. Silicone-based lubes can damage silicone toys and make them break down over time.'],
  ['box', 'Storage', 'Keep your Kreatures somewhere cool and dry – not in a plastic bag or airtight box, which traps moisture and can grow mould. They’re UV stable, so sunlight won’t discolour them, and they can be stored touching each other without bonding.'],
  ['eye', 'Inspect', 'Check your Kreatures regularly for wear. If you find a crack or tear, stop using that toy, as damaged silicone can cause discomfort or injury.'],
];
const DO = ['Warm water and mild soap, before and after use', 'Dry thoroughly with a clean towel', 'Boil for 3 minutes to disinfect', 'Water-based lube only', 'Store somewhere cool and dry'];
const DONT = ['Alcohol, bleach or other harsh chemicals', 'Silicone-based lube', 'Plastic bags or airtight boxes', 'Storing them touching other brands’ toys – lower-quality silicone can melt onto them', 'Using a toy that’s cracked or torn'];

const CARE_CSS = `
kk-care{display:block}
.kki .cgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:36px}
.kki .ccard{position:relative;border-radius:22px;padding:2px;background:linear-gradient(160deg,var(--line2),rgba(159,125,232,.08) 50%,var(--line2))}
.kki .ccard>div{height:100%;border-radius:20px;background:linear-gradient(180deg,var(--card2),var(--card));padding:26px 24px 28px}
.kki .ccard .n{position:absolute;top:22px;right:24px;font-family:var(--h);font-weight:900;font-size:40px;line-height:1;color:rgba(159,125,232,.2)}
.kki .ccard h3{margin:18px 0 8px}
.kki .ccard p{margin:0;color:var(--text);font-size:16px}
.kki .dd{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:32px}
.kki .dd>div{border-radius:20px;padding:26px 26px 22px;background:var(--card);border:1px solid var(--line)}
.kki .dd h3{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.kki .dd ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.kki .dd li{display:flex;gap:10px;align-items:flex-start;color:var(--text);font-size:16px}
.kki .dd li svg{flex:none;width:22px;height:22px;margin-top:1px;padding:3px;border-radius:50%}
.kki .dd .yes h3{color:var(--green)}.kki .dd .yes li svg{background:rgba(107,227,154,.16);color:var(--green)}
.kki .dd .no h3{color:var(--pink)}.kki .dd .no li svg{background:rgba(255,122,182,.16);color:var(--pink)}
.kki .cta{border-radius:26px;padding:clamp(28px,4vw,48px);background:linear-gradient(120deg,#2a1260,#4B23A1 55%,#6a2c9e);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px}
.kki .cta p{margin:10px 0 0;color:#eee6ff;max-width:52ch}
.kki .cta .acts{display:flex;flex-wrap:wrap;gap:12px}
.kki .cta .btn{background:#fff;color:#2a1260}.kki .cta .btn:hover{background:#efe8ff}
.kki .cta .btn.ghost{background:transparent;color:#fff;border-color:rgba(255,255,255,.6)}
@media (max-width:900px){.kki .cgrid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.kki{font-size:16px}.kki .lede{font-size:16px}.kki .cgrid,.kki .dd{grid-template-columns:minmax(0,1fr);gap:14px}.kki .ccard>div{padding:22px 20px 24px}.kki .pills li{font-size:14px}.kki .cta .acts,.kki .cta .btn{width:100%}}
`;

class KKCare extends HTMLElement {
  connectedCallback() {
    if (this._done) return; this._done = true;
    addStyle('kk-info-style', BASE_CSS); addStyle('kk-care-style', CARE_CSS); fullWidth(this);
    this.innerHTML = `<div class="kki">
<section class="top" aria-labelledby="kkc-h"><div class="wrap">
  <p class="eyebrow">Look after your Kreature</p>
  <h1 id="kkc-h">Silicone <em>toy care</em></h1>
  <p class="lede">Every Kreature is hand-poured in body-safe platinum silicone. Look after it properly and it will stay in excellent condition for years. Here’s everything you need to know.</p>
  <ul class="pills"><li>${svg('soap')}Warm water + mild soap</li><li>${svg('boil')}Boil 3 min to disinfect</li><li>${svg('drop')}Water-based lube only</li></ul>
</div></section>
<section class="band" aria-labelledby="kkc-g"><div class="wrap">
  <p class="eyebrow">The care guide</p><h2 id="kkc-g">Six simple habits</h2>
  <div class="cgrid">${CARE.map(([ic, t, d], i) => `<article class="ccard"><div><span class="n">0${i + 1}</span>${svg(ic, 'ico')}<h3>${t}</h3><p>${d}</p></div></article>`).join('')}</div>
</div></section>
<section class="band" style="padding-top:0" aria-labelledby="kkc-d"><div class="wrap">
  <p class="eyebrow">At a glance</p><h2 id="kkc-d">Do’s and don’ts</h2>
  <div class="dd">
    <div class="yes"><h3>${svg('check', 'ico')}Do</h3><ul>${DO.map((t) => `<li>${svg('check')}${t}</li>`).join('')}</ul></div>
    <div class="no"><h3>${svg('cross', 'ico')}Don’t</h3><ul>${DONT.map((t) => `<li>${svg('cross')}${t}</li>`).join('')}</ul></div>
  </div>
</div></section>
<section class="band" style="padding-top:0" aria-label="Questions"><div class="wrap"><div class="cta">
  <div><h2>Got a question?</h2><p>Check our FAQ or get in touch – we’re happy to help you look after your Kreature.</p></div>
  <div class="acts"><a class="btn" href="/#faq">Read the FAQ</a><a class="btn ghost" href="/contact-us">Contact us</a></div>
</div></div></section>
</div>`;
    // HowTo structured data is added server-side by the Toy Care page code (velo/pages/toy-care.js).
  }
}
if (!customElements.get('kk-care')) customElements.define('kk-care', KKCare);

// ---------------------------------------------------------------- Gift Card
const GIFT_CSS = `
kk-gift{display:block}
.kki.gift .top .wrap{padding-block:clamp(44px,6vw,80px) clamp(32px,4vw,52px)}
.kki .gsteps{list-style:none;margin:30px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.kki .gsteps li{display:flex;gap:14px;align-items:flex-start;padding:18px 18px 18px 16px;border-radius:18px;background:rgba(22,14,42,.75);border:1px solid var(--line)}
.kki .gsteps b{display:block;font-family:var(--h);font-weight:800;font-size:15px;text-transform:uppercase;letter-spacing:.03em;color:#fff;margin-bottom:3px}
.kki .gsteps span{color:var(--soft);font-size:15px;line-height:1.45}
.kki .gsteps .ico{width:44px;height:44px;padding:10px;border-radius:14px}
.kki .gcur{margin:18px 0 0;font-size:15px;color:var(--lav)}
@media (max-width:820px){.kki .gsteps{grid-template-columns:minmax(0,1fr)}}
@media (max-width:640px){.kki.gift .top .wrap{padding-block:36px 28px}.kki.gift .lede{font-size:16px;margin-top:12px}.kki .gsteps{gap:8px;margin-top:20px}.kki .gsteps li{padding:12px 14px 12px 12px;gap:12px;align-items:center}.kki .gsteps .ico{width:36px;height:36px;padding:8px;border-radius:11px}.kki .gsteps b{font-size:13.5px;margin:0}.kki .gsteps span{font-size:14px}
  #TPASection_m206t43t [data-hook="ProductPageAppDataHook.root"]{padding-left:16px!important;padding-right:16px!important;box-sizing:border-box}
  #TPASection_m206t43t [data-hook="Headline.headline"]{font-size:30px!important}}
#TPASection_m206t43t [data-hook="ProductImageDataHook.image"],#TPASection_m206t43t [data-hook="ProductImageDataHook.image"] *{border:0!important;background:transparent!important;outline:0!important}
/* Wix Gift Card widget below the intro, in the site style */
#TPASection_m206t43t{--kkline:rgba(159,125,232,.45)}
#TPASection_m206t43t [data-hook="Headline.headline"]{font-family:Montserrat,"Helvetica Neue",Arial,sans-serif!important;font-weight:900!important;text-transform:uppercase;letter-spacing:-.01em;line-height:1.05!important}
#TPASection_m206t43t [data-hook="ProductPrice.productPrice"]{font-family:Montserrat,Arial,sans-serif!important;font-weight:800!important;color:#C9B4FF!important}
#TPASection_m206t43t [data-hook="ProductDescription.description"],#TPASection_m206t43t [data-hook="ProductDescription.description"] *{font-family:Assistant,Arial,sans-serif!important;font-weight:400!important;color:#C8BFDB!important}
#TPASection_m206t43t [data-hook="ProductImageDataHook.image"] img{border-radius:22px;box-shadow:0 20px 60px rgba(136,88,237,.3)}
#TPASection_m206t43t legend,#TPASection_m206t43t label{font-family:Montserrat,Arial,sans-serif!important;font-weight:700!important;font-size:12px!important;letter-spacing:.1em!important;text-transform:uppercase!important;color:#C9B4FF!important}
#TPASection_m206t43t [data-hook="box-selection-option"]{border-radius:999px!important;border:1.5px solid var(--kkline)!important;background:transparent!important;font-family:Montserrat,Arial,sans-serif!important;font-weight:700!important;transition:background .15s,border-color .15s}
#TPASection_m206t43t [data-hook="box-selection-option"]:hover{border-color:#C9B4FF!important}
#TPASection_m206t43t [data-hook="box-selection-option-wrapper"]:has(input:checked) [data-hook="box-selection-option"]{background:#8858ED!important;border-color:#8858ED!important;color:#fff!important}
#TPASection_m206t43t div[data-hook="rise-gift-card-recipient-email-field"],#TPASection_m206t43t div[data-hook="rise-gift-card-recipient-name-field"],#TPASection_m206t43t [data-hook="rise-gift-card-message-text-area"] div:has(>textarea),#TPASection_m206t43t div[data-hook="date-input"],#TPASection_m206t43t [data-hook="dropdown-base"],#TPASection_m206t43t div:has(>div>[data-hook="core-input-root"]){border:1.5px solid var(--kkline)!important;border-radius:12px!important;background:#0F0A1C!important;overflow:hidden}
#TPASection_m206t43t input:not([type=radio]),#TPASection_m206t43t textarea{background:transparent!important;color:#fff!important;font-family:Assistant,Arial,sans-serif!important;font-size:16px!important}
#TPASection_m206t43t [data-hook="dropdown-base"] *,#TPASection_m206t43t [data-hook="counter-minus-button"],#TPASection_m206t43t [data-hook="counter-plus-button"]{color:#fff!important}
#TPASection_m206t43t [data-hook="rise-gift-card-buy-button"]{border-radius:999px!important;background:#8858ED!important;border:0!important;color:#fff!important;min-height:54px!important;font-family:Montserrat,Arial,sans-serif!important;font-weight:800!important;font-size:15px!important;letter-spacing:.06em!important;text-transform:uppercase!important;transition:background .15s,transform .15s}
#TPASection_m206t43t [data-hook="rise-gift-card-buy-button"]:hover{background:#9a6cff!important;transform:translateY(-2px)}
#TPASection_m206t43t [data-hook="rise-gift-card-buy-button"] *{color:#fff!important}
#TPASection_m206t43t [data-hook="rise-gift-card-expiration"],#TPASection_m206t43t [data-hook="rise-gift-card-expiration"] *{color:#6BE39A!important;font-weight:600}
`;

class KKGift extends HTMLElement {
  connectedCallback() {
    if (this._done) return; this._done = true;
    addStyle('kk-info-style', BASE_CSS); addStyle('kk-gift-style', GIFT_CSS); fullWidth(this);
    this.innerHTML = `<div class="kki gift">
<section class="top" aria-labelledby="kkg-h"><div class="wrap">
  <p class="eyebrow">Gift cards</p>
  <h1 id="kkg-h">Give them their <em>own Kreature</em></h1>
  <p class="lede">Not sure which Kreature, size or colours they’d pick? Let them choose. Our eGift cards are emailed straight to them – now or on the date you choose – and never expire.</p>
  <p class="gcur" hidden></p>
  <ol class="gsteps">
    <li>${svg('gift', 'ico')}<div><b>Pick an amount</b><span>From $25 up, or choose your own amount.</span></div></li>
    <li>${svg('mail', 'ico')}<div><b>Add a message</b><span>We email it to them with your note, now or on the day you pick.</span></div></li>
    <li>${svg('palette', 'ico')}<div><b>They choose</b><span>Any Kreature, size and colours. The card never expires.</span></div></li>
  </ol>
</div></section></div>`;
    const cur = this.querySelector('.gcur');
    const upd = () => { const c = currentCountry(); const show = !!c && currencyOf(c) !== SITE_CURRENCY;
      cur.hidden = !show; cur.textContent = show ? 'Gift card amounts are in Australian dollars (AUD), and that’s what your card is charged in.' : ''; };
    onCountry(upd); upd();
  }
}
if (!customElements.get('kk-gift')) customElements.define('kk-gift', KKGift);

// ---------------------------------------------------------------- Why Kinky Kreatures
const ASSET_BASE = (() => { const sc = document.querySelector('script[src*="/dist/kk-site"]'); const src = (sc && sc.src) || (document.currentScript && document.currentScript.src) || '';
  return /\/dist\/kk-site/.test(src) ? src.replace(/dist\/kk-site.*$/, '') : 'https://cdn.jsdelivr.net/gh/AusFlexDesigns/kinky-kreatures-3d@main/'; })();
const WHY = [
  ['palette', 'Make it yours', 'Choose the colour, size, density and base. Our toys are some of the most customisable you’ll find, so you get the Kreature that’s right for you.'],
  ['cube', 'See it in 3D and AR', 'Spin every Kreature in 3D and see it in your own room with augmented reality before you buy – with all the details you need to choose.'],
  ['shield', 'Certified body safe', 'Every Kreature is 100% platinum-cured silicone, certified skin safe and vegan, so you can play without worrying about your health.'],
  ['gem', 'Detail you can feel', 'Premium quality and some of the most detailed adult toys on the market – sculpted in-house and hand-poured to order.'],
  ['heart', 'Made by people who get it', 'Kinky Kreatures is run by people who understand and enjoy fantasy kink. Every Kreature is made for our community, by our community.'],
  ['vote', 'You choose what’s next', 'We care what you think. Vote on our website or tell us on social media which Kreatures you want to see next.'],
  ['truck', 'Discreet, reliable shipping', 'Plain, unmarked packaging, sent with Australia Post and DHL. We use eco-friendly packaging wherever we can and keep to strict hygiene standards.'],
  ['pin', 'Australian Made & Owned', 'Approved Australian Made, and made in Brisbane, Queensland. Prices are in AUD with no import fees for Aussies – and we ship worldwide.'],
  ['chat', 'Real help, fast', 'Quick replies, honest advice and a smooth checkout, so you can buy with confidence.'],
];
const WHY_CSS = `
kk-why{display:block}
.kki .stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:34px;max-width:900px}
.kki .stats div{padding:16px 18px;border-radius:18px;background:rgba(22,14,42,.75);border:1px solid var(--line)}
.kki .stats b{display:block;font-family:var(--h);font-weight:900;font-size:26px;line-height:1.1;color:#fff}
.kki .stats span{display:block;color:var(--soft);font-size:14px;margin-top:4px;line-height:1.35}
.kki .stats .star{color:#FFC64D;font-size:20px}
.kki .acts{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.kki .wgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:36px}
.kki .wcard{position:relative;border-radius:22px;padding:2px;background:linear-gradient(160deg,var(--line2),rgba(159,125,232,.08) 50%,var(--line2))}
.kki .wcard>div{height:100%;border-radius:20px;background:linear-gradient(180deg,var(--card2),var(--card));padding:24px 22px 26px}
.kki .wcard h3{margin:16px 0 8px;font-size:18px}
.kki .wcard p{margin:0;color:var(--text);font-size:16px}
.kki .wcard .aum{position:absolute;top:22px;right:22px;width:46px;height:auto}
.kki .cta{border-radius:26px;padding:clamp(28px,4vw,48px);background:linear-gradient(120deg,#2a1260,#4B23A1 55%,#6a2c9e);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px}
.kki .cta p{margin:10px 0 0;color:#eee6ff;max-width:56ch}
.kki .cta .acts{margin:0}
.kki .cta .btn{background:#fff;color:#2a1260}.kki .cta .btn:hover{background:#efe8ff}
.kki .cta .btn.ghost{background:transparent;color:#fff;border-color:rgba(255,255,255,.6)}
@media (max-width:900px){.kki .wgrid{grid-template-columns:repeat(2,minmax(0,1fr))}.kki .stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.kki{font-size:16px}.kki .lede{font-size:16px}.kki .wgrid{grid-template-columns:minmax(0,1fr);gap:14px}.kki .stats b{font-size:19px}.kki .stats div{padding:14px}.kki .acts .btn,.kki .cta .acts{width:100%}}
`;
class KKWhy extends HTMLElement {
  connectedCallback() {
    if (this._done) return; this._done = true;
    addStyle('kk-info-style', BASE_CSS); addStyle('kk-why-style', WHY_CSS); fullWidth(this);
    this.innerHTML = `<div class="kki">
<section class="top" aria-labelledby="kkw-h"><div class="wrap">
  <p class="eyebrow">Our story</p>
  <h1 id="kkw-h">Why Kinky <em>Kreatures?</em></h1>
  <p class="lede">We’re an indie fantasy toy maker in Brisbane, Queensland, and Australia’s only Australian Made Certified adult toy company. Every Kreature is designed in-house and hand-poured to order – cute, fun and playful enough to sit on any bedroom shelf, and only recognisable to those already in the community.</p>
  <p class="lede">Our goal is simple: help you express your inner Kreature, and build a community where like-minded people feel they belong.</p>
  <div class="stats">
    <div><b>4.9 <span class="star" style="display:inline">★</span></b><span>from 97 reviews</span></div>
    <div><b>2–5 days</b><span>made to order and shipped</span></div>
    <div><b>100%</b><span>platinum silicone, body safe</span></div>
    <div><b>Worldwide</b><span>discreet shipping</span></div>
  </div>
  <div class="acts"><a class="btn" href="/shop-kinky-kreatures">Shop the Kreatures</a><a class="btn ghost" href="/body-safe-certified">Body safe certified</a></div>
</div></section>
<section class="band" aria-labelledby="kkw-g"><div class="wrap">
  <p class="eyebrow">Nine reasons</p><h2 id="kkw-g">Why our community chooses us</h2>
  <div class="wgrid">${WHY.map(([ic, t, d]) => `<article class="wcard"><div>${svg(ic, 'ico')}${ic === 'pin' ? `<img class="aum" src="${ASSET_BASE}assets/home/img/australian-made.webp" alt="Australian Made logo" width="400" height="358" loading="lazy">` : ''}<h3>${t}</h3><p>${d}</p></div></article>`).join('')}</div>
</div></section>
<section class="band" style="padding-top:0" aria-label="Support"><div class="wrap"><div class="cta">
  <div><h2>Every order helps us create</h2><p>Supporting Kinky Kreatures lets an independent Australian maker bring new ideas to life. Tell us what you’d love to see next.</p></div>
  <div class="acts"><a class="btn" href="/shop-kinky-kreatures">Shop the Kreatures</a><a class="btn ghost" href="/blog">Vote for the next Kreature</a></div>
</div></div></section>
</div>`;
  }
}
if (!customElements.get('kk-why')) customElements.define('kk-why', KKWhy);

// ---------------------------------------------------------------- Blog
// <kk-blog> is the intro band on the blog feed. The Wix Blog widgets (feed and post pages) are restyled with the CSS below.
const BLOG_CSS = `
kk-blog{display:block}
[data-hook="feed-page-root"],[data-hook="post-page-root"]{--kkl:rgba(159,125,232,.42)}
[data-hook="feed-page-root"] nav[class*="blog-header"] a,[data-hook="post-page-root"] nav[class*="blog-header"] a{font-family:Montserrat,Arial,sans-serif!important;font-weight:800!important;font-size:13px!important;letter-spacing:.1em!important;text-transform:uppercase!important;color:#C9B4FF!important}
[data-hook="feed-page-root"] [data-hook="search-input"],[data-hook="post-page-root"] [data-hook="search-input"]{color:#C9B4FF!important}
[data-hook="feed-page-root"] [data-hook="item-container"]{border-radius:22px!important;overflow:hidden!important;outline:1.5px solid var(--kkl);outline-offset:-1.5px;background:linear-gradient(180deg,#160E2A,#0F0A1C)!important;transition:transform .2s,outline-color .2s,box-shadow .2s}
[data-hook="feed-page-root"] [data-hook="item-container"]:hover{transform:translateY(-3px);outline-color:#C9B4FF;box-shadow:0 18px 50px rgba(136,88,237,.25)}
[data-hook="feed-page-root"] [data-hook="post-list-item"]{background:transparent!important;border-color:transparent!important}
[data-hook="feed-page-root"] [data-hook="post-title"],[data-hook="feed-page-root"] [data-hook="post-title"] *{font-family:Montserrat,"Helvetica Neue",Arial,sans-serif!important;font-weight:800!important;letter-spacing:-.005em!important;line-height:1.15!important;color:#fff!important}
[data-hook="feed-page-root"] [data-hook="post-description"],[data-hook="feed-page-root"] [data-hook="post-description"] *{font-family:Assistant,Arial,sans-serif!important;color:#C8BFDB!important;font-size:16px!important;line-height:1.5!important}
[data-hook="feed-page-root"] [data-hook="user-name"],[data-hook="feed-page-root"] [data-hook="time-ago"],[data-hook="feed-page-root"] [data-hook="time-to-read"],[data-hook="post-page-root"] [data-hook="user-name"],[data-hook="post-page-root"] [data-hook="time-ago"],[data-hook="post-page-root"] [data-hook="time-to-read"]{font-family:Assistant,Arial,sans-serif!important;color:#C9B4FF!important}
[data-hook="feed-page-root"] [data-hook="post-stats"] *,[data-hook="post-page-root"] [data-hook="post-stats"] *{font-family:Assistant,Arial,sans-serif!important;color:#C8BFDB!important}
[data-hook="feed-page-root"] [data-hook="like-button"] svg,[data-hook="post-page-root"] [data-hook="like-button"] svg{color:#FF7AB6!important;fill:currentColor}
[data-hook="post-page-root"] article[data-hook="post"]{border-radius:26px!important;border:1.5px solid var(--kkl)!important;background:linear-gradient(180deg,#130C24,#0A0614 320px)!important}
[data-hook="post-page-root"] [data-hook="post-title"] h1,[data-hook="post-page-root"] [data-hook="post-title"] h1 *{font-family:Montserrat,"Helvetica Neue",Arial,sans-serif!important;font-weight:900!important;font-size:clamp(28px,3.6vw,42px)!important;line-height:1.08!important;letter-spacing:-.01em!important;color:#fff!important}
[data-hook="post-page-root"] [data-hook="post-description"] :is(p,li,span){font-family:Assistant,"Helvetica Neue",Arial,sans-serif!important;font-size:18px!important;line-height:1.6!important;color:#E4DDF3!important}
[data-hook="post-page-root"] [data-hook="post-description"] :is(strong,b){color:#fff!important}
[data-hook="post-page-root"] [data-hook="post-description"] :is(h2,h3,h4),[data-hook="post-page-root"] [data-hook="post-description"] :is(h2,h3,h4) *{font-family:Montserrat,Arial,sans-serif!important;font-weight:800!important;color:#fff!important}
[data-hook="post-page-root"] [data-hook="post-description"] a,[data-hook="post-page-root"] [data-hook="post-description"] a *{color:#C9B4FF!important}
[data-hook="post-page-root"] [data-hook="post-description"] li::marker{color:#C9B4FF}
[data-hook="post-page-root"] [data-hook="recent-posts"] h2,[data-hook="post-page-root"] [data-hook="recent-posts"] h2 *{font-family:Montserrat,Arial,sans-serif!important;font-weight:900!important;text-transform:uppercase;letter-spacing:.02em!important}
[data-hook="post-page-root"] [data-hook="recent-post-list-item"]{border-radius:18px!important;overflow:hidden!important;border:1.5px solid var(--kkl)!important;background:#0F0A1C!important}
[data-hook="post-page-root"] [data-hook="recent-post__title"],[data-hook="post-page-root"] [data-hook="recent-post__title"] *{font-family:Montserrat,Arial,sans-serif!important;font-weight:800!important;color:#fff!important}
/* phones: Wix's purple Blog/Post bar in the site style; cards get a dark photo overlay instead of the white wash */
:is([data-hook="feed-page-root"],[data-hook="post-page-root"]) .app-mobile > div > div > div.blog-button-background-color{background:#0F0A1C!important;border-bottom:1px solid rgba(159,125,232,.3)}
:is([data-hook="feed-page-root"],[data-hook="post-page-root"]) .app-mobile > div > div > div.blog-button-background-color p{font-family:Montserrat,Arial,sans-serif!important;font-weight:800!important;font-size:13px!important;letter-spacing:.1em!important;text-transform:uppercase!important;color:#C9B4FF!important}
:is([data-hook="feed-page-root"],[data-hook="post-page-root"]) .app-mobile > div > div > div.blog-button-background-color svg{color:#C9B4FF!important;fill:currentColor}
[data-hook="feed-page-root"] .app-mobile [data-hook="post-list-item"]{border-radius:18px!important;overflow:hidden!important;outline:1.5px solid var(--kkl);outline-offset:-1.5px;margin-bottom:6px}
[data-hook="feed-page-root"] .app-mobile .post-list-item-wrapper{background:linear-gradient(180deg,rgba(10,6,20,.25),rgba(10,6,20,.85))!important}
@media (max-width:640px){[data-hook="feed-page-root"] [data-hook="item-container"],[data-hook="post-page-root"] article[data-hook="post"]{border-radius:18px!important}}
`;
addStyle('kk-blog-style', BLOG_CSS);
const BLOG_HERO_CSS = `.kki.blog .top .wrap{padding-block:clamp(44px,6vw,80px) clamp(28px,4vw,48px)}
.kki .tags{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px;padding:0;list-style:none}
.kki .tags a{display:inline-flex;align-items:center;min-height:40px;padding:0 18px;border-radius:999px;border:1.5px solid var(--line2);font-family:var(--h);font-weight:800;font-size:13px;letter-spacing:.08em;text-transform:uppercase;text-decoration:none;color:#fff}
.kki .tags a:hover{border-color:var(--lav);background:rgba(136,88,237,.14)}
@media (max-width:640px){.kki.blog .lede{font-size:16px}}`;
class KKBlog extends HTMLElement {
  connectedCallback() {
    if (this._done) return; this._done = true;
    addStyle('kk-info-style', BASE_CSS); addStyle('kk-blog-hero-style', BLOG_HERO_CSS); fullWidth(this);
    this.innerHTML = `<div class="kki blog">
<section class="top" aria-labelledby="kkb-h"><div class="wrap">
  <p class="eyebrow">News, drops &amp; guides</p>
  <h1 id="kkb-h">Fantasy sex <em>blog</em></h1>
  <p class="lede">New Kreature drops, collection launches and everything you need to know about fantasy silicone toys – straight from our Brisbane workshop.</p>
  <ul class="tags"><li><a href="/shop-kinky-kreatures">Shop the Kreatures</a></li><li><a href="/silicone-toy-care">Toy care</a></li><li><a href="/body-safe-certified">Body safe</a></li></ul>
</div></section></div>`;
  }
}
if (!customElements.get('kk-blog')) customElements.define('kk-blog', KKBlog);

// ---------------------------------------------------------------- Share your Kreature (/share-your-kreature)
// Reddit review reward. The page code (velo/pages/share.js) listens for "kk-share" events
// ({ action: 'submit' | 'check', order, email, link }) and answers with the "share-result" attribute (JSON).
const SHARE_PCT = 25;
const SHARE_FLAIR = `Review – got ${SHARE_PCT}% off`; // must match the post flair on r/KinkyKreaturesAU
const SHARE_CSS = `
kk-share{display:block}
.kki .ssteps{list-style:none;margin:30px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;counter-reset:s}
.kki .ssteps li{display:flex;gap:14px;align-items:flex-start;padding:18px;border-radius:18px;background:rgba(22,14,42,.75);border:1px solid var(--line)}
.kki .ssteps b{display:block;font-family:var(--h);font-weight:800;font-size:15px;text-transform:uppercase;letter-spacing:.03em;color:#fff;margin-bottom:4px}
.kki .ssteps span{color:var(--soft);font-size:15px;line-height:1.45}
.kki .ssteps .ico{width:44px;height:44px;padding:10px;border-radius:14px}
.kki .sgrid{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:28px;align-items:start}
.kki .card{padding:clamp(20px,3vw,32px);border-radius:22px;background:var(--card);border:1px solid var(--line)}
.kki .card h2{font-size:clamp(24px,2.6vw,32px);margin-bottom:8px}
.kki .card p.sub{color:var(--soft);margin:0 0 18px;font-size:16px}
.kki .fld{display:block;margin:0 0 14px}
.kki .fld>span{display:block;font-family:var(--h);font-weight:700;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--lav);margin:0 0 6px}
.kki .fld input[type=text],.kki .fld input[type=email],.kki .fld input[type=url]{width:100%;min-height:50px;padding:0 16px;border-radius:12px;border:1.5px solid var(--line2);background:#0B0716;color:#fff;font:16px Assistant,Arial,sans-serif}
.kki .fld input:focus{outline:none;border-color:var(--lav);box-shadow:0 0 0 3px rgba(201,180,255,.25)}
.kki .fld small{display:block;color:var(--soft);font-size:13.5px;margin-top:6px}
.kki .tick{display:flex;gap:12px;align-items:flex-start;margin:6px 0 18px;color:var(--text);font-size:15px;line-height:1.45;cursor:pointer}
.kki .tick input{width:22px;height:22px;flex:none;margin:1px 0 0;accent-color:#8858ED}
.kki .disc{margin:8px 0 0;padding:12px 14px;border-radius:12px;background:rgba(136,88,237,.12);border:1px dashed var(--line2);color:#fff;font-size:15px}
.kki .msg{margin:16px 0 0;padding:14px 16px;border-radius:14px;font-size:15.5px;line-height:1.5}
.kki .msg[hidden]{display:none}
.kki .msg.ok{background:rgba(107,227,154,.12);border:1px solid rgba(107,227,154,.45);color:#d9ffe7}
.kki .msg.err{background:rgba(255,122,182,.12);border:1px solid rgba(255,122,182,.45);color:#ffe0ee}
.kki .msg .code{display:inline-block;margin:8px 0 4px;padding:8px 14px;border-radius:10px;background:#0B0716;border:1.5px solid var(--green);font-family:var(--h);font-weight:900;font-size:22px;letter-spacing:.08em;color:#fff;user-select:all}
.kki .btn[disabled]{opacity:.6;pointer-events:none}
.kki .fine{color:var(--soft);font-size:14.5px;line-height:1.55;margin:0;padding-left:20px}
.kki .fine li{margin:0 0 6px}
.kki .reddit{color:var(--lav);font-weight:700}
.kki .fld .opt{font-style:normal;font-weight:500;opacity:.7;text-transform:none;letter-spacing:0}
.kki .help{margin:18px 0 0;padding:14px 16px;border-radius:14px;background:rgba(136,88,237,.1);border:1px solid var(--line);font-size:15px;line-height:1.5;color:var(--text)}
.kki .help a,.kki .msg a{color:var(--lav);font-weight:700}
@media (max-width:900px){.kki .sgrid{grid-template-columns:minmax(0,1fr)}.kki .ssteps{grid-template-columns:minmax(0,1fr)}}
@media (max-width:640px){.kki .ssteps{gap:8px;margin-top:20px}.kki .ssteps li{padding:12px 14px;gap:12px}.kki .ssteps .ico{width:36px;height:36px;padding:8px;border-radius:11px}}
`;
const SHARE_ERR = {
  missing: 'Please fill in your email and the link to your post.',
  link: 'That link doesn’t look like a post on r/KinkyKreaturesAU. Copy the link from your post (it should contain reddit.com/r/KinkyKreaturesAU).',
  order: 'We couldn’t match that order number and email. Check the number in your order confirmation (like 11153), or leave it blank and we’ll find your order from your email.',
  noemail: 'We couldn’t find a paid order with that email. Try the email on your order confirmation, or <a href="mailto:contact@kinkykreatures.au?subject=Review%20reward%20–%20can’t%20find%20my%20order">email us</a> with your name, the email you think you used and the link to your post – we’ll track it down.',
  unpaid: 'That order isn’t paid yet, or was cancelled. Email contact@kinkykreatures.au if that doesn’t sound right.',
  none: 'We couldn’t find a claim for that email (and order number, if you added one).',
  error: 'Something went wrong on our side. Please try again, or email contact@kinkykreatures.au.',
};
const shareEsc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

class KKShare extends HTMLElement {
  static get observedAttributes() { return ['share-result']; }
  attributeChangedCallback(name, o, v) {
    if (name !== 'share-result' || !v || !this._wait) return;
    let r; try { r = JSON.parse(v); } catch (e) { r = { ok: false, reason: 'error' }; }
    const done = this._wait; this._wait = null; done(r);
  }
  _ask(detail) {
    return new Promise((res) => {
      this._wait = res;
      this.dispatchEvent(new CustomEvent('kk-share', { detail, bubbles: true }));
      setTimeout(() => { if (this._wait === res) { this._wait = null; res({ ok: false, reason: 'error' }); } }, 20000);
    });
  }
  _show(box, cls, html) { box.className = 'msg ' + cls; box.innerHTML = html; box.hidden = false; box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  _status(r) {
    if (r.status === 'approved' && r.code) return `<b>Approved – thanks for sharing!</b> Here’s your code for ${SHARE_PCT}% off one item:<br><span class="code">${shareEsc(r.code)}</span><br>Enter it at checkout${r.expires ? ' before ' + shareEsc(r.expires) : ''}. We’ve emailed it to you too.`;
    if (r.status === 'rejected') return '<b>This claim wasn’t approved.</b> Email contact@kinkykreatures.au if you have any questions.';
    return '<b>Got it – your claim is in' + (r.order ? ' for order ' + shareEsc(r.order) : '') + '.</b> We’ll check your post (usually within 2–3 business days) and email your code. You can come back here any time to check.';
  }
  connectedCallback() {
    if (this._done) return; this._done = true;
    addStyle('kk-info-style', BASE_CSS); addStyle('kk-share-style', SHARE_CSS); fullWidth(this);
    const sub = 'https://www.reddit.com/r/KinkyKreaturesAU/';
    this.innerHTML = `<div class="kki share">
<section class="top" aria-labelledby="kks-h"><div class="wrap">
  <p class="eyebrow">Share your Kreature</p>
  <h1 id="kks-h">Post an honest review, get <em>${SHARE_PCT}% off</em></h1>
  <p class="lede">Tell the community what you really think of your Kreature on <a class="reddit" href="${sub}" target="_blank" rel="noopener">r/KinkyKreaturesAU</a> – love it, hate it or somewhere in between – and we’ll send you a one-off code for ${SHARE_PCT}% off one item on your next order.</p>
  <ol class="ssteps">
    <li>${svg('chat', 'ico')}<div><b>Post your review</b><span>Share your honest thoughts on <a class="reddit" href="${sub}" target="_blank" rel="noopener">r/KinkyKreaturesAU</a>. Name your Kreature in the post – photos are welcome too.</span></div></li>
    <li>${svg('shield', 'ico')}<div><b>Pick the reward flair</b><span>Pick the ‘${SHARE_FLAIR}’ flair on your post, so readers know you got a reward.</span></div></li>
    <li>${svg('gift', 'ico')}<div><b>Send us the link</b><span>Fill in the form below. Once we’ve checked it, your code arrives by email.</span></div></li>
  </ol>
</div></section>
<section class="band"><div class="wrap sgrid">
  <form class="card" id="kks-form" novalidate>
    <h2>Claim your reward</h2>
    <p class="sub">One reward per order. Your review can be positive or negative – the reward is the same.</p>
    <label class="fld"><span>Order number <i class="opt">(optional)</i></span><input type="text" name="order" inputmode="numeric" autocomplete="off" placeholder="e.g. 11153"><small>It’s in your order confirmation email. Can’t find it? Leave it blank and we’ll find your order from your email.</small></label>
    <label class="fld"><span>Email you ordered with</span><input type="email" name="email" autocomplete="email" required><small>The email on your order confirmation, not your Reddit email.</small></label>
    <label class="fld"><span>Link to your Reddit post</span><input type="url" name="link" placeholder="https://www.reddit.com/r/KinkyKreaturesAU/comments/…" required></label>
    <label class="tick"><input type="checkbox" name="disclosed" required><span>My post has the review reward flair, and it’s my honest opinion.</span></label>
    <button class="btn" type="submit">Claim my ${SHARE_PCT}% off</button>
    <div class="msg" hidden role="status" aria-live="polite"></div>
    <p class="help"><b>Can’t find your order or not sure which email you used?</b> Email <a href="mailto:contact@kinkykreatures.au?subject=Review%20reward%20–%20can’t%20find%20my%20order">contact@kinkykreatures.au</a> with your name, the email you placed the order with and the link to your post, and we’ll track it down for you.</p>
  </form>
  <div>
    <form class="card" id="kks-check" novalidate>
      <h2>Already claimed?</h2>
      <p class="sub">Check your claim and see your code once it’s approved.</p>
      <label class="fld"><span>Order number <i class="opt">(optional)</i></span><input type="text" name="order" inputmode="numeric" autocomplete="off"></label>
      <label class="fld"><span>Email you ordered with</span><input type="email" name="email" autocomplete="email" required><small>The email on your order confirmation, not your Reddit email.</small></label>
      <button class="btn ghost" type="submit">Check my claim</button>
      <div class="msg" hidden role="status" aria-live="polite"></div>
    </form>
    <div class="card" style="margin-top:20px">
      <h3 style="margin-bottom:12px">How to add the flair</h3>
      <p class="sub" style="margin:0 0 10px">When you create your post on r/KinkyKreaturesAU, tap <b>Add flair</b> (or <b>Flair</b>) and pick:</p>
      <p class="disc">${SHARE_FLAIR}</p>
    </div>
  </div>
</div></section>
<section class="band" style="padding-top:0"><div class="wrap">
  <h3 style="margin-bottom:14px">The fine print</h3>
  <ul class="fine">
    <li>The reward is the same whether your review is positive, negative or mixed. We never decline a review because of what it says about us.</li>
    <li>Your post must be on r/KinkyKreaturesAU, be about a Kreature you bought from us, be written by you, and have the ‘${SHARE_FLAIR}’ flair.</li>
    <li>One reward per paid order. We may decline posts that are spam, copied, or not a review of the toy.</li>
    <li>The code is ${SHARE_PCT}% off one item (the lowest-priced item in your cart), single use, valid for 90 days, and can’t be combined with other codes.</li>
  </ul>
</div></section></div>`;
    const wire = (formSel, action, onOk) => {
      const f = this.querySelector(formSel); const box = f.querySelector('.msg'); const btn = f.querySelector('button');
      f.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const d = { action, order: f.order.value.trim(), email: f.email.value.trim() };
        if (f.link) d.link = f.link.value.trim();
        if (!d.email || (f.link && !d.link)) return this._show(box, 'err', f.link ? SHARE_ERR.missing : 'Please fill in your email.');
        if (f.disclosed && !f.disclosed.checked) return this._show(box, 'err', 'Please tick the box to confirm your post has the review reward flair.');
        btn.disabled = true;
        const r = await this._ask(d);
        btn.disabled = false;
        if (r && r.ok) onOk(f, box, r); else this._show(box, 'err', SHARE_ERR[(r && r.reason) || 'error'] || SHARE_ERR.error);
      });
    };
    wire('#kks-form', 'submit', (f, box, r) => {
      if (r.reason !== 'already') { this._show(box, 'ok', this._status(r)); f.reset(); return; }
      const more = r.status === 'approved' && r.code ? this._status(r)
        : r.status === 'rejected' ? 'It wasn’t approved – email contact@kinkykreatures.au if you have any questions.'
        : 'We’re still checking your post and will email your code soon.';
      this._show(box, r.status === 'rejected' ? 'err' : 'ok', '<b>You’ve already claimed for this order.</b><br>' + more);
    });
    wire('#kks-check', 'check', (f, box, r) => this._show(box, r.status === 'rejected' ? 'err' : 'ok', this._status(r)));
  }
}
if (!customElements.get('kk-share')) customElements.define('kk-share', KKShare);

export { addStyle, fullWidth, svg, BASE_CSS };
