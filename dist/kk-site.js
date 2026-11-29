(()=>{var w="kk.shipTo",c="kk:shipto";var T="AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" "),k=["AU","US","NZ","GB","CA"],l;function s(e){if(!l)try{l=new Intl.DisplayNames(["en"],{type:"region"})}catch{l={of:r=>r}}try{return l.of(e)||e}catch{return e}}function x(){try{let e=JSON.parse(localStorage.getItem(w)||"null");return e&&/^[A-Z]{2}$/.test(e.c)?e.c:null}catch{return null}}function _(e){if(e=String(e||"").toUpperCase(),!/^[A-Z]{2}$/.test(e))return;let t=x();try{localStorage.setItem(w,JSON.stringify({c:e,t:Date.now()}))}catch{}window.__kkShipTo=e,t!==e&&window.dispatchEvent(new CustomEvent(c,{detail:{country:e,previous:t}}))}var a=()=>x()||window.__kkShipTo||null;function y(e){let t=r=>e(r.detail.country,r.detail.previous);return window.addEventListener(c,t),()=>window.removeEventListener(c,t)}async function B(){let e=[()=>fetch("https://api.country.is/").then(t=>t.json()).then(t=>t.country),()=>fetch("https://get.geojs.io/v1/ip/country.json").then(t=>t.json()).then(t=>t.country)];for(let t of e)try{let r=await Promise.race([t(),new Promise((i,o)=>setTimeout(()=>o(new Error("slow")),2500))]);if(/^[A-Z]{2}$/i.test(r||""))return r.toUpperCase()}catch{}return"AU"}var F=`
.kkst-back{position:fixed;inset:0;z-index:2147483000;background:rgba(6,3,12,.72);display:flex;align-items:center;justify-content:center;padding:18px;backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
.kkst-card{width:100%;max-width:420px;background:#0F0A1C;color:#E4DDF3;border:1px solid rgba(159,125,232,.45);border-radius:20px;padding:26px 24px 22px;box-shadow:0 24px 70px rgba(0,0,0,.55);font:400 15px/1.5 Montserrat,Arial,sans-serif}
.kkst-card h2{margin:0 0 6px;font:800 22px/1.2 Montserrat,Arial,sans-serif;color:#fff;letter-spacing:.01em}
.kkst-card p{margin:0 0 16px;color:#C8BFDB}
.kkst-card label{display:block;font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#C9B4FF;margin-bottom:6px}
.kkst-card select{width:100%;box-sizing:border-box;height:48px;border-radius:12px;border:1px solid rgba(159,125,232,.45);background:#060506;color:#fff;font:600 16px Montserrat,Arial,sans-serif;padding:0 12px;appearance:auto}
.kkst-card button{margin-top:16px;width:100%;height:50px;border:0;border-radius:14px;background:#8858ED;color:#fff;font:800 15px Montserrat,Arial,sans-serif;letter-spacing:.06em;cursor:pointer}
.kkst-card button:focus-visible,.kkst-card select:focus-visible{outline:3px solid #FF9CC8;outline-offset:2px}
.kkst-card small{display:block;margin-top:12px;color:#B9B0CC;font-size:12px;text-align:center}
`;function L(){if(document.getElementById("kkst-css"))return;let e=document.createElement("style");e.id="kkst-css",e.textContent=F,document.head.appendChild(e)}function d(){return window.__kkShipToOpen||(L(),window.__kkShipToOpen=new Promise(e=>{let t=a(),r=k.concat(T.filter(n=>!k.includes(n)).sort((n,p)=>s(n).localeCompare(s(p)))),i=document.createElement("div");i.className="kkst-back",i.innerHTML=`<div class="kkst-card" role="dialog" aria-modal="true" aria-labelledby="kkst-h">
      <h2 id="kkst-h">Where are we shipping to?</h2>
      <p>So we can show you the right prices for your country.</p>
      <label for="kkst-sel">Country</label>
      <select id="kkst-sel">${r.map((n,p)=>`${p===k.length?"<option disabled>\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500</option>":""}<option value="${n}">${s(n)}</option>`).join("")}</select>
      <button type="button">CONTINUE</button>
      <small>You can change this any time from the top of the page.</small>
    </div>`;let o=i.querySelector("select");o.value=t||"AU",t||B().then(n=>{o.dataset.touched||(o.value=n)}),o.addEventListener("change",()=>{o.dataset.touched="1"});let g=()=>{_(o.value),i.remove(),document.removeEventListener("keydown",m),window.__kkShipToOpen=null,e(o.value)},m=n=>{n.key==="Escape"&&g()};i.querySelector("button").addEventListener("click",g),document.addEventListener("keydown",m),document.body.appendChild(i),setTimeout(()=>o.focus(),50)})),window.__kkShipToOpen}function b(){let e=a();return e?Promise.resolve(e):d()}var N=`
kk-ship-to{display:inline-flex;align-items:center}
.kkst-chip{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 13px;border-radius:999px;cursor:pointer;font:600 13px/1 Montserrat,Arial,sans-serif;white-space:nowrap;
  background:rgba(136,88,237,.16);color:#E4DDF3;border:1px solid rgba(159,125,232,.45)}
.kkst-chip b{font-weight:800;color:#fff}
.kkst-chip svg{flex:none}
.kkst-chip:hover{background:rgba(136,88,237,.3)}
.kkst-chip:focus-visible{outline:3px solid #FF9CC8;outline-offset:2px}
kk-ship-to[theme="light"] .kkst-chip{background:#fff;color:#2A2140;border-color:#CFC4EA}
kk-ship-to[theme="light"] .kkst-chip b{color:#0F0A1C}
.kkst-short{display:none}
@media (max-width:640px){.kkst-long{display:none}.kkst-short{display:inline}}
kk-ship-to[compact] .kkst-long{display:none}kk-ship-to[compact] .kkst-short{display:inline}
kk-ship-to[compact] .kkst-chip{height:32px;padding:0 10px;border-radius:10px;background:transparent;border-color:rgba(159,125,232,.45)}
`,R='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',K='<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',h=class extends HTMLElement{static get observedAttributes(){return["listening"]}connectedCallback(){if(!document.getElementById("kkst-chip-css")){let t=document.createElement("style");t.id="kkst-chip-css",t.textContent=N,document.head.appendChild(t)}this._render(),this._off||(this._off=y(()=>{this._render(),this._tell()})),b()}disconnectedCallback(){this._off&&this._off(),this._off=null}attributeChangedCallback(t,r,i){t==="listening"&&i&&this._tell()}_tell(){let t=a();t&&this.dispatchEvent(new CustomEvent("kk-ship-to",{bubbles:!0,detail:{country:t}}))}_render(){let t=a(),r=t?s(t):"Choose country";this.innerHTML=`<button type="button" class="kkst-chip" aria-label="Shipping to ${r}. Change country">${R}<span class="kkst-long">Shipping to <b>${r}</b></span><span class="kkst-short"><b>${t||"\u2014"}</b></span>${K}</button>`,this.firstElementChild.addEventListener("click",()=>d())}};customElements.get("kk-ship-to")||customElements.define("kk-ship-to",h);var v=`:is(kk-strip,kk-footer){--ink:#060506;--card:#0F0A1C;--card2:#160E2A;--deep:#120A22;--line:rgba(159,125,232,.24);--line2:rgba(159,125,232,.45);--lav:#C9B4FF;--soft:#C8BFDB;--text:#E4DDF3;--btn:#8858ED;--pink:#FF7AB6;--gold:#FFC64D;--green:#6BE39A;
  --h:Montserrat,"Helvetica Neue",Arial,sans-serif;color-scheme:dark}
:is(kk-strip,kk-footer){display:block;position:relative;box-sizing:border-box;color:#fff;font:17px/1.55 Assistant,"Helvetica Neue",Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}
:is(kk-strip,kk-footer) *{box-sizing:border-box;min-width:0}:is(kk-strip,kk-footer) img{display:block;max-width:100%}:is(kk-strip,kk-footer) a{color:inherit}
:is(kk-strip,kk-footer){--ink:#060506;--card:#0F0A1C;--card2:#160E2A;--deep:#120A22;--line:rgba(159,125,232,.24);--line2:rgba(159,125,232,.45);--lav:#C9B4FF;--soft:#C8BFDB;--text:#E4DDF3;--btn:#8858ED;--pink:#FF7AB6;--gold:#FFC64D;--green:#6BE39A;
  --h:Montserrat,"Helvetica Neue",Arial,sans-serif;color-scheme:dark}
:is(kk-strip,kk-footer) .wrap{max-width:1280px;margin:0 auto;padding:0 max(4vw,16px)}
:is(kk-strip,kk-footer) .sample{font-size:13px;color:var(--soft)}
:is(kk-strip,kk-footer) .strip{background:linear-gradient(90deg,#2a1260,#4B23A1 50%,#2a1260);font-size:14px;font-weight:600;color:#eee6ff}
:is(kk-strip,kk-footer) .strip .wrap{display:flex;justify-content:center;gap:28px;flex-wrap:wrap;padding-block:8px}
:is(kk-strip,kk-footer) .strip span{display:inline-flex;align-items:center;gap:8px;white-space:nowrap}
:is(kk-strip,kk-footer) .strip svg{width:16px;height:16px;color:var(--gold)}
:is(kk-strip,kk-footer) header.top .wrap{display:flex;align-items:center;gap:28px;min-height:72px}
:is(kk-strip,kk-footer) .soc{display:flex;gap:4px;flex-wrap:wrap}
:is(kk-strip,kk-footer) .soc a{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;color:#fff;background:rgba(255,255,255,.08);transition:background .15s,transform .15s}
:is(kk-strip,kk-footer) .soc a:hover{background:var(--btn);transform:translateY(-2px)}
:is(kk-strip,kk-footer) .soc svg{width:15px;height:15px}
:is(kk-strip,kk-footer) .soc.big{gap:8px;margin:2px 0 6px}
:is(kk-strip,kk-footer) .soc.big a{width:44px;height:44px}
:is(kk-strip,kk-footer) .soc.big svg{width:20px;height:20px}
:is(kk-strip,kk-footer) .follow{margin:18px 0 8px;font-family:var(--h);font-weight:800;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--lav)}
:is(kk-strip,kk-footer) .hero .wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);gap:clamp(24px,4vw,64px);align-items:center;padding-block:clamp(40px,6vw,80px)}
:is(kk-strip,kk-footer) .made .wrap{position:relative;z-index:1;padding-top:clamp(60px,9vw,130px)}
:is(kk-strip,kk-footer) .rev footer{margin-top:auto;display:flex;justify-content:space-between;gap:10px;font-size:14px;color:var(--soft);padding-top:8px;border-top:1px solid var(--line)}
:is(kk-strip,kk-footer) .rev footer a{color:var(--lav);font-weight:700;text-decoration:none}
:is(kk-strip,kk-footer) footer.site{border-top:1px solid var(--line);background:#09060f;padding:56px 0 30px}
:is(kk-strip,kk-footer) .fcols{display:grid;grid-template-columns:1.3fr repeat(3,minmax(0,1fr));gap:28px}
:is(kk-strip,kk-footer) .fcols h4{font-family:var(--h);font-weight:800;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--lav);margin:0 0 12px}
:is(kk-strip,kk-footer) .fcols ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
:is(kk-strip,kk-footer) .fcols a{text-decoration:none;color:var(--text)}
:is(kk-strip,kk-footer) .fcols a:hover{color:#fff}
:is(kk-strip,kk-footer) .mono{width:88px;margin-bottom:14px}
:is(kk-strip,kk-footer) .fine{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;padding-top:20px;font-size:14px;color:var(--soft)}
:is(kk-strip,kk-footer) .fline{position:relative;height:3px;border-radius:3px;background:#8858ED;margin-top:40px}
:is(kk-strip,kk-footer) .sleepy{position:absolute;right:3%;bottom:-2px;width:250px;height:auto;pointer-events:none;user-select:none}
@media (max-width:1100px){:is(kk-strip,kk-footer) .fline{margin-top:150px}
:is(kk-strip,kk-footer) .sleepy{width:220px;right:4%}}
@media (max-width:560px){:is(kk-strip,kk-footer) .fline{margin-top:120px}
:is(kk-strip,kk-footer) .sleepy{width:180px;right:2%}}
:is(kk-strip,kk-footer) .ausmade{display:inline-flex;gap:12px;align-items:center;padding:8px 16px 8px 8px;border-radius:12px;border:1px solid var(--line2);font-weight:700;font-size:14px;margin-top:16px}
:is(kk-strip,kk-footer) .aum{display:block;object-fit:contain;flex:none;filter:drop-shadow(0 3px 8px rgba(0,0,0,.35))}
:is(kk-strip,kk-footer) .trust .aum{width:46px;height:41px}
:is(kk-strip,kk-footer) .fact.au .aum{width:80px;height:72px}
:is(kk-strip,kk-footer) .ausmade .aum{width:54px;height:48px}
@media (max-width:980px){:is(kk-strip,kk-footer) .hero .wrap{grid-template-columns:minmax(0,1fr)}
:is(kk-strip,kk-footer) .fcols{grid-template-columns:repeat(2,minmax(0,1fr))}
:is(kk-strip,kk-footer) .brand .soc{display:none}}
@media (max-width:600px){:is(kk-strip,kk-footer) .strip .wrap{gap:4px 16px;font-size:13px}
:is(kk-strip,kk-footer) .strip span:nth-child(3){display:none}
:is(kk-strip,kk-footer) .fcols{grid-template-columns:minmax(0,1fr)}}
:is(kk-strip,kk-footer) .fine .legal{display:flex;gap:18px;flex-wrap:wrap}:is(kk-strip,kk-footer) .fine .legal a{text-decoration:none;color:var(--soft)}:is(kk-strip,kk-footer) .fine .legal a:hover{color:#fff}`,C=`<div class="strip" role="note">
  <div class="wrap">
    <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2l3 6.5 7 .6-5.3 4.6 1.7 6.9L12 17l-6.4 3.6 1.7-6.9L2 9.1l7-.6z"/></svg>4.9 from 97 reviews</span>
    <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>Made to order \xB7 ships in 2\u20135 business days</span>
    <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="7" width="16" height="12" rx="2"/><path d="M4 11h16"/></svg>Plain, unmarked packaging</span>
  </div>
</div>`,E=`<footer class="site" role="contentinfo">
  <div class="wrap">
    <div class="fcols">
      <div>
        <a href="https://www.kinkykreatures.au/" aria-label="Kinky Kreatures home"><img class="mono" src="__BASE__assets/home/img/monogram.webp" alt="Kinky Kreatures" width="88" height="88" loading="lazy"></a>
        <p class="sample" style="max-width:34ch">Fantasy adult toys, sculpted and hand-poured in Brisbane, Australia.</p>
        <p class="follow">Follow the Kreatures</p><div class="soc big"><a href="https://twitter.com/kinkykreatures" target="_blank" rel="noopener" aria-label="Kinky Kreatures on X (Twitter)" title="X (Twitter)"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.6 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.3-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.6 4.7H5.8z"/></svg></a><a href="https://www.tiktok.com/@kinkykreatures" target="_blank" rel="noopener" aria-label="Kinky Kreatures on TikTok" title="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 2h-3.4v13.4a2.9 2.9 0 11-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.4 6.4 0 106 6.3V8.6a8 8 0 004.6 1.5V6.7A4.6 4.6 0 0116.6 2z"/></svg></a><a href="https://www.instagram.com/kinkykreatures" target="_blank" rel="noopener" aria-label="Kinky Kreatures on Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor"/></svg></a><a href="https://www.reddit.com/r/KinkyKreatures/" target="_blank" rel="noopener" aria-label="Kinky Kreatures on Reddit" title="Reddit"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22 12.1a2.2 2.2 0 00-3.7-1.6 10.7 10.7 0 00-5.6-1.8l1-4.5 3.1.7a1.6 1.6 0 101.7-1.6 1.6 1.6 0 00-1.5 1l-3.5-.8a.4.4 0 00-.5.3l-1.1 5a10.8 10.8 0 00-5.7 1.7A2.2 2.2 0 103.8 14a4 4 0 000 .7c0 3.4 3.7 6.1 8.2 6.1s8.2-2.7 8.2-6.1a4 4 0 000-.7 2.2 2.2 0 001.8-1.9zM7.6 13.6a1.6 1.6 0 111.6 1.6 1.6 1.6 0 01-1.6-1.6zm8.9 4.2a5.7 5.7 0 01-4.5 1.4 5.7 5.7 0 01-4.5-1.4.4.4 0 01.6-.6 4.9 4.9 0 003.9 1.2 4.9 4.9 0 003.9-1.2.4.4 0 01.6.6zm-.4-2.6a1.6 1.6 0 111.6-1.6 1.6 1.6 0 01-1.6 1.6z"/></svg></a><a href="https://youtube.com/@kinkykreatures" target="_blank" rel="noopener" aria-label="Kinky Kreatures on YouTube" title="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22.5 7.2a2.8 2.8 0 00-2-2C18.8 4.7 12 4.7 12 4.7s-6.8 0-8.5.5a2.8 2.8 0 00-2 2A29 29 0 001 12a29 29 0 00.5 4.8 2.8 2.8 0 002 2c1.7.5 8.5.5 8.5.5s6.8 0 8.5-.5a2.8 2.8 0 002-2A29 29 0 0023 12a29 29 0 00-.5-4.8zM9.8 15.1V8.9l5.7 3.1z"/></svg></a><a href="https://www.etsy.com/shop/KinkyKreatures" target="_blank" rel="noopener" aria-label="Kinky Kreatures on Etsy shop" title="Etsy shop"><svg viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="19.5" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="21" fill="currentColor">E</text></svg></a></div>
        <span class="ausmade"><img class="aum" src="__BASE__assets/home/img/australian-made.webp" alt="Australian Made logo" width="400" height="358" loading="lazy">Australian Made &amp; Owned</span>
      </div>
      <div><h4>Shop</h4><ul><li><a href="https://www.kinkykreatures.au/shop-kinky-kreatures">All Kreatures</a></li><li><a href="https://www.kinkykreatures.au/fantasy-dildos">Dildos</a></li><li><a href="https://www.kinkykreatures.au/fantasy-masturbators">Masturbators</a></li><li><a href="https://www.kinkykreatures.au/fantasy-cock-knots">Cock knots</a></li><li><a href="https://www.kinkykreatures.au/sheaths">Sheaths</a></li><li><a href="https://www.kinkykreatures.au/fantasy-butt-plugs">Butt plugs</a></li><li><a href="https://www.kinkykreatures.au/fantasy-grinding-matts">Grinders</a></li><li><a href="https://www.kinkykreatures.au/fantasy-grinder-gloves">Grinder gloves</a></li><li><a href="https://www.kinkykreatures.au/kreature-merch">Merch</a></li></ul></div>
      <div><h4>Help</h4><ul><li><a href="https://www.kinkykreatures.au/silicone-toy-care">Toy care</a></li><li><a href="https://www.kinkykreatures.au/body-safe-certified">Body safe</a></li><li><a href="https://www.kinkykreatures.au/shipping-policy">Shipping</a></li><li><a href="https://www.kinkykreatures.au/refund-policy">Returns &amp; refunds</a></li><li><a href="https://www.kinkykreatures.au/why-kinky-kreatures">FAQ</a></li><li><a href="https://www.kinkykreatures.au/contact-us">Contact us</a></li></ul></div>
      <div><h4>Kinky Kreatures</h4><ul><li><a href="https://www.kinkykreatures.au/gift-card">Gift cards</a></li><li><a href="https://www.kinkykreatures.au/account/my-account">Affiliate program</a></li><li><a href="https://www.kinkykreatures.au/refer-friends">Refer friends</a></li><li><a href="https://www.kinkykreatures.au/kreature-toys-coming-soon">Coming soon</a></li><li><a href="https://www.kinkykreatures.au/why-kinky-kreatures">Why Kinky Kreatures</a></li></ul></div>
    </div>
    <div class="fline"><img class="sleepy" src="__BASE__assets/home/img/sleeping-dragon.gif" alt="A little dragon asleep on the footer" width="560" height="373" loading="lazy"></div>
    <div class="fine"><span>&copy; <span data-year>2026</span> Kinky Kreatures \xB7 18+ only</span><span class="legal"><a href="https://www.kinkykreatures.au/terms-and-conditions">Terms</a><a href="https://www.kinkykreatures.au/privacy-policy">Privacy</a><a href="https://www.kinkykreatures.au/cookies-policy">Cookies</a><a href="https://www.kinkykreatures.au/llms">AI / LLM info</a></span></div>
  </div>
</footer>`;var M=document.currentScript&&document.currentScript.src||"",D="v37",O=/\/dist\/kk-site(\.min)?\.js(\?.*)?$/.test(M)?M.replace(/dist\/kk-site(\.min)?\.js(\?.*)?$/,""):"https://cdn.jsdelivr.net/gh/AusFlexDesigns/kinky-kreatures-3d@"+D+"/";function S(){if(document.getElementById("kk-site-style"))return;if(!document.querySelector("link[data-kk-fonts]")){let t=document.createElement("link");t.rel="stylesheet",t.dataset.kkFonts="1",t.href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Assistant:wght@400;600;700&display=swap",document.head.appendChild(t)}let e=document.createElement("style");e.id="kk-site-style",e.textContent=v,document.head.appendChild(e)}function A(e){let t=()=>{let i=document.documentElement.clientWidth;e.style.width=i+"px",e.style.marginLeft="0px",e.style.marginLeft=-e.getBoundingClientRect().left+"px"},r=()=>{let i=e.parentElement;for(let o=0;i&&o<1&&!(/^(BODY|HTML|HEADER|FOOTER)$/.test(i.tagName)||/^SITE_(HEADER|FOOTER)$/.test(i.id));o++,i=i.parentElement)i.style.minHeight="0px"};t(),r(),window.addEventListener("resize",t),new ResizeObserver(t).observe(document.documentElement),setTimeout(()=>{t(),r()},1200)}var u=class extends HTMLElement{connectedCallback(){this._done||(this._done=!0,S(),this.innerHTML=C,A(this))}},f=class extends HTMLElement{connectedCallback(){if(this._done)return;this._done=!0,S(),this.innerHTML=E.split("__BASE__").join(O);let t=this.querySelector("[data-year]");t&&(t.textContent=String(new Date().getFullYear())),A(this)}};customElements.get("kk-strip")||customElements.define("kk-strip",u);customElements.get("kk-footer")||customElements.define("kk-footer",f);})();
