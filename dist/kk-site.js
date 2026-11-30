(()=>{var et="kk.shipTo",v="kk:shipto",vt=["US","PR","GU","VI","AS","MP","UM"],ot=e=>vt.includes(String(e||"").toUpperCase()),At="AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" "),R=["AU","US","NZ","GB","CA"],B;function w(e){if(!B)try{B=new Intl.DisplayNames(["en"],{type:"region"})}catch{B={of:o=>o}}try{return B.of(e)||e}catch{return e}}function it(){try{let e=JSON.parse(localStorage.getItem(et)||"null");return e&&/^[A-Z]{2}$/.test(e.c)?e.c:null}catch{return null}}function St(e){if(e=String(e||"").toUpperCase(),!/^[A-Z]{2}$/.test(e))return;let t=it();try{localStorage.setItem(et,JSON.stringify({c:e,t:Date.now()}))}catch{}window.__kkShipTo=e,t!==e&&window.dispatchEvent(new CustomEvent(v,{detail:{country:e,previous:t}}))}var k=()=>it()||window.__kkShipTo||null;function x(e){let t=o=>e(o.detail.country,o.detail.previous);return window.addEventListener(v,t),()=>window.removeEventListener(v,t)}var at="kk.age18";function rt(){try{if(localStorage.getItem(at))return!0}catch{}return/(?:^|;\s*)kk_age18=1/.test(document.cookie||"")||!!window.__kkAge18}function Ct(){window.__kkAge18=!0;try{localStorage.setItem(at,String(Date.now()))}catch{}try{document.cookie="kk_age18=1; max-age=34560000; path=/; SameSite=Lax; Secure"}catch{}}var Et=()=>/bot|crawl|spider|slurp|bingpreview|facebookexternalhit|lighthouse|headlesschrome|pagespeed/i.test(navigator.userAgent||"");async function Mt(){let e=[()=>fetch("https://api.country.is/").then(t=>t.json()).then(t=>t.country),()=>fetch("https://get.geojs.io/v1/ip/country.json").then(t=>t.json()).then(t=>t.country)];for(let t of e)try{let o=await Promise.race([t(),new Promise((i,a)=>setTimeout(()=>a(new Error("slow")),2500))]);if(/^[A-Z]{2}$/i.test(o||""))return o.toUpperCase()}catch{}return"AU"}var Tt=`
.kkst-back{position:fixed;inset:0;z-index:2147483000;background:rgba(6,3,12,.72);display:flex;align-items:center;justify-content:center;padding:18px;backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
.kkst-card{width:100%;max-width:420px;background:#0F0A1C;color:#E4DDF3;border:1px solid rgba(159,125,232,.45);border-radius:20px;padding:26px 24px 22px;box-shadow:0 24px 70px rgba(0,0,0,.55);font:400 15px/1.5 Montserrat,Arial,sans-serif}
.kkst-card h2{margin:0 0 6px;font:800 22px/1.2 Montserrat,Arial,sans-serif;color:#fff;letter-spacing:.01em}
.kkst-card p{margin:0 0 16px;color:#C8BFDB}
.kkst-card label{display:block;font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#C9B4FF;margin-bottom:6px}
.kkst-card select{width:100%;box-sizing:border-box;height:48px;border-radius:12px;border:1px solid rgba(159,125,232,.45);background:#060506;color:#fff;font:600 16px Montserrat,Arial,sans-serif;padding:0 12px;appearance:auto}
.kkst-card button{margin-top:16px;width:100%;height:50px;border:0;border-radius:14px;background:#8858ED;color:#fff;font:800 15px Montserrat,Arial,sans-serif;letter-spacing:.06em;cursor:pointer}
.kkst-card button:focus-visible,.kkst-card select:focus-visible{outline:3px solid #FF9CC8;outline-offset:2px}
.kkst-card small{display:block;margin-top:12px;color:#B9B0CC;font-size:12px;text-align:center}
.kkst-card small a{color:#C9B4FF}
.kkst-card .kkst-age{display:inline-block;margin:0 0 10px;padding:4px 10px;border-radius:999px;background:rgba(255,122,182,.16);border:1px solid rgba(255,122,182,.5);color:#FFB3D3;font:800 12px Montserrat,Arial,sans-serif;letter-spacing:.08em}
.kkst-card .kkst-no{display:block;margin:10px auto 0;background:none;border:0;color:#B9B0CC;font:600 13px Montserrat,Arial,sans-serif;text-decoration:underline;cursor:pointer;height:auto;width:auto;padding:4px}
`;function _t(){if(document.getElementById("kkst-css"))return;let e=document.createElement("style");e.id="kkst-css",e.textContent=Tt,document.head.appendChild(e)}function H(){return window.__kkShipToOpen||(_t(),window.__kkShipToOpen=new Promise(e=>{let t=k(),o=R.concat(At.filter(p=>!R.includes(p)).sort((p,f)=>w(p).localeCompare(w(f)))),i=document.createElement("div");i.className="kkst-back";let a=!rt();i.innerHTML=`<div class="kkst-card" role="dialog" aria-modal="true" aria-labelledby="kkst-h">
      ${a?`<span class="kkst-age">18+ ONLY</span>
      <h2 id="kkst-h">Welcome to Kinky Kreatures</h2>
      <p>This site is for adults. Please confirm you're 18 or older, and tell us where we're shipping to so we can show the right prices.</p>`:`<h2 id="kkst-h">Where are we shipping to?</h2>
      <p>So we can show you the right prices, in your currency.</p>`}
      <label for="kkst-sel">Country</label>
      <select id="kkst-sel">${o.map((p,f)=>`${f===R.length?"<option disabled>\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500</option>":""}<option value="${p}">${w(p)}</option>`).join("")}</select>
      <button type="button" class="kkst-go">${a?"I'M 18 OR OLDER \u2013 ENTER":"CONTINUE"}</button>
      ${a?`<button type="button" class="kkst-no">I'm under 18</button>
      <small>By entering you confirm you're 18 or older and accept our <a href="https://www.kinkykreatures.au/terms-and-conditions" target="_blank" rel="noopener">Terms &amp; Conditions</a>. Prices show in your currency as a guide; you're charged in AUD at checkout.</small>`:"<small>Prices show in your local currency as a guide; you're charged in AUD at checkout. You can change this any time from the top of the page.</small>"}
    </div>`;let r=i.querySelector("select");r.value=t||"AU",t||Mt().then(p=>{r.dataset.touched||(r.value=p)}),r.addEventListener("change",()=>{r.dataset.touched="1"});let s=()=>{a&&Ct(),St(r.value),i.remove(),document.removeEventListener("keydown",l),window.__kkShipToOpen=null,e(r.value)},l=p=>{p.key==="Escape"&&!a&&s()};i.querySelector(".kkst-go").addEventListener("click",s);let g=i.querySelector(".kkst-no");g&&g.addEventListener("click",()=>{location.href="https://www.google.com/"}),document.addEventListener("keydown",l),document.body.appendChild(i),setTimeout(()=>r.focus(),50)})),window.__kkShipToOpen}function st(){let e=k();return Et()?Promise.resolve(e||"AU"):e&&rt()?Promise.resolve(e):H()}var m="AUD",Dt=(()=>{let e={AED:"AE",AFN:"AF",ALL:"AL",AMD:"AM",AOA:"AO",ARS:"AR",AUD:"AU CC CX KI NF NR TV",AWG:"AW",AZN:"AZ",BAM:"BA",BBD:"BB",BDT:"BD",BGN:"BG",BHD:"BH",BIF:"BI",BMD:"BM",BND:"BN",BOB:"BO",BRL:"BR",BSD:"BS",BWP:"BW",BYN:"BY",BZD:"BZ",CAD:"CA",CDF:"CD",CHF:"CH LI",CLP:"CL",CNY:"CN",COP:"CO",CRC:"CR",CUP:"CU",CVE:"CV",CZK:"CZ",DJF:"DJ",DKK:"DK FO GL",DOP:"DO",DZD:"DZ",EGP:"EG",ERN:"ER",ETB:"ET",EUR:"AD AT AX BE BL CY DE EE ES FI FR GF GP GR HR IE IT LT LU LV MC ME MF MQ MT NL PM PT RE SI SK SM VA YT",FJD:"FJ",FKP:"FK",GBP:"GB GG IM JE",GEL:"GE",GHS:"GH",GIP:"GI",GMD:"GM",GNF:"GN",GTQ:"GT",GYD:"GY",HKD:"HK",HNL:"HN",HTG:"HT",HUF:"HU",IDR:"ID",ILS:"IL PS",INR:"BT IN",IQD:"IQ",IRR:"IR",ISK:"IS",JMD:"JM",JOD:"JO",JPY:"JP",KES:"KE",KGS:"KG",KHR:"KH",KMF:"KM",KPW:"KP",KRW:"KR",KWD:"KW",KYD:"KY",KZT:"KZ",LAK:"LA",LBP:"LB",LKR:"LK",LRD:"LR",LYD:"LY",MAD:"EH MA",MDL:"MD",MGA:"MG",MKD:"MK",MMK:"MM",MNT:"MN",MOP:"MO",MRU:"MR",MUR:"MU",MVR:"MV",MWK:"MW",MXN:"MX",MYR:"MY",MZN:"MZ",NGN:"NG",NIO:"NI",NOK:"NO SJ",NPR:"NP",NZD:"CK NU NZ PN TK",OMR:"OM",PAB:"PA",PEN:"PE",PGK:"PG",PHP:"PH",PKR:"PK",PLN:"PL",PYG:"PY",QAR:"QA",RON:"RO",RSD:"RS",RUB:"RU",RWF:"RW",SAR:"SA",SBD:"SB",SCR:"SC",SDG:"SD",SEK:"SE",SGD:"SG",SHP:"SH",SLE:"SL",SOS:"SO",SRD:"SR",SSP:"SS",STN:"ST",SYP:"SY",SZL:"SZ",THB:"TH",TJS:"TJ",TMT:"TM",TND:"TN",TOP:"TO",TRY:"TR",TTD:"TT",TWD:"TW",TZS:"TZ",UAH:"UA",UGX:"UG",USD:"AS BQ EC FM GU MH MP PR PW SV TC TL UM US VG VI ZW",UYU:"UY",UZS:"UZ",VES:"VE",VND:"VN",VUV:"VU",WST:"WS",XAF:"CF CG CM GA GQ TD",XCD:"AG AI DM GD KN LC MS VC",XCG:"CW SX",XOF:"BF BJ CI GW ML NE SN TG",XPF:"NC PF WF",YER:"YE",ZAR:"LS NA ZA",ZMW:"ZM"},t={};for(let[o,i]of Object.entries(e))i.split(" ").forEach(a=>{t[a]=o});return t})(),u=e=>Dt[String(e||"").toUpperCase()]||m,nt="kk.pricing",z="kk:pricing";function pt(){try{return JSON.parse(localStorage.getItem(nt)||"null")||{}}catch{return window.__kkPricing||{}}}function dt(e){let t=pt(),o={...t,...e,rates:{...t.rates||{},...e.rates||{}},t:Date.now()};window.__kkPricing=o;try{localStorage.setItem(nt,JSON.stringify(o))}catch{}window.dispatchEvent(new CustomEvent(z,{detail:o}))}var A=()=>window.__kkPricing||pt();function lt(e){let t=()=>e(A());return window.addEventListener(z,t),window.addEventListener(v,t),()=>{window.removeEventListener(z,t),window.removeEventListener(v,t)}}var Bt=new Set(["JPY","KRW","VND","IDR","CLP","ISK","HUF","TWD"]);function S(e,t,{cents:o=!0}={}){let i=Bt.has(t)||!o,a;try{a=new Intl.NumberFormat("en-AU",{style:"currency",currency:t,currencyDisplay:"narrowSymbol",minimumFractionDigits:i?0:2,maximumFractionDigits:i?0:2}).format(i?Math.round(e):e)}catch{a="$"+Number(e).toFixed(i?0:2)}return a.replace(/\.00(?!\d)/,"")}function F(){if(window.self===window.top||window.__kkSandboxFit)return;window.__kkSandboxFit=!0;let e=document.createElement("style");e.textContent="html,body{height:auto!important;min-height:0!important;margin:0}#wix-internal-id{min-height:0!important;align-items:flex-start!important}#wix-internal-id>*{flex:none!important;height:auto!important;min-height:0!important;align-self:flex-start!important}",(document.head||document.documentElement).appendChild(e);let t=()=>{let i=document.getElementById("wix-internal-id"),a=i&&i.firstElementChild;if(!a)return;a.style.paddingBottom="1px";let r=document.createComment("kk");a.appendChild(r),setTimeout(()=>{a.style.removeProperty("padding-bottom"),r.remove()},160)},o;window.addEventListener("resize",()=>{clearTimeout(o),o=setTimeout(t,400)}),[1500,4e3,9e3].forEach(i=>setTimeout(t,i))}F();var Ft=`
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
`,Lt='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',Pt='<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',O=class extends HTMLElement{static get observedAttributes(){return["listening","pricing","offer-cart","offer-result"]}connectedCallback(){if(!document.getElementById("kkst-chip-css")){let t=document.createElement("style");t.id="kkst-chip-css",t.textContent=Ft,document.head.appendChild(t)}this._render(),this._off||(this._off=x(()=>{this._render(),this._tell()})),this.style.minHeight="0px",window.self===window.top&&st()}disconnectedCallback(){this._off&&this._off(),this._off=null}attributeChangedCallback(t,o,i){if(t==="listening"&&i&&(this._tell(),setTimeout(()=>this._tell(),600),setTimeout(()=>this._tell(),2500)),t==="pricing"&&i)try{dt(JSON.parse(i))}catch{}if((t==="offer-cart"||t==="offer-result")&&i)try{let a=JSON.parse(i);t==="offer-cart"&&(window.__kkOfferCart=a),window.dispatchEvent(new CustomEvent(t==="offer-cart"?"kk:offer-cart":"kk:offer-result",{detail:a}))}catch{}}_tell(){let t=k();t&&this.dispatchEvent(new CustomEvent("kk-ship-to",{bubbles:!0,detail:{country:t,currency:u(t)}}))}_render(){let t=k(),o=t?w(t):"Choose country",i=t?u(t):"";this.innerHTML=`<button type="button" class="kkst-chip" aria-label="Shipping to ${o}${i?`, prices in ${i}`:""}. Change country">${Lt}<span class="kkst-long">Shipping to <b>${o}</b></span><span class="kkst-short"><b>${t||"\u2014"}</b>${t?`<span class="kkst-cur"> \xB7 ${u(t)}</span>`:""}</span>${Pt}</button>`,this.firstElementChild.addEventListener("click",()=>H())}};customElements.get("kk-ship-to")||customElements.define("kk-ship-to",O);var C=`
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
`,Nt={soap:'<path d="M7 11h10a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3z"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/><circle cx="17" cy="4" r="1.5"/><circle cx="20.5" cy="7" r="1"/>',towel:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 4a3 3 0 0 0-3 3v2h3"/><path d="M9 14h6M9 17h6"/>',boil:'<path d="M4 11h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M2 11h20"/><path d="M8 7c0-1.5 1.5-1.5 1.5-3M12 7c0-1.5 1.5-1.5 1.5-3M16 7c0-1.5 1.5-1.5 1.5-3"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',box:'<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',eye:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/><path d="M11 8v3l2 1.5"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',cross:'<path d="M6 6l12 12M18 6L6 18"/>',gift:'<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M3 13h18M12 9v12"/><path d="M12 9S9.5 3.5 7 5.5 9 9 12 9zm0 0s2.5-5.5 5-3.5S15 9 12 9z"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',infinity:'<path d="M7 9c-3 0-4 1.5-4 3s1 3 4 3 7-6 10-6 4 1.5 4 3-1 3-4 3-7-6-10-6z"/>',cube:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',gem:'<path d="M6 4h12l4 5-10 11L2 9z"/><path d="M2 9h20M9 4l3 16 3-16"/>',heart:'<path d="M12 20s-7.5-4.6-9.2-9.3C1.6 7.4 3.9 4.5 7 4.5c2 0 3.5 1.2 5 3 1.5-1.8 3-3 5-3 3.1 0 5.4 2.9 4.2 6.2C19.5 15.4 12 20 12 20z"/>',vote:'<path d="M4 20h16"/><rect x="6" y="4" width="12" height="12" rx="2"/><path d="M9 10l2 2 4-4"/>',truck:'<path d="M2 7h11v9H2zM13 10h4l4 3.5V16h-8z"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',palette:'<path d="M12 3a9 9 0 0 0 0 18c1.4 0 2-1 2-2s-1-1.5-1-2.5S14 15 15 15h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/>'},d=(e,t="")=>`<svg class="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Nt[e]}</svg>`;function h(e,t){if(document.getElementById(e))return;let o=document.createElement("style");o.id=e,o.textContent=t,document.head.appendChild(o)}function E(e){if(e.style.minHeight="0px",window.self!==window.top)return;let t=()=>{let o=document.documentElement.clientWidth;e.style.width=o+"px",e.style.marginLeft="0px",e.style.marginLeft=-e.getBoundingClientRect().left+"px"};t(),window.addEventListener("resize",t),new ResizeObserver(t).observe(document.documentElement),setTimeout(t,1200)}var Kt=[["soap","Cleaning","Wash your Kreature before and after every use with warm water and a mild soap. Skip harsh chemicals like alcohol or bleach \u2013 they can damage the surface of the silicone."],["towel","Drying","Dry it thoroughly with a soft, clean towel, or let it air-dry. Make sure all the moisture is gone so bacteria can\u2019t grow."],["boil","Disinfecting","Sharing with a partner? Disinfect before and after. Wash it with mild soap and water, then submerge it in boiling water for 3 minutes. Our platinum silicone handles the heat."],["drop","Lubricants","Always use a water-based lube. Silicone-based lubes can damage silicone toys and make them break down over time."],["box","Storage","Keep your Kreatures somewhere cool and dry \u2013 not in a plastic bag or airtight box, which traps moisture and can grow mould. They\u2019re UV stable, so sunlight won\u2019t discolour them, and they can be stored touching each other without bonding."],["eye","Inspect","Check your Kreatures regularly for wear. If you find a crack or tear, stop using that toy, as damaged silicone can cause discomfort or injury."]],Rt=["Warm water and mild soap, before and after use","Dry thoroughly with a clean towel","Boil for 3 minutes to disinfect","Water-based lube only","Store somewhere cool and dry"],zt=["Alcohol, bleach or other harsh chemicals","Silicone-based lube","Plastic bags or airtight boxes","Storing them touching other brands\u2019 toys \u2013 lower-quality silicone can melt onto them","Using a toy that\u2019s cracked or torn"],Ht=`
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
`,G=class extends HTMLElement{connectedCallback(){this._done||(this._done=!0,h("kk-info-style",C),h("kk-care-style",Ht),E(this),this.innerHTML=`<div class="kki">
<section class="top" aria-labelledby="kkc-h"><div class="wrap">
  <p class="eyebrow">Look after your Kreature</p>
  <h1 id="kkc-h">Silicone <em>toy care</em></h1>
  <p class="lede">Every Kreature is hand-poured in body-safe platinum silicone. Look after it properly and it will stay in excellent condition for years. Here\u2019s everything you need to know.</p>
  <ul class="pills"><li>${d("soap")}Warm water + mild soap</li><li>${d("boil")}Boil 3 min to disinfect</li><li>${d("drop")}Water-based lube only</li></ul>
</div></section>
<section class="band" aria-labelledby="kkc-g"><div class="wrap">
  <p class="eyebrow">The care guide</p><h2 id="kkc-g">Six simple habits</h2>
  <div class="cgrid">${Kt.map(([t,o,i],a)=>`<article class="ccard"><div><span class="n">0${a+1}</span>${d(t,"ico")}<h3>${o}</h3><p>${i}</p></div></article>`).join("")}</div>
</div></section>
<section class="band" style="padding-top:0" aria-labelledby="kkc-d"><div class="wrap">
  <p class="eyebrow">At a glance</p><h2 id="kkc-d">Do\u2019s and don\u2019ts</h2>
  <div class="dd">
    <div class="yes"><h3>${d("check","ico")}Do</h3><ul>${Rt.map(t=>`<li>${d("check")}${t}</li>`).join("")}</ul></div>
    <div class="no"><h3>${d("cross","ico")}Don\u2019t</h3><ul>${zt.map(t=>`<li>${d("cross")}${t}</li>`).join("")}</ul></div>
  </div>
</div></section>
<section class="band" style="padding-top:0" aria-label="Questions"><div class="wrap"><div class="cta">
  <div><h2>Got a question?</h2><p>Check our FAQ or get in touch \u2013 we\u2019re happy to help you look after your Kreature.</p></div>
  <div class="acts"><a class="btn" href="/#faq">Read the FAQ</a><a class="btn ghost" href="/contact-us">Contact us</a></div>
</div></div></section>
</div>`)}};customElements.get("kk-care")||customElements.define("kk-care",G);var Ot=`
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
`,U=class extends HTMLElement{connectedCallback(){if(this._done)return;this._done=!0,h("kk-info-style",C),h("kk-gift-style",Ot),E(this),this.innerHTML=`<div class="kki gift">
<section class="top" aria-labelledby="kkg-h"><div class="wrap">
  <p class="eyebrow">Gift cards</p>
  <h1 id="kkg-h">Give them their <em>own Kreature</em></h1>
  <p class="lede">Not sure which Kreature, size or colours they\u2019d pick? Let them choose. Our eGift cards are emailed straight to them \u2013 now or on the date you choose \u2013 and never expire.</p>
  <p class="gcur" hidden></p>
  <ol class="gsteps">
    <li>${d("gift","ico")}<div><b>Pick an amount</b><span>From $25 up, or choose your own amount.</span></div></li>
    <li>${d("mail","ico")}<div><b>Add a message</b><span>We email it to them with your note, now or on the day you pick.</span></div></li>
    <li>${d("palette","ico")}<div><b>They choose</b><span>Any Kreature, size and colours. The card never expires.</span></div></li>
  </ol>
</div></section></div>`;let t=this.querySelector(".gcur"),o=()=>{let i=k(),a=!!i&&u(i)!==m;t.hidden=!a,t.textContent=a?"Gift card amounts are in Australian dollars (AUD), and that\u2019s what your card is charged in.":""};x(o),o()}};customElements.get("kk-gift")||customElements.define("kk-gift",U);var It=(()=>{let e=document.querySelector('script[src*="/dist/kk-site"]'),t=e&&e.src||document.currentScript&&document.currentScript.src||"";return/\/dist\/kk-site/.test(t)?t.replace(/dist\/kk-site.*$/,""):"https://cdn.jsdelivr.net/gh/AusFlexDesigns/kinky-kreatures-3d@main/"})(),$t=[["palette","Make it yours","Choose the colour, size, density and base. Our toys are some of the most customisable you\u2019ll find, so you get the Kreature that\u2019s right for you."],["cube","See it in 3D and AR","Spin every Kreature in 3D and see it in your own room with augmented reality before you buy \u2013 with all the details you need to choose."],["shield","Certified body safe","Every Kreature is 100% platinum-cured silicone, certified skin safe and vegan, so you can play without worrying about your health."],["gem","Detail you can feel","Premium quality and some of the most detailed adult toys on the market \u2013 sculpted in-house and hand-poured to order."],["heart","Made by people who get it","Kinky Kreatures is run by people who understand and enjoy fantasy kink. Every Kreature is made for our community, by our community."],["vote","You choose what\u2019s next","We care what you think. Vote on our website or tell us on social media which Kreatures you want to see next."],["truck","Discreet, reliable shipping","Plain, unmarked packaging, sent with Australia Post and DHL. We use eco-friendly packaging wherever we can and keep to strict hygiene standards."],["pin","Australian Made & Owned","Approved Australian Made, and made in Brisbane, Queensland. Prices are in AUD with no import fees for Aussies \u2013 and we ship worldwide."],["chat","Real help, fast","Quick replies, honest advice and a smooth checkout, so you can buy with confidence."]],Gt=`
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
`,Y=class extends HTMLElement{connectedCallback(){this._done||(this._done=!0,h("kk-info-style",C),h("kk-why-style",Gt),E(this),this.innerHTML=`<div class="kki">
<section class="top" aria-labelledby="kkw-h"><div class="wrap">
  <p class="eyebrow">Our story</p>
  <h1 id="kkw-h">Why Kinky <em>Kreatures?</em></h1>
  <p class="lede">We\u2019re an indie fantasy toy maker in Brisbane, Queensland, and Australia\u2019s only Australian Made Certified adult toy company. Every Kreature is designed in-house and hand-poured to order \u2013 cute, fun and playful enough to sit on any bedroom shelf, and only recognisable to those already in the community.</p>
  <p class="lede">Our goal is simple: help you express your inner Kreature, and build a community where like-minded people feel they belong.</p>
  <div class="stats">
    <div><b>4.9 <span class="star" style="display:inline">\u2605</span></b><span>from 97 reviews</span></div>
    <div><b>2\u20135 days</b><span>made to order and shipped</span></div>
    <div><b>100%</b><span>platinum silicone, body safe</span></div>
    <div><b>Worldwide</b><span>discreet shipping</span></div>
  </div>
  <div class="acts"><a class="btn" href="/shop-kinky-kreatures">Shop the Kreatures</a><a class="btn ghost" href="/body-safe-certified">Body safe certified</a></div>
</div></section>
<section class="band" aria-labelledby="kkw-g"><div class="wrap">
  <p class="eyebrow">Nine reasons</p><h2 id="kkw-g">Why our community chooses us</h2>
  <div class="wgrid">${$t.map(([t,o,i])=>`<article class="wcard"><div>${d(t,"ico")}${t==="pin"?`<img class="aum" src="${It}assets/home/img/australian-made.webp" alt="Australian Made logo" width="400" height="358" loading="lazy">`:""}<h3>${o}</h3><p>${i}</p></div></article>`).join("")}</div>
</div></section>
<section class="band" style="padding-top:0" aria-label="Support"><div class="wrap"><div class="cta">
  <div><h2>Every order helps us create</h2><p>Supporting Kinky Kreatures lets an independent Australian maker bring new ideas to life. Tell us what you\u2019d love to see next.</p></div>
  <div class="acts"><a class="btn" href="/shop-kinky-kreatures">Shop the Kreatures</a><a class="btn ghost" href="/blog">Vote for the next Kreature</a></div>
</div></div></section>
</div>`)}};customElements.get("kk-why")||customElements.define("kk-why",Y);var Ut=`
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
`;h("kk-blog-style",Ut);var Yt=`.kki.blog .top .wrap{padding-block:clamp(44px,6vw,80px) clamp(28px,4vw,48px)}
.kki .tags{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px;padding:0;list-style:none}
.kki .tags a{display:inline-flex;align-items:center;min-height:40px;padding:0 18px;border-radius:999px;border:1.5px solid var(--line2);font-family:var(--h);font-weight:800;font-size:13px;letter-spacing:.08em;text-transform:uppercase;text-decoration:none;color:#fff}
.kki .tags a:hover{border-color:var(--lav);background:rgba(136,88,237,.14)}
@media (max-width:640px){.kki.blog .lede{font-size:16px}}`,W=class extends HTMLElement{connectedCallback(){this._done||(this._done=!0,h("kk-info-style",C),h("kk-blog-hero-style",Yt),E(this),this.innerHTML=`<div class="kki blog">
<section class="top" aria-labelledby="kkb-h"><div class="wrap">
  <p class="eyebrow">News, drops &amp; guides</p>
  <h1 id="kkb-h">Fantasy sex <em>blog</em></h1>
  <p class="lede">New Kreature drops, collection launches and everything you need to know about fantasy silicone toys \u2013 straight from our Brisbane workshop.</p>
  <ul class="tags"><li><a href="/shop-kinky-kreatures">Shop the Kreatures</a></li><li><a href="/silicone-toy-care">Toy care</a></li><li><a href="/body-safe-certified">Body safe</a></li></ul>
</div></section></div>`)}};customElements.get("kk-blog")||customElements.define("kk-blog",W);var b=25,I=`Review \u2013 got ${b}% off`,Wt=`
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
@media (max-width:900px){.kki .sgrid{grid-template-columns:minmax(0,1fr)}.kki .ssteps{grid-template-columns:minmax(0,1fr)}}
@media (max-width:640px){.kki .ssteps{gap:8px;margin-top:20px}.kki .ssteps li{padding:12px 14px;gap:12px}.kki .ssteps .ico{width:36px;height:36px;padding:8px;border-radius:11px}}
`,$={missing:"Please fill in every field.",link:"That link doesn\u2019t look like a post on r/KinkyKreaturesAU. Copy the link from your post (it should contain reddit.com/r/KinkyKreaturesAU).",order:"We couldn\u2019t match that order number and email. Use the email you ordered with, and the number from your order confirmation (like 11153).",unpaid:"That order isn\u2019t paid yet, or was cancelled. Email contact@kinkykreatures.au if that doesn\u2019t sound right.",none:"We couldn\u2019t find a claim for that order number and email.",error:"Something went wrong on our side. Please try again, or email contact@kinkykreatures.au."},ct=e=>String(e??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),V=class extends HTMLElement{static get observedAttributes(){return["share-result"]}attributeChangedCallback(t,o,i){if(t!=="share-result"||!i||!this._wait)return;let a;try{a=JSON.parse(i)}catch{a={ok:!1,reason:"error"}}let r=this._wait;this._wait=null,r(a)}_ask(t){return new Promise(o=>{this._wait=o,this.dispatchEvent(new CustomEvent("kk-share",{detail:t,bubbles:!0})),setTimeout(()=>{this._wait===o&&(this._wait=null,o({ok:!1,reason:"error"}))},2e4)})}_show(t,o,i){t.className="msg "+o,t.innerHTML=i,t.hidden=!1,t.scrollIntoView({block:"nearest",behavior:"smooth"})}_status(t){return t.status==="approved"&&t.code?`<b>Approved \u2013 thanks for sharing!</b> Here\u2019s your code for ${b}% off one item:<br><span class="code">${ct(t.code)}</span><br>Enter it at checkout${t.expires?" before "+ct(t.expires):""}. We\u2019ve emailed it to you too.`:t.status==="rejected"?"<b>This claim wasn\u2019t approved.</b> Email contact@kinkykreatures.au if you have any questions.":"<b>Got it \u2013 your claim is in.</b> We\u2019ll check your post (usually within 2\u20133 business days) and email your code. You can come back here any time to check."}connectedCallback(){if(this._done)return;this._done=!0,h("kk-info-style",C),h("kk-share-style",Wt),E(this);let t="https://www.reddit.com/r/KinkyKreaturesAU/";this.innerHTML=`<div class="kki share">
<section class="top" aria-labelledby="kks-h"><div class="wrap">
  <p class="eyebrow">Share your Kreature</p>
  <h1 id="kks-h">Post an honest review, get <em>${b}% off</em></h1>
  <p class="lede">Tell the community what you really think of your Kreature on <a class="reddit" href="${t}" target="_blank" rel="noopener">r/KinkyKreaturesAU</a> \u2013 love it, hate it or somewhere in between \u2013 and we\u2019ll send you a one-off code for ${b}% off one item on your next order.</p>
  <ol class="ssteps">
    <li>${d("chat","ico")}<div><b>Post your review</b><span>Share your honest thoughts on <a class="reddit" href="${t}" target="_blank" rel="noopener">r/KinkyKreaturesAU</a>. Name your Kreature in the post \u2013 photos are welcome too.</span></div></li>
    <li>${d("shield","ico")}<div><b>Pick the reward flair</b><span>Pick the \u2018${I}\u2019 flair on your post, so readers know you got a reward.</span></div></li>
    <li>${d("gift","ico")}<div><b>Send us the link</b><span>Fill in the form below. Once we\u2019ve checked it, your code arrives by email.</span></div></li>
  </ol>
</div></section>
<section class="band"><div class="wrap sgrid">
  <form class="card" id="kks-form" novalidate>
    <h2>Claim your reward</h2>
    <p class="sub">One reward per order. Your review can be positive or negative \u2013 the reward is the same.</p>
    <label class="fld"><span>Order number</span><input type="text" name="order" inputmode="numeric" autocomplete="off" placeholder="e.g. 11153" required><small>It\u2019s in your order confirmation email.</small></label>
    <label class="fld"><span>Email you ordered with</span><input type="email" name="email" autocomplete="email" required><small>The email on your order confirmation, not your Reddit email.</small></label>
    <label class="fld"><span>Link to your Reddit post</span><input type="url" name="link" placeholder="https://www.reddit.com/r/KinkyKreaturesAU/comments/\u2026" required></label>
    <label class="tick"><input type="checkbox" name="disclosed" required><span>My post has the review reward flair, and it\u2019s my honest opinion.</span></label>
    <button class="btn" type="submit">Claim my ${b}% off</button>
    <div class="msg" hidden role="status" aria-live="polite"></div>
  </form>
  <div>
    <form class="card" id="kks-check" novalidate>
      <h2>Already claimed?</h2>
      <p class="sub">Check your claim and see your code once it\u2019s approved.</p>
      <label class="fld"><span>Order number</span><input type="text" name="order" inputmode="numeric" autocomplete="off" required></label>
      <label class="fld"><span>Email you ordered with</span><input type="email" name="email" autocomplete="email" required><small>The email on your order confirmation, not your Reddit email.</small></label>
      <button class="btn ghost" type="submit">Check my claim</button>
      <div class="msg" hidden role="status" aria-live="polite"></div>
    </form>
    <div class="card" style="margin-top:20px">
      <h3 style="margin-bottom:12px">How to add the flair</h3>
      <p class="sub" style="margin:0 0 10px">When you create your post on r/KinkyKreaturesAU, tap <b>Add flair</b> (or <b>Flair</b>) and pick:</p>
      <p class="disc">${I}</p>
    </div>
  </div>
</div></section>
<section class="band" style="padding-top:0"><div class="wrap">
  <h3 style="margin-bottom:14px">The fine print</h3>
  <ul class="fine">
    <li>The reward is the same whether your review is positive, negative or mixed. We never decline a review because of what it says about us.</li>
    <li>Your post must be on r/KinkyKreaturesAU, be about a Kreature you bought from us, be written by you, and have the \u2018${I}\u2019 flair.</li>
    <li>One reward per paid order. We may decline posts that are spam, copied, or not a review of the toy.</li>
    <li>The code is ${b}% off one item (the lowest-priced item in your cart), single use, valid for 90 days, and can\u2019t be combined with other codes.</li>
  </ul>
</div></section></div>`;let o=(i,a,r)=>{let s=this.querySelector(i),l=s.querySelector(".msg"),g=s.querySelector("button");s.addEventListener("submit",async p=>{p.preventDefault();let f={action:a,order:s.order.value.trim(),email:s.email.value.trim()};if(s.link&&(f.link=s.link.value.trim()),!f.order||!f.email||s.link&&!f.link)return this._show(l,"err",$.missing);if(s.disclosed&&!s.disclosed.checked)return this._show(l,"err","Please tick the box to confirm your post has the review reward flair.");g.disabled=!0;let y=await this._ask(f);g.disabled=!1,y&&y.ok?r(s,l,y):this._show(l,"err",$[y&&y.reason||"error"]||$.error)})};o("#kks-form","submit",(i,a,r)=>{if(r.reason!=="already"){this._show(a,"ok",this._status(r)),i.reset();return}let s=r.status==="approved"&&r.code?this._status(r):r.status==="rejected"?"It wasn\u2019t approved \u2013 email contact@kinkykreatures.au if you have any questions.":"We\u2019re still checking your post and will email your code soon.";this._show(a,r.status==="rejected"?"err":"ok","<b>You\u2019ve already claimed for this order.</b><br>"+s)}),o("#kks-check","check",(i,a,r)=>this._show(a,r.status==="rejected"?"err":"ok",this._status(r)))}};customElements.get("kk-share")||customElements.define("kk-share",V);var ut="kk.offer",q="kk.offer.session",K=60*1e3,D=60*K,kt=24*D,c={cartAge:4*K,idle:20*1e3,away:20*1e3,cartPage:45*1e3,returnGap:30*K,returnDelay:20*1e3,browseMs:3*K,browseToys:2,browseIdle:25*1e3,pageMin:30*1e3,siteMin:40*1e3,again:14*kt,afterOrder:30*kt},n=()=>Date.now(),Vt=()=>{try{return JSON.parse(localStorage.getItem(ut)||"{}")||{}}catch{return{}}},M=e=>{try{localStorage.setItem(ut,JSON.stringify(e))}catch{}},T=()=>{try{return JSON.parse(sessionStorage.getItem(q)||"null")}catch{return null}},L=e=>{try{sessionStorage.setItem(q,JSON.stringify(e))}catch{}},P=e=>String(e??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),jt=`
.kko-back{position:fixed;inset:0;z-index:2147483000;background:rgba(8,4,18,.62);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:18px;opacity:0;transition:opacity .25s}
.kko-back.on{opacity:1}
.kko{position:relative;width:min(440px,100%);background:linear-gradient(160deg,#1d1236 0%,#120b24 70%);border:1px solid rgba(159,125,232,.55);border-radius:22px;padding:26px 24px 20px;color:#E4DDF3;
  font:15px/1.5 Assistant,"Helvetica Neue",Arial,sans-serif;box-shadow:0 30px 80px rgba(0,0,0,.55);transform:translateY(14px);transition:transform .25s}
.kko-back.on .kko{transform:none}
.kko-x{position:absolute;top:10px;right:10px;width:36px;height:36px;border-radius:50%;border:0;background:transparent;color:#B9AEDA;font-size:22px;line-height:36px;cursor:pointer}
.kko-x:hover{background:rgba(255,255,255,.08);color:#fff}
.kko-eye{font:800 11px/1 Montserrat,Arial,sans-serif;letter-spacing:.14em;color:#FF9CC8;margin:0 0 10px}
.kko h2{font:900 26px/1.12 Montserrat,Arial,sans-serif;color:#fff;margin:0 0 10px;letter-spacing:-.01em}
.kko h2 em{font-style:normal;background:linear-gradient(90deg,#C9B4FF,#FF9CC8);-webkit-background-clip:text;background-clip:text;color:transparent}
.kko p{margin:0 0 12px}
.kko .save{display:inline-block;margin:2px 0 14px;padding:6px 12px;border-radius:999px;background:rgba(136,88,237,.18);border:1px solid rgba(159,125,232,.45);font-weight:700;color:#fff}
.kko-cta{display:block;width:100%;height:50px;border:0;border-radius:14px;background:#8858ED;color:#fff;font:800 15px/1 Montserrat,Arial,sans-serif;letter-spacing:.02em;cursor:pointer;text-decoration:none;text-align:center;line-height:50px}
.kko-cta:hover{background:#9a6ef5}.kko-cta[disabled]{opacity:.6;cursor:progress}
.kko-no{display:block;margin:10px auto 0;border:0;background:none;color:#B9AEDA;font:600 13px/1.4 Assistant,Arial,sans-serif;cursor:pointer;text-decoration:underline}
.kko-fine{font-size:12.5px;color:#A99CCB;margin:12px 0 0;text-align:center}
.kko-trust{display:flex;flex-wrap:wrap;gap:6px 14px;margin:16px 0 0;padding:12px 0 0;border-top:1px solid rgba(159,125,232,.25);font-size:12.5px;color:#CFC4EA}
.kko-trust span:before{content:"\u2713 ";color:#FF9CC8;font-weight:800}
.kko-code{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:4px 0 14px;padding:10px 12px;border-radius:12px;border:1px dashed rgba(201,180,255,.7);background:rgba(0,0,0,.25);font:800 17px/1 Montserrat,Arial,sans-serif;color:#fff;letter-spacing:.06em}
.kko-code button{border:0;border-radius:8px;padding:7px 10px;background:rgba(136,88,237,.3);color:#fff;font:700 12px/1 Montserrat,Arial,sans-serif;cursor:pointer}
.kko-cta:focus-visible,.kko-no:focus-visible,.kko-x:focus-visible,.kko-pill:focus-visible{outline:3px solid #FF9CC8;outline-offset:2px}
.kko-pill{position:fixed;left:16px;bottom:16px;z-index:2147482000;display:flex;align-items:center;gap:8px;padding:10px 14px;border-radius:999px;background:#160E2A;border:1px solid rgba(159,125,232,.6);
  color:#fff;font:700 13px/1 Montserrat,Arial,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.4);cursor:pointer;text-decoration:none}
.kko-pill b{color:#FF9CC8}
.kko-pill i{font-style:normal;color:#B9AEDA;font-weight:600}
@media (max-width:560px){
  .kko-back{align-items:flex-end;padding:0}
  .kko{width:100%;border-radius:22px 22px 0 0;padding:24px 20px calc(18px + env(safe-area-inset-bottom))}
  .kko h2{font-size:23px}
  .kko-pill{left:12px;bottom:12px;font-size:12px;padding:9px 12px}
}
@media (prefers-reduced-motion:reduce){.kko-back,.kko{transition:none}}
`;function ht(){if(document.getElementById("kko-style"))return;let e=document.createElement("style");e.id="kko-style",e.textContent=jt,document.head.appendChild(e)}function j(e){let t=u(k()),o=(A().rates||{})[t],i=S(e,m);return t!==m&&o>0?`${S(e*o,t)} ${t} <span style="opacity:.75;font-weight:600">(A${i})</span>`:"A"+i}var N=e=>Math.max(1,Math.round((e-n())/D)),_=()=>{let e=location.pathname;return/^\/product-page\//.test(e)?"product":/^\/cart-page/.test(e)?"cart":/^\/thank-you-page/.test(e)?"thanks":/checkout/.test(e)?"checkout":"other"},ft=e=>e.toLowerCase().replace(/(^|\s)(\S)/g,(t,o,i)=>o+i.toUpperCase()),Zt=()=>{let t=String(document.title||"").split("|")[0].trim().split(/\s+[-–—]\s+/)[0].trim();return t&&t.length<40?ft(t):""},qt=e=>{let t=String(e||"").split(/\s+[-–—]\s+/)[0].trim();return!t||t.length>40?"":t===t.toUpperCase()?ft(t):t},Z=class{constructor(){if(this.s=Vt(),this.cart=null,this.lastInput=n(),this.exit=!1,this.hiddenAt=0,this.pageStart=n(),this.open=!1,this.test=/[?&]kkoffer=show\b/.test(location.search),/[?&]kkoffer=reset\b/.test(location.search)){this.s={},M(this.s);try{sessionStorage.removeItem(q)}catch{}}let t=T();t||(t={id:Math.random().toString(36).slice(2),start:n(),pages:0,toys:{},productMs:0,shown:!1},this.s.sessions=(this.s.sessions||0)+1),t.pages++,this.ss=t,L(t),this.s.first||(this.s.first=n());let o=_();if(o==="thanks"&&(this.s.bought=n(),this.s.claimed=null,this.s.cartSince=null),o==="product"){let a=location.pathname.split("/").pop(),r=(this.s.views=this.s.views||{})[a]||{n:0,visits:0,sid:""};r.n++,r.sid!==t.id&&(r.visits++,r.sid=t.id),this.s.views[a]=r,t.toys[a]=1,this.slug=a;let s=Object.keys(this.s.views);s.length>60&&delete this.s.views[s[0]]}M(this.s),L(t),window.addEventListener("kk:offer-cart",a=>this.onCart(a.detail)),window.addEventListener("kk:offer-result",a=>this.onResult(a.detail));let i=()=>{this.lastInput=n()};["scroll","pointermove","pointerdown","keydown","touchstart","wheel"].forEach(a=>window.addEventListener(a,i,{passive:!0})),document.addEventListener("mouseout",a=>{!a.relatedTarget&&a.clientY<=4&&(this.exit=!0,this.check("exit"))}),document.addEventListener("visibilitychange",()=>{document.hidden?(this.hiddenAt=n(),this.flushTime()):this.hiddenAt&&n()-this.hiddenAt>=c.away&&(this.exit=!0,this.lastInput=n(),setTimeout(()=>this.check("back"),1500))}),window.addEventListener("pagehide",()=>this.flushTime()),window.__kkOfferCart&&setTimeout(()=>this.onCart(window.__kkOfferCart),0),this.timer=setInterval(()=>{this.flushTime(),this.check("tick")},5e3),this.test&&setTimeout(()=>this.show(this.cart&&this.cart.items?"cart":"browse"),1500),this.pill()}flushTime(){if(_()!=="product"||document.hidden){this.pageStart=n();return}let t=T()||this.ss;t.productMs=(t.productMs||0)+(n()-this.pageStart),this.pageStart=n(),this.ss=t,L(t)}ask(t,o){let i=document.querySelector("kk-ship-to");return i&&i.dispatchEvent(new CustomEvent("kk-offer",{bubbles:!0,detail:{action:t,...o||{}}})),!!i}onCart(t){if(!t)return;this.cart=t;let o=this.s;t.items>0?o.cartSince||(o.cartSince=n()):o.cartSince=null,t.ours&&(o.claimed={...o.claimed||{},code:t.coupon,applied:!0,exp:o.claimed&&o.claimed.exp||n()+48*D}),M(o);let i=o.claimed;i&&i.code&&!i.applied&&i.exp>n()&&t.items>0&&!t.coupon&&!this.applying&&(this.applying=!0,this.ask("apply",{code:i.code})),this.pill(),this.check("cart")}onResult(t){t&&(this.applying=!1,t.cart&&(this.cart=t.cart),t.ok&&t.code?this.s.claimed={code:t.code,exp:t.expires||this.s.claimed&&this.s.claimed.exp||n()+48*D,applied:!!t.applied}:t.action==="apply"&&t.reason==="invalid"&&this.s.claimed&&(this.s.claimed=null),M(this.s),this.open&&this.renderDone(t),this.pill())}allowed(){if(this.test||window.self!==window.top||navigator.webdriver)return!1;let t=this.s,o=T()||this.ss,i=n(),a=_();if(this.open||o.shown||a==="thanks"||a==="checkout"||t.bought&&i-t.bought<c.afterOrder||t.shown&&i-t.shown<c.again||t.claimed&&t.claimed.exp>i||!this.cart||this.cart.coupon||i-o.start<c.siteMin||window.__kkShipToOpen)return!1;let r=document.getElementById("popups-wrapper");return!(r&&[...r.children].some(s=>/18 years/.test(s.textContent||"")&&s.offsetParent!==null&&getComputedStyle(s).display!=="none"))}check(){if(!this.allowed())return;let t=this.s,o=T()||this.ss,i=this.cart,a=n(),r=_(),s=a-this.lastInput;if(i.items>0&&t.cartSince&&a-t.cartSince>=c.cartAge&&(s>=c.idle||this.exit||r==="cart"&&a-this.pageStart>=c.cartPage&&o.pages>0))return this.show("cart");if(i.items>0&&t.cartSince&&o.start-t.cartSince>=c.returnGap&&a-o.start>=c.returnDelay)return this.show("cart");if(!i.items&&r==="product"&&this.slug&&a-this.pageStart>=c.pageMin&&(((t.views||{})[this.slug]||{}).visits>=2||(o.productMs||0)>=c.browseMs&&Object.keys(o.toys||{}).length>=c.browseToys)&&(s>=c.browseIdle||this.exit))return this.show("browse");this.exit=!1}show(t){if(this.open)return;if(this.open=!0,this.kind=t,!this.test){this.s.shown=n(),M(this.s);let i=T()||this.ss;i.shown=!0,L(i)}ht();let o=document.createElement("div");o.className="kko-back",o.innerHTML='<div class="kko" role="dialog" aria-modal="true" aria-labelledby="kko-h"></div>',document.body.appendChild(o),this.back=o,this.box=o.firstChild,o.addEventListener("click",i=>{i.target===o&&this.close()}),this.onKey=i=>{i.key==="Escape"&&this.close()},document.addEventListener("keydown",this.onKey),this.renderAsk(),requestAnimationFrame(()=>o.classList.add("on"))}renderAsk(){let t=this.cart||{},o=this.kind==="cart"&&t.items>0,i=o?qt(t.name):Zt(),a='<div class="kko-trust"><span>Body-safe platinum silicone</span><span>Plain, unmarked packaging</span><span>Poured to order in Brisbane</span></div>',r='<button class="kko-x" type="button" aria-label="Close">\xD7</button>';if(o){let l=t.aud>0?`<span class="save">You save ${j(t.aud*.1)}</span>`:"";this.box.innerHTML=`${r}<p class="kko-eye">STILL DECIDING?</p>
        <h2 id="kko-h">Take <em>10% off</em>${i&&t.items===1?` ${P(i)}`:" your Kreatures"}</h2>
        <p>Every Kreature is poured to order, just for you. If you're ready to make it yours, here's 10% off your whole cart \u2013 good for the next 48 hours.</p>
        ${l}
        <button class="kko-cta" type="button" data-go>Apply my 10% off</button>
        <button class="kko-no" type="button">No thanks</button>
        <p class="kko-fine">One-time offer, just for you. Can't be combined with other codes.</p>${a}`}else this.box.innerHTML=`${r}<p class="kko-eye">CAN'T DECIDE?</p>
        <h2 id="kko-h">Here's <em>10% off</em>${i?` ${P(i)}`:" your Kreature"}</h2>
        <p>Still weighing it up? Unlock 10% off and we'll take it off automatically when you add it to your cart. Good for the next 48 hours, on any Kreature.</p>
        <button class="kko-cta" type="button" data-go>Unlock my 10% off</button>
        <button class="kko-no" type="button">No thanks</button>
        <p class="kko-fine">One-time offer, just for you. Can't be combined with other codes.</p>${a}`;this.box.querySelector(".kko-x").addEventListener("click",()=>this.close()),this.box.querySelector(".kko-no").addEventListener("click",()=>this.close());let s=this.box.querySelector("[data-go]");s.addEventListener("click",()=>{if(this.test){this.renderDone({ok:!0,code:"KREATURE-TEST01",expires:n()+48*D,applied:o,cart:t,preview:!0});return}s.disabled=!0,s.textContent="One moment\u2026",this.ask("claim")||(s.disabled=!1,s.textContent="Try again"),clearTimeout(this.slow),this.slow=setTimeout(()=>{this.open&&s.disabled&&(s.disabled=!1,s.textContent="Try again")},12e3)}),setTimeout(()=>s.focus(),50)}renderDone(t){if(!this.box)return;let o='<button class="kko-x" type="button" aria-label="Close">\xD7</button>';if(t.ok)if(t.applied){let i=t.cart||this.cart||{};this.box.innerHTML=`${o}<p class="kko-eye">DONE</p>
        <h2 id="kko-h"><em>10% off</em> is on your cart</h2>
        <div class="kko-code"><span>${P(t.code)}</span></div>
        <p>${i.aud>0?`That's ${j(i.aud*.1)} off \u2013 your cart is now ${j(i.aud*.9)}. `:""}The code is yours for the next ${N(t.expires)} hours.</p>
        <a class="kko-cta" href="/cart-page">View cart &amp; check out</a>
        <button class="kko-no" type="button" data-close>Keep browsing</button>`}else{this.box.innerHTML=`${o}<p class="kko-eye">UNLOCKED</p>
        <h2 id="kko-h">Your <em>10% off</em> is saved</h2>
        <div class="kko-code"><span>${P(t.code)}</span><button type="button" data-copy>Copy</button></div>
        <p>Add any Kreature to your cart in the next ${N(t.expires)} hours and we'll take the 10% off automatically. You can also enter the code at checkout.</p>
        <button class="kko-cta" type="button" data-close>Got it</button>`;let i=this.box.querySelector("[data-copy]");i&&i.addEventListener("click",()=>{try{navigator.clipboard.writeText(t.code),i.textContent="Copied"}catch{}})}else{let i=t.reason==="has-coupon"||t.reason==="already"?"Your cart already has a code on it, so this offer can't be added \u2013 only one code per order.":"Sorry, something went wrong on our side. Please try again in a moment.";this.box.innerHTML=`${o}<p class="kko-eye">HMM</p><h2 id="kko-h">That didn't work</h2><p>${i}</p><button class="kko-cta" type="button" data-close>OK</button>`}this.box.querySelector(".kko-x").addEventListener("click",()=>this.close()),this.box.querySelectorAll("[data-close]").forEach(i=>i.addEventListener("click",()=>this.close())),t.preview&&this.box.insertAdjacentHTML("beforeend",'<p class="kko-fine">Preview only \u2013 no code was made.</p>')}close(){if(!this.back)return;let t=this.back;t.classList.remove("on"),setTimeout(()=>t.remove(),250),document.removeEventListener("keydown",this.onKey),this.back=this.box=null,this.open=!1,this.pill()}pill(){let t=this.s.claimed,o=n(),i=_(),a=document.querySelector(".kko-pill");if(!(t&&t.code&&t.exp>o&&!this.open&&i!=="thanks"&&i!=="cart"&&window.self===window.top&&(this.cart&&this.cart.items>0||i==="product"))){a&&a.remove();return}ht(),a||(a=document.createElement("a"),a.className="kko-pill",a.href="/cart-page",document.body.appendChild(a)),a.innerHTML=`<b>10% off</b> ${t.applied?"on your cart":"saved"} <i>\xB7 ${N(t.exp)}h left</i>`,a.setAttribute("aria-label",`Your 10% off code ${t.code} is ${t.applied?"on your cart":"saved"}, ${N(t.exp)} hours left. View cart.`)}};function J(){window.__kkOffer||typeof window>"u"||window.self===window.top&&(window.__kkOffer=new Z)}var mt=`:is(kk-strip,kk-footer){--ink:#060506;--card:#0F0A1C;--card2:#160E2A;--deep:#120A22;--line:rgba(159,125,232,.24);--line2:rgba(159,125,232,.45);--lav:#C9B4FF;--soft:#C8BFDB;--text:#E4DDF3;--btn:#8858ED;--pink:#FF7AB6;--gold:#FFC64D;--green:#6BE39A;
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
:is(kk-strip,kk-footer) .mono{width:88px;height:auto;aspect-ratio:430/236;object-fit:contain}
@media (max-width:760px){:is(kk-strip,kk-footer) footer.site{padding:30px 0 18px}:is(kk-strip,kk-footer) .fcols{grid-template-columns:minmax(0,1fr);gap:18px}:is(kk-strip,kk-footer) .fcols h4{font-size:11px;margin:0 0 6px}:is(kk-strip,kk-footer) .fcols ul{display:flex;flex-wrap:wrap;gap:4px 14px}:is(kk-strip,kk-footer) .fcols a,:is(kk-strip,kk-footer) .sample{font-size:14px}:is(kk-strip,kk-footer) .mono{width:70px;margin-bottom:8px}:is(kk-strip,kk-footer) .follow{margin:10px 0 6px;font-size:11px}:is(kk-strip,kk-footer) .soc.big{gap:6px}:is(kk-strip,kk-footer) .soc.big a{width:34px;height:34px}:is(kk-strip,kk-footer) .soc.big svg{width:16px;height:16px}:is(kk-strip,kk-footer) .ausmade{margin-top:10px;font-size:13px;padding:6px 12px 6px 6px}:is(kk-strip,kk-footer) .ausmade .aum{width:40px;height:36px}:is(kk-strip,kk-footer) .fline{margin-top:70px}:is(kk-strip,kk-footer) .sleepy{width:130px}:is(kk-strip,kk-footer) .fine{font-size:12px;padding-top:12px;gap:8px}:is(kk-strip,kk-footer) .fine .legal{gap:12px}}
:is(kk-strip,kk-footer) .fine .legal{display:flex;gap:18px;flex-wrap:wrap}
@media (max-width:760px){:is(kk-strip,kk-footer) footer.site{padding:22px 0 12px}:is(kk-strip,kk-footer) .fcols{gap:12px}:is(kk-strip,kk-footer) .fcols h4{font-size:10px;margin:0 0 4px}:is(kk-strip,kk-footer) .fcols ul{gap:2px 12px}:is(kk-strip,kk-footer) .fcols li{line-height:1.5}:is(kk-strip,kk-footer) .fcols a,:is(kk-strip,kk-footer) .sample{font-size:12px}:is(kk-strip,kk-footer) .sample{line-height:1.45}:is(kk-strip,kk-footer) .mono{width:58px;margin-bottom:6px}:is(kk-strip,kk-footer) .follow{margin:8px 0 5px;font-size:10px}:is(kk-strip,kk-footer) .soc.big a{width:30px;height:30px}:is(kk-strip,kk-footer) .soc.big svg{width:14px;height:14px}:is(kk-strip,kk-footer) .ausmade{margin-top:8px;font-size:11px;padding:4px 10px 4px 4px}:is(kk-strip,kk-footer) .ausmade .aum{width:32px;height:29px}:is(kk-strip,kk-footer) .fline{margin-top:46px}:is(kk-strip,kk-footer) .sleepy{width:105px}:is(kk-strip,kk-footer) .fine{font-size:11px;padding-top:10px;gap:6px}:is(kk-strip,kk-footer) .fine .legal{gap:10px}:is(kk-strip,kk-footer) .fine .legal a{font-size:11px}}
@media (max-width:560px){:is(kk-strip,kk-footer) .strip .wrap{padding-block:7px}:is(kk-strip,kk-footer) .strip span,:is(kk-strip,kk-footer) .strip span:nth-child(3){display:none;font-size:13px}:is(kk-strip,kk-footer) .strip span.on{display:inline-flex;animation:kkstripin .35s ease}}@keyframes kkstripin{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}:is(kk-strip,kk-footer) .fine .legal a{text-decoration:none;color:var(--soft)}:is(kk-strip,kk-footer) .fine .legal a:hover{color:#fff}`,gt=`<div class="strip" role="note">
  <div class="wrap">
    <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2l3 6.5 7 .6-5.3 4.6 1.7 6.9L12 17l-6.4 3.6 1.7-6.9L2 9.1l7-.6z"/></svg>4.9 from 97 reviews</span>
    <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>Made to order \xB7 ships in 2\u20135 business days</span>
    <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="7" width="16" height="12" rx="2"/><path d="M4 11h16"/></svg>Plain, unmarked packaging</span>
  </div>
</div>`,xt=`<footer class="site" role="contentinfo">
  <div class="wrap">
    <div class="fcols">
      <div>
        <a href="https://www.kinkykreatures.au/" aria-label="Kinky Kreatures home"><img class="mono" src="__BASE__assets/home/img/monogram.webp" alt="Kinky Kreatures" width="430" height="236" loading="lazy"></a>
        <p class="sample" style="max-width:34ch">Fantasy adult toys, sculpted and hand-poured in Brisbane, Australia.</p>
        <p class="follow">Follow the Kreatures</p><div class="soc big"><a href="https://twitter.com/kinkykreatures" target="_blank" rel="noopener" aria-label="Kinky Kreatures on X (Twitter)" title="X (Twitter)"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.6 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.3-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.6 4.7H5.8z"/></svg></a><a href="https://www.tiktok.com/@kinkykreatures" target="_blank" rel="noopener" aria-label="Kinky Kreatures on TikTok" title="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 2h-3.4v13.4a2.9 2.9 0 11-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.4 6.4 0 106 6.3V8.6a8 8 0 004.6 1.5V6.7A4.6 4.6 0 0116.6 2z"/></svg></a><a href="https://www.instagram.com/kinkykreatures" target="_blank" rel="noopener" aria-label="Kinky Kreatures on Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor"/></svg></a><a href="https://www.reddit.com/r/KinkyKreaturesAU/" target="_blank" rel="noopener" aria-label="Kinky Kreatures on Reddit" title="Reddit"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22 12.1a2.2 2.2 0 00-3.7-1.6 10.7 10.7 0 00-5.6-1.8l1-4.5 3.1.7a1.6 1.6 0 101.7-1.6 1.6 1.6 0 00-1.5 1l-3.5-.8a.4.4 0 00-.5.3l-1.1 5a10.8 10.8 0 00-5.7 1.7A2.2 2.2 0 103.8 14a4 4 0 000 .7c0 3.4 3.7 6.1 8.2 6.1s8.2-2.7 8.2-6.1a4 4 0 000-.7 2.2 2.2 0 001.8-1.9zM7.6 13.6a1.6 1.6 0 111.6 1.6 1.6 1.6 0 01-1.6-1.6zm8.9 4.2a5.7 5.7 0 01-4.5 1.4 5.7 5.7 0 01-4.5-1.4.4.4 0 01.6-.6 4.9 4.9 0 003.9 1.2 4.9 4.9 0 003.9-1.2.4.4 0 01.6.6zm-.4-2.6a1.6 1.6 0 111.6-1.6 1.6 1.6 0 01-1.6 1.6z"/></svg></a><a href="https://youtube.com/@kinkykreatures" target="_blank" rel="noopener" aria-label="Kinky Kreatures on YouTube" title="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22.5 7.2a2.8 2.8 0 00-2-2C18.8 4.7 12 4.7 12 4.7s-6.8 0-8.5.5a2.8 2.8 0 00-2 2A29 29 0 001 12a29 29 0 00.5 4.8 2.8 2.8 0 002 2c1.7.5 8.5.5 8.5.5s6.8 0 8.5-.5a2.8 2.8 0 002-2A29 29 0 0023 12a29 29 0 00-.5-4.8zM9.8 15.1V8.9l5.7 3.1z"/></svg></a></div>
        <span class="ausmade"><img class="aum" src="__BASE__assets/home/img/australian-made.webp" alt="Australian Made logo" width="400" height="358" loading="lazy">Australian Made &amp; Owned</span>
      </div>
      <div><h4>Shop</h4><ul><li><a href="https://www.kinkykreatures.au/shop-kinky-kreatures">All Kreatures</a></li><li><a href="https://www.kinkykreatures.au/fantasy-dildos">Dildos</a></li><li><a href="https://www.kinkykreatures.au/fantasy-masturbators">Masturbators</a></li><li><a href="https://www.kinkykreatures.au/fantasy-cock-knots">Cock knots</a></li><li><a href="https://www.kinkykreatures.au/sheaths">Sheaths</a></li><li><a href="https://www.kinkykreatures.au/fantasy-butt-plugs">Butt plugs</a></li><li><a href="https://www.kinkykreatures.au/fantasy-grinding-matts">Grinders</a></li><li><a href="https://www.kinkykreatures.au/fantasy-grinder-gloves">Grinder gloves</a></li><li><a href="https://www.kinkykreatures.au/kreature-merch">Merch</a></li></ul></div>
      <div><h4>Help</h4><ul><li><a href="https://www.kinkykreatures.au/silicone-toy-care">Toy care</a></li><li><a href="https://www.kinkykreatures.au/body-safe-certified">Body safe</a></li><li><a href="https://www.kinkykreatures.au/shipping-policy">Shipping</a></li><li><a href="https://www.kinkykreatures.au/refund-policy">Returns &amp; refunds</a></li><li><a href="https://www.kinkykreatures.au/why-kinky-kreatures">FAQ</a></li><li><a href="https://www.kinkykreatures.au/contact-us">Contact us</a></li></ul></div>
      <div><h4>Kinky Kreatures</h4><ul><li><a href="https://www.kinkykreatures.au/gift-card">Gift cards</a></li><li><a href="https://www.kinkykreatures.au/account/my-account">Affiliate program</a></li><li><a href="https://www.kinkykreatures.au/refer-friends">Refer friends</a></li><li><a href="https://www.kinkykreatures.au/share-your-kreature">Review rewards</a></li><li><a href="https://www.kinkykreatures.au/kreature-toys-coming-soon">Coming soon</a></li><li><a href="https://www.kinkykreatures.au/why-kinky-kreatures">Why Kinky Kreatures</a></li></ul></div>
    </div>
    <div class="fline"><img class="sleepy" src="__BASE__assets/home/img/sleeping-dragon.gif" alt="A little dragon asleep on the footer" width="560" height="373" loading="lazy"></div>
    <div class="fine"><span>&copy; <span data-year>2026</span> Kinky Kreatures \xB7 18+ only</span><span class="legal"><a href="https://www.kinkykreatures.au/terms-and-conditions">Terms</a><a href="https://www.kinkykreatures.au/privacy-policy">Privacy</a><a href="https://www.kinkykreatures.au/cookies-policy">Cookies</a><a href="https://www.kinkykreatures.au/llms">AI / LLM info</a></span></div>
  </div>
</footer>`;F();if(window.self!==window.top){let e=document.createElement("style");e.textContent="@media (min-width:900px){kk-footer .fcols{grid-template-columns:1.3fr repeat(3,minmax(0,1fr))!important}}",(document.head||document.documentElement).appendChild(e)}var bt=document.currentScript&&document.currentScript.src||"",Jt="v95",Qt=/\/dist\/kk-site(\.min)?\.js(\?.*)?$/.test(bt)?bt.replace(/dist\/kk-site(\.min)?\.js(\?.*)?$/,""):"https://cdn.jsdelivr.net/gh/AusFlexDesigns/kinky-kreatures-3d@"+Jt+"/";function yt(){if(document.getElementById("kk-site-style"))return;if(!document.querySelector("link[data-kk-fonts]")){let t=document.createElement("link");t.rel="stylesheet",t.dataset.kkFonts="1",t.href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Assistant:wght@400;600;700&display=swap",document.head.appendChild(t)}let e=document.createElement("style");e.id="kk-site-style",e.textContent=mt+`
/* Fera review app: its "Overall Average Rating" banner under the footer, smaller (William, 29 Nov) */
.fera-overallRatingBanner-widget{zoom:.65}@media (max-width:760px){.fera-overallRatingBanner-widget{zoom:.5}}`,document.head.appendChild(e)}function wt(e){if(e.style.minHeight="0px",window.self!==window.top)return;let t=()=>{let i=document.documentElement.clientWidth;e.style.width=i+"px",e.style.marginLeft="0px",e.style.marginLeft=-e.getBoundingClientRect().left+"px"},o=()=>{e.style.minHeight="0px";let i=e.parentElement;for(let a=0;i&&a<1&&!(/^(BODY|HTML|HEADER|FOOTER)$/.test(i.tagName)||/^SITE_(HEADER|FOOTER)$/.test(i.id));a++,i=i.parentElement)i.style.minHeight="0px"};t(),o(),window.addEventListener("resize",t),new ResizeObserver(t).observe(document.documentElement),setTimeout(()=>{t(),o()},1200)}var Q=class extends HTMLElement{connectedCallback(){if(this._done)return;this._done=!0,yt(),this.innerHTML=gt,wt(this);let t=[...this.querySelectorAll(".strip span")],o=0,i=()=>t.forEach((a,r)=>a.classList.toggle("on",r===o));i(),setInterval(()=>{o=(o+1)%t.length,i()},4e3)}},X=class extends HTMLElement{connectedCallback(){if(this._done)return;this._done=!0,yt(),this.innerHTML=xt.split("__BASE__").join(Qt);let t=this.querySelector("[data-year]");t&&(t.textContent=String(new Date().getFullYear())),wt(this)}};customElements.get("kk-strip")||customElements.define("kk-strip",Q);customElements.get("kk-footer")||customElements.define("kk-footer",X);var Xt=`kk-cart-note{display:block;min-height:0!important}
kk-cart-note .kkcn,.kk-side-note .kkcn{display:flex;gap:12px;align-items:flex-start;padding:12px 16px;border-radius:14px;background:#160E2A;border:1px solid rgba(159,125,232,.5);color:#E4DDF3;font:14px/1.45 Assistant,"Helvetica Neue",Arial,sans-serif}
kk-cart-note .kkcn svg,.kk-side-note .kkcn svg{flex:none;width:22px;height:22px;color:#C9B4FF;margin-top:1px}
kk-cart-note .kkcn b,.kk-side-note .kkcn b{color:#fff}kk-cart-note .kkcn .big,.kk-side-note .kkcn .big{font:800 15px/1.3 Montserrat,Arial,sans-serif;color:#fff;display:block;margin-bottom:2px}
kk-cart-note .kkcn .us,.kk-side-note .kkcn .us{color:#FF9CC8;font-weight:600}
kk-cart-note[compact]{display:none!important}
.kk-side-note{padding:4px 20px 14px}
.kk-side-note .kkcn{font-size:13px;padding:11px 14px;gap:10px}.kk-side-note .kkcn .big{font-size:14px}.kk-side-note .kkcn svg{width:20px;height:20px}
@media (max-width:760px){kk-cart-note .kkcn,.kk-side-note .kkcn{font-size:12.5px;padding:10px 12px;gap:9px}kk-cart-note .kkcn .big,.kk-side-note .kkcn .big{font-size:13px}kk-cart-note .kkcn svg,.kk-side-note .kkcn svg{width:18px;height:18px}.kk-side-note{padding:2px 16px 12px}}`,te=e=>"A$"+Number(e).toFixed(2),tt=class extends HTMLElement{static get observedAttributes(){return["aud-total"]}connectedCallback(){if(!this._done){if(this._done=!0,!document.getElementById("kk-cart-style")){let t=document.createElement("style");t.id="kk-cart-style",t.textContent=Xt,document.head.appendChild(t)}this.style.minHeight="0px",x(()=>this._render()),lt(()=>this._render()),this._render()}}attributeChangedCallback(){this._done&&this._render()}_render(){let t=k(),o=u(t),i=window.self!==window.top,a=this.hasAttribute("compact");if(!i&&(!t||o===m)){this.innerHTML="",this.hidden=!0,this._html="",a&&this._place(),this.dispatchEvent(new CustomEvent("kk-cart-note",{detail:{show:!1},bubbles:!0}));return}let r=i&&o===m?"USD":o,s=(A().rates||{})[r],l=Number(this.getAttribute("aud-total")),p=`<div class="kkcn" role="note"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.5"/></svg><div><span class="big">Your cart is in Australian dollars (AUD)</span>${l>0&&s>0?`Your subtotal of <b>${te(l)}</b> is about <b>${S(l*s,r)} ${r}</b> \u2013 the same prices you saw on our product pages.`:`The prices you saw in ${r} on our product pages are the same amounts, shown here in AUD.`} Your card is charged in AUD and your bank converts it at its own rate.${ot(t)?' <span class="us">US import duty is already included.</span>':""}</div></div>`;if(a){this.innerHTML="",this.hidden=!0,this._html=p,this._place(),this.dispatchEvent(new CustomEvent("kk-cart-note",{detail:{show:!1},bubbles:!0}));return}this.hidden=!1,this.innerHTML=p,this.dispatchEvent(new CustomEvent("kk-cart-note",{detail:{show:!0},bubbles:!0}))}_place(){let t=document.querySelector('[data-hook="SideCartAppDataHook.root"]');this._mo||(this._mo=new MutationObserver(()=>{clearTimeout(this._t),this._t=setTimeout(()=>this._place(),60)}),this._mo.observe(document.body,{childList:!0,subtree:!0}));let o=document.querySelector(".kk-side-note");if(!this._html){o&&o.remove();return}if(!t)return;let i=t.querySelector('[data-hook="data-slot-side-cart:header:after-1"]'),a=t.querySelector('[data-hook="Header.Title"]'),r=i;if(!r&&a)for(r=a;r.parentElement&&r.parentElement.getAttribute("data-hook")!=="SideCartAppDataHook.root"&&getComputedStyle(r.parentElement).overflowY!=="auto";)r=r.parentElement;r&&(o||(o=document.createElement("div"),o.className="kk-side-note"),(o.previousElementSibling!==r||o.parentElement!==r.parentElement)&&r.after(o),o.innerHTML!==this._html&&(o.innerHTML=this._html))}};customElements.get("kk-cart-note")||customElements.define("kk-cart-note",tt);document.readyState==="loading"?document.addEventListener("DOMContentLoaded",J):J();})();
