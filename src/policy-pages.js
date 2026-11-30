// Policy pages and Contact Us in the new site style.
// <kk-policy page="privacy">  a whole policy page (Terms, Privacy, Cookies, Returns, Shipping, Safe use). The wording lives
//                             in tools/policies.py (-> policies.gen.js), which also writes the server-rendered copy.
// <kk-contact>                the top of the Contact Us page (the Wix form below it is restyled with CSS).
import { addStyle, fullWidth, svg, BASE_CSS } from './info-pages.js';
import { POLICIES, POLICY_ORDER } from './policies.gen.js';

const NAV = { terms: 'Terms', privacy: 'Privacy', refund: 'Returns', shipping: 'Shipping', safe: 'Safe use', cookies: 'Cookies' };
const ICONS = {
  doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 11h7M9 15h7M9 19h4"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  back: '<path d="M4 12a8 8 0 1 0 2.3-5.6L4 8.7"/><path d="M4 4v4.7h4.7"/>',
  heart: '<path d="M12 20s-7.5-4.6-9.2-9.3C1.6 7.4 3.9 4.5 7 4.5c2 0 3.5 1.2 5 3 1.5-1.8 3-3 5-3 3.1 0 5.4 2.9 4.2 6.2C19.5 15.4 12 20 12 20z"/>',
  cookie: '<path d="M12 3a9 9 0 1 0 9 9 3 3 0 0 1-3-3 3 3 0 0 1-3-3 3 3 0 0 1-3-3z"/><circle cx="8.5" cy="11" r="1"/><circle cx="12" cy="15.5" r="1"/><circle cx="15.5" cy="12.5" r=".8"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
};
const ico = (k, cls = '') => ICONS[k] ? `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>` : svg(k, cls);
const PAGE_ICON = { terms: 'doc', privacy: 'lock', refund: 'back', shipping: 'truck', safe: 'heart', cookies: 'cookie' };

const POLICY_CSS = `
kk-policy,kk-contact{display:block}
.kki.pol .top .wrap{padding-block:clamp(44px,6vw,84px) clamp(32px,4vw,52px)}
.kki.pol .hico{width:56px;height:56px;padding:13px;border-radius:18px;background:rgba(136,88,237,.22);color:var(--lav);margin-bottom:18px}
.kki.pol .upd{display:inline-flex;align-items:center;gap:8px;margin-top:18px;padding:7px 14px;border-radius:999px;border:1px solid var(--line);color:var(--soft);font-size:14px}
.kki.pol .upd svg{width:16px;height:16px;color:var(--lav)}
.kki.pol .sum{display:flex;flex-wrap:wrap;gap:10px;margin:24px 0 0;padding:0;list-style:none}
.kki.pol .sum li{display:flex;align-items:center;gap:9px;padding:9px 16px 9px 10px;border-radius:999px;background:rgba(136,88,237,.14);border:1px solid var(--line);font-weight:600;color:var(--text);font-size:15px}
.kki.pol .sum svg{flex:none;width:24px;height:24px;padding:4px;border-radius:50%;background:rgba(107,227,154,.2);color:var(--green)}
.kki.pol .layout{display:grid;grid-template-columns:250px minmax(0,1fr);gap:clamp(28px,4vw,56px);align-items:start}
.kki.pol aside{position:sticky;top:24px;display:grid;gap:22px}
.kki.pol aside h4{margin:0 0 10px;font:800 12px/1 var(--h);letter-spacing:.14em;text-transform:uppercase;color:var(--lav)}
.kki.pol aside ol,.kki.pol aside ul{list-style:none;margin:0;padding:0;display:grid;gap:2px}
.kki.pol aside a{display:block;padding:7px 12px;border-radius:10px;color:var(--soft);text-decoration:none;font-size:15px;line-height:1.35;border-left:2px solid transparent}
.kki.pol aside a:hover{color:#fff;background:rgba(136,88,237,.12)}
.kki.pol aside a.on{color:#fff;background:rgba(136,88,237,.2);border-left-color:var(--lav);font-weight:700}
.kki.pol .doc{max-width:780px}
.kki.pol .sec{padding:30px 0;border-top:1px solid var(--line);scroll-margin-top:24px}
.kki.pol .sec:first-child{border-top:0;padding-top:0}
.kki.pol .sec h2{display:flex;align-items:center;gap:14px;font-size:clamp(20px,2.2vw,25px);font-weight:900;letter-spacing:.01em;margin:0 0 14px}
.kki.pol .sec h2 .n{flex:none;display:inline-grid;place-items:center;width:34px;height:34px;border-radius:11px;background:rgba(136,88,237,.22);color:var(--lav);font-size:14px;letter-spacing:0}
.kki.pol .sec p{margin:0 0 12px;color:var(--text)}
.kki.pol .sec p:last-child{margin-bottom:0}
.kki.pol .sec ul{margin:4px 0 14px;padding:0;list-style:none;display:grid;gap:10px}
.kki.pol .sec li{position:relative;padding-left:26px;color:var(--text)}
.kki.pol .sec li::before{content:"";position:absolute;left:4px;top:.62em;width:8px;height:8px;border-radius:50%;background:var(--lav);box-shadow:0 0 0 4px rgba(201,180,255,.15)}
.kki.pol .sec strong{color:#fff}
.kki.pol .sec a{color:var(--lav);font-weight:700;text-underline-offset:3px}
.kki.pol .note{margin:0 0 16px;padding:18px 20px 18px 56px;border-radius:18px;background:linear-gradient(160deg,rgba(136,88,237,.2),rgba(136,88,237,.06));border:1px solid var(--line2);color:#fff;font-size:16px;line-height:1.55;position:relative}
.kki.pol .note::before{content:"";position:absolute;left:18px;top:18px;width:24px;height:24px;background:var(--lav);-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z'/%3E%3Cpath d='M8.5 12l2.5 2.5 4.5-5'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z'/%3E%3Cpath d='M8.5 12l2.5 2.5 4.5-5'/%3E%3C/svg%3E") center/contain no-repeat}
.kki.pol .help{margin-top:34px;border-radius:24px;padding:clamp(22px,3vw,32px);background:linear-gradient(120deg,#2a1260,#4B23A1 55%,#6a2c9e);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px}
.kki.pol .help h3{font-size:22px;margin:0 0 6px}
.kki.pol .help p{margin:0;color:#EDE6FF}
.kki.pol .help .btn{background:#fff;color:#2a1260}
.kki.pol .help .btn:hover{background:#F1EBFF}
.kki .ptabs{display:none}
@media (max-width:900px){
 .kki.pol .layout{grid-template-columns:minmax(0,1fr)}
 .kki.pol aside{display:none}
 .kki .ptabs{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:22px -16px 0;padding:0 16px}
 .kki .ptabs::-webkit-scrollbar{display:none}
 .kki .ptabs a{flex:none;display:inline-flex;align-items:center;height:36px;padding:0 15px;border-radius:999px;border:1.5px solid var(--line2);font:800 12px/1 var(--h);letter-spacing:.08em;text-transform:uppercase;color:var(--text);text-decoration:none}
 .kki .ptabs a.on{background:var(--btn);border-color:var(--btn);color:#fff}
}
@media (max-width:640px){
 .kki.pol h1{font-size:40px}
 .kki.pol .lede{font-size:16px}
 .kki.pol .sum li{font-size:14px;padding:7px 13px 7px 8px}
 .kki.pol .sec{padding:24px 0}
 .kki.pol .sec p,.kki.pol .sec li{font-size:16px}
 .kki.pol .note{padding:16px 16px 16px 48px;font-size:15px}
 .kki.pol .note::before{left:15px;top:16px;width:22px;height:22px}
 .kki.pol .help .btn{width:100%}
}
`;

const pageFromPath = () => {
  const p = location.pathname.replace(/\/$/, '');
  return POLICY_ORDER.find((k) => POLICIES[k].path === p);
};

class KKPolicy extends HTMLElement {
  connectedCallback() {
    if (this._done) return; this._done = true;
    addStyle('kk-info-style', BASE_CSS); addStyle('kk-policy-style', POLICY_CSS); fullWidth(this);
    const key = this.getAttribute('page') || pageFromPath() || 'terms';
    const P = POLICIES[key];
    const id = (i) => `kkp-${key}-${i + 1}`;
    const others = POLICY_ORDER.map((k) => `<li><a href="${POLICIES[k].path}"${k === key ? ' class="on" aria-current="page"' : ''}>${NAV[k]}</a></li>`).join('');
    this.innerHTML = `<div class="kki pol">
<section class="top" aria-labelledby="kkp-h"><div class="wrap">
  ${ico(PAGE_ICON[key], 'hico')}
  <p class="eyebrow">${P.eyebrow}</p>
  <h1 id="kkp-h">${P.title}</h1>
  <p class="lede">${P.lede}</p>
  <ul class="sum">${P.summary.map((s) => `<li>${svg('check')}${s}</li>`).join('')}</ul>
  <p class="upd">${ico('clock')}Last updated ${P.updated}</p>
  <nav class="ptabs" aria-label="Policies">${POLICY_ORDER.map((k) => `<a href="${POLICIES[k].path}"${k === key ? ' class="on" aria-current="page"' : ''}>${NAV[k]}</a>`).join('')}</nav>
</div></section>
<section class="band"><div class="wrap layout">
  <aside>
    <nav aria-label="On this page"><h4>On this page</h4><ol>${P.sections.map((s, i) => `<li><a href="#${id(i)}">${s.h}</a></li>`).join('')}</ol></nav>
    <nav aria-label="Policies"><h4>Policies</h4><ul>${others}</ul></nav>
  </aside>
  <div class="doc">
    ${P.sections.map((s, i) => `<section class="sec" id="${id(i)}"><h2><span class="n">${i + 1}</span>${s.h}</h2>${s.html}</section>`).join('')}
    <div class="help"><div><h3>Still have a question?</h3><p>We’re a small team in Brisbane and we reply quickly.</p></div><a class="btn" href="/contact-us">Contact us</a></div>
  </div>
</div></section></div>`;
    // "On this page" links: scroll smoothly inside Wix (no hash navigation) and highlight the section in view.
    const links = [...this.querySelectorAll('aside ol a')];
    links.forEach((a) => a.addEventListener('click', (e) => {
      const t = this.querySelector(a.getAttribute('href')); if (!t) return;
      e.preventDefault(); window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });
    }));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((ents) => ents.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id));
      }), { rootMargin: '-20% 0px -70% 0px' });
      this.querySelectorAll('.sec').forEach((s) => io.observe(s));
    }
  }
}
if (!customElements.get('kk-policy')) customElements.define('kk-policy', KKPolicy);

// ---------------------------------------------------------------- Contact Us
const SOCIAL = [
  ['Instagram', 'https://www.instagram.com/kinkykreatures'], ['TikTok', 'https://www.tiktok.com/@kinkykreatures'],
  ['Reddit', 'https://www.reddit.com/r/KinkyKreaturesAU/'], ['X', 'https://twitter.com/kinkykreatures'], ['YouTube', 'https://youtube.com/@kinkykreatures'],
];
const CONTACT_CSS = `
.kki.contact .top .wrap{padding-block:clamp(44px,6vw,84px) clamp(32px,4vw,48px)}
.kki.contact .cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:30px}
.kki.contact .cards>div{padding:20px;border-radius:20px;background:rgba(22,14,42,.8);border:1px solid var(--line)}
.kki.contact .cards b{display:block;font:800 12px/1 var(--h);letter-spacing:.14em;text-transform:uppercase;color:var(--lav);margin:14px 0 8px}
.kki.contact .cards a,.kki.contact .cards span{color:#fff;font-weight:700;font-size:17px;text-decoration:none;word-break:break-word}
.kki.contact .cards a:hover{color:var(--lav)}
.kki.contact .cards .ico{width:44px;height:44px;padding:10px;border-radius:14px}
.kki.contact .cards small{display:block;color:var(--soft);font-size:14px;margin-top:6px;line-height:1.45}
.kki.contact .soc{display:flex;flex-wrap:wrap;gap:6px 14px}
.kki.contact .soc a{font-size:15px}
.kki.contact .quick{display:flex;flex-wrap:wrap;gap:10px;margin:22px 0 0;padding:0;list-style:none}
.kki.contact .quick a{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 16px;border-radius:999px;border:1.5px solid var(--line2);font:800 12.5px/1 var(--h);letter-spacing:.08em;text-transform:uppercase;text-decoration:none;color:#fff}
.kki.contact .quick a:hover{border-color:var(--lav);background:rgba(136,88,237,.14)}
.kki.contact .quick svg{width:16px;height:16px;color:var(--lav)}
.kki.contact .formhead{padding:clamp(36px,5vw,56px) 0 0;text-align:center}
.kki.contact .formhead p{color:var(--soft);margin:10px auto 0;max-width:52ch}
@media (max-width:900px){.kki.contact .cards{grid-template-columns:minmax(0,1fr)}}
@media (max-width:640px){.kki.contact h1{font-size:40px}.kki.contact .lede{font-size:16px}.kki.contact .cards>div{padding:16px;display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:14px;align-items:center}.kki.contact .cards .ico{grid-row:span 3}.kki.contact .cards b{margin:0 0 4px}.kki.contact .cards a,.kki.contact .cards span{font-size:15.5px}}
/* Wix form on the Contact page */
#comp-kvi28hml{border-radius:6px!important;background:#120B22!important;box-shadow:0 0 0 30px #120B22,0 0 0 31.5px rgba(159,125,232,.42),0 40px 90px rgba(136,88,237,.22)!important}
@media (max-width:640px){#comp-kvi28hml{box-shadow:0 0 0 16px #120B22,0 0 0 17.5px rgba(159,125,232,.42)!important}}
#comp-kvi28hml label,#comp-kvi28hml label *{font-family:Montserrat,"Helvetica Neue",Arial,sans-serif!important;font-weight:800!important;font-size:12px!important;letter-spacing:.1em!important;text-transform:uppercase!important;color:#C9B4FF!important}
#comp-kvi28hml :is(input,textarea){background:#0B0716!important;border:1.5px solid rgba(159,125,232,.45)!important;border-radius:12px!important;color:#fff!important;font:16px Assistant,"Helvetica Neue",Arial,sans-serif!important;box-shadow:none!important}
#comp-kvi28hml :is(input,textarea):focus{border-color:#C9B4FF!important;box-shadow:0 0 0 3px rgba(201,180,255,.25)!important;outline:none}
#comp-kvi28hnt3,#comp-kvi28hnt3 *{border-radius:999px!important}
#comp-kvi28hnt3 :is(button,a,div[role=button]){background:#8858ED!important;border:0!important;transition:background .15s,transform .15s}
#comp-kvi28hnt3 :is(button,a,div[role=button]):hover{background:#9a6cff!important;transform:translateY(-2px)}
#comp-kvi28hnt3 :is(span,p){font-family:Montserrat,"Helvetica Neue",Arial,sans-serif!important;font-weight:800!important;font-size:15px!important;letter-spacing:.06em!important;text-transform:uppercase!important;color:#fff!important}
#comp-kvi28hnr2,#comp-kvi28hnr2 *{color:#6BE39A!important;font-family:Assistant,Arial,sans-serif!important}
`;
class KKContact extends HTMLElement {
  connectedCallback() {
    if (this._done) return; this._done = true;
    addStyle('kk-info-style', BASE_CSS); addStyle('kk-policy-style', POLICY_CSS); addStyle('kk-contact-style', CONTACT_CSS); fullWidth(this);
    this.innerHTML = `<div class="kki contact">
<section class="top" aria-labelledby="kkc-h"><div class="wrap">
  <p class="eyebrow">Contact us</p>
  <h1 id="kkc-h">Need a <em>hand?</em></h1>
  <p class="lede">Questions about sizing, colours, an order or anything else? We’re a small team in Brisbane and real people answer every message – usually within one business day.</p>
  <div class="cards">
    <div>${svg('mail', 'ico')}<b>Email</b><a href="mailto:contact@kinkykreatures.au">contact@kinkykreatures.au</a><small>The quickest way to reach us. Add your order number if you have one.</small></div>
    <div>${ico('phone', 'ico')}<b>Phone</b><a href="tel:+61466064803">0466 064 803</a><small>Business hours, Brisbane time (AEST).</small></div>
    <div>${svg('chat', 'ico')}<b>Socials</b><span class="soc">${SOCIAL.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')}</span><small>Message us or join r/KinkyKreaturesAU.</small></div>
  </div>
  <ul class="quick">
    <li><a href="/account/my-orders">${ico('arrow')}Track my order</a></li>
    <li><a href="/shipping-policy">${ico('arrow')}Shipping</a></li>
    <li><a href="/refund-policy">${ico('arrow')}Returns &amp; faults</a></li>
    <li><a href="/silicone-toy-care">${ico('arrow')}Toy care</a></li>
  </ul>
</div></section>
<div class="wrap formhead"><h2>Send us a message</h2><p>Fill in the form and we’ll email you back.</p></div>
</div>`;
  }
}
if (!customElements.get('kk-contact')) customElements.define('kk-contact', KKContact);
