(()=>{var Se="kk.shipTo",H="kk:shipto",Ee=["US","PR","GU","VI","AS","MP","UM"],V=o=>Ee.includes(String(o||"").toUpperCase()),Ge="AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");function Ae(){try{let o=JSON.parse(localStorage.getItem(Se)||"null");return o&&/^[A-Z]{2}$/.test(o.c)?o.c:null}catch{return null}}var q=()=>Ae()||window.__kkShipTo||null;function ne(o){let e=t=>o(t.detail.country,t.detail.previous);return window.addEventListener(H,e),()=>window.removeEventListener(H,e)}function Z(o,e){if(!e)return Number(o);let t=Number(o)*(1+(e.dutyRate||0)+(e.extraRate||0))+(e.perItemAud||0),a=e.roundTo>0?e.roundTo:.01;return Math.round(Math.ceil(t/a-1e-9)*a*100)/100}var Y="AUD",Te=(()=>{let o={AED:"AE",AFN:"AF",ALL:"AL",AMD:"AM",AOA:"AO",ARS:"AR",AUD:"AU CC CX KI NF NR TV",AWG:"AW",AZN:"AZ",BAM:"BA",BBD:"BB",BDT:"BD",BGN:"BG",BHD:"BH",BIF:"BI",BMD:"BM",BND:"BN",BOB:"BO",BRL:"BR",BSD:"BS",BWP:"BW",BYN:"BY",BZD:"BZ",CAD:"CA",CDF:"CD",CHF:"CH LI",CLP:"CL",CNY:"CN",COP:"CO",CRC:"CR",CUP:"CU",CVE:"CV",CZK:"CZ",DJF:"DJ",DKK:"DK FO GL",DOP:"DO",DZD:"DZ",EGP:"EG",ERN:"ER",ETB:"ET",EUR:"AD AT AX BE BL CY DE EE ES FI FR GF GP GR HR IE IT LT LU LV MC ME MF MQ MT NL PM PT RE SI SK SM VA YT",FJD:"FJ",FKP:"FK",GBP:"GB GG IM JE",GEL:"GE",GHS:"GH",GIP:"GI",GMD:"GM",GNF:"GN",GTQ:"GT",GYD:"GY",HKD:"HK",HNL:"HN",HTG:"HT",HUF:"HU",IDR:"ID",ILS:"IL PS",INR:"BT IN",IQD:"IQ",IRR:"IR",ISK:"IS",JMD:"JM",JOD:"JO",JPY:"JP",KES:"KE",KGS:"KG",KHR:"KH",KMF:"KM",KPW:"KP",KRW:"KR",KWD:"KW",KYD:"KY",KZT:"KZ",LAK:"LA",LBP:"LB",LKR:"LK",LRD:"LR",LYD:"LY",MAD:"EH MA",MDL:"MD",MGA:"MG",MKD:"MK",MMK:"MM",MNT:"MN",MOP:"MO",MRU:"MR",MUR:"MU",MVR:"MV",MWK:"MW",MXN:"MX",MYR:"MY",MZN:"MZ",NGN:"NG",NIO:"NI",NOK:"NO SJ",NPR:"NP",NZD:"CK NU NZ PN TK",OMR:"OM",PAB:"PA",PEN:"PE",PGK:"PG",PHP:"PH",PKR:"PK",PLN:"PL",PYG:"PY",QAR:"QA",RON:"RO",RSD:"RS",RUB:"RU",RWF:"RW",SAR:"SA",SBD:"SB",SCR:"SC",SDG:"SD",SEK:"SE",SGD:"SG",SHP:"SH",SLE:"SL",SOS:"SO",SRD:"SR",SSP:"SS",STN:"ST",SYP:"SY",SZL:"SZ",THB:"TH",TJS:"TJ",TMT:"TM",TND:"TN",TOP:"TO",TRY:"TR",TTD:"TT",TWD:"TW",TZS:"TZ",UAH:"UA",UGX:"UG",USD:"AS BQ EC FM GU MH MP PR PW SV TC TL UM US VG VI ZW",UYU:"UY",UZS:"UZ",VES:"VE",VND:"VN",VUV:"VU",WST:"WS",XAF:"CF CG CM GA GQ TD",XCD:"AG AI DM GD KN LC MS VC",XCG:"CW SX",XOF:"BF BJ CI GW ML NE SN TG",XPF:"NC PF WF",YER:"YE",ZAR:"LS NA ZA",ZMW:"ZM"},e={};for(let[t,a]of Object.entries(o))a.split(" ").forEach(k=>{e[k]=t});return e})(),Ce=o=>Te[String(o||"").toUpperCase()]||Y,Me="kk.pricing",oe="kk:pricing";function Le(){try{return JSON.parse(localStorage.getItem(Me)||"null")||{}}catch{return window.__kkPricing||{}}}var ie=()=>window.__kkPricing||Le();function se(o){let e=()=>o(ie());return window.addEventListener(oe,e),window.addEventListener(H,e),()=>{window.removeEventListener(oe,e),window.removeEventListener(H,e)}}function le(o,e=q()){let t=ie(),a=Number(o);V(e)&&t.us&&(a=Z(a,t.us));let k=Ce(e);return k!==Y&&t.rates&&t.rates[k]>0?{aud:a,value:a*t.rates[k],cur:k,converted:!0}:{aud:a,value:a,cur:Y,converted:!1}}var De=new Set(["JPY","KRW","VND","IDR","CLP","ISK","HUF","TWD"]);function pe(o,e,{cents:t=!0}={}){let a=De.has(e)||!t,k;try{k=new Intl.NumberFormat("en-AU",{style:"currency",currency:e,currencyDisplay:"narrowSymbol",minimumFractionDigits:a?0:2,maximumFractionDigits:a?0:2}).format(a?Math.round(o):o)}catch{k="$"+Number(o).toFixed(a?0:2)}return k.replace(/\.00(?!\d)/,"")}var de=`kk-home[part="page"]{--ink:#060506;--card:#0F0A1C;--card2:#160E2A;--deep:#120A22;--line:rgba(159,125,232,.24);--line2:rgba(159,125,232,.45);--lav:#C9B4FF;--soft:#C8BFDB;--text:#E4DDF3;--btn:#8858ED;--pink:#FF7AB6;--gold:#FFC64D;--green:#6BE39A;
  --h:Montserrat,"Helvetica Neue",Arial,sans-serif;color-scheme:dark}
kk-home[part="page"] *{box-sizing:border-box;min-width:0}
kk-home[part="page"]{scroll-behavior:smooth;}
kk-home[part="page"]{margin:0;background:var(--ink);color:#fff;font:17px/1.55 Assistant,"Helvetica Neue",Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:clip}
kk-home[part="page"] img{display:block;max-width:100%}
kk-home[part="page"] a{color:inherit}
kk-home[part="page"] button{font:inherit;color:inherit;cursor:pointer}
kk-home[part="page"] h1,kk-home[part="page"] h2,kk-home[part="page"] h3{font-family:var(--h);margin:0;line-height:1.05;text-wrap:balance}
kk-home[part="page"] h2{font-size:clamp(30px,4.2vw,48px);font-weight:900;text-transform:uppercase;letter-spacing:-.01em}
kk-home[part="page"] .wrap{max-width:1280px;margin:0 auto;padding:0 max(4vw,16px)}
kk-home[part="page"] .band{padding:clamp(56px,7vw,104px) 0}
kk-home[part="page"] .eyebrow{font-family:var(--h);font-weight:800;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--lav);margin:0 0 12px}
kk-home[part="page"] .lede{color:var(--soft);max-width:58ch;margin:14px 0 0}
kk-home[part="page"] .head{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap;margin-bottom:32px}
kk-home[part="page"] .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 26px;border-radius:999px;border:0;background:var(--btn);color:#fff;font-family:var(--h);font-weight:800;font-size:15px;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;transition:transform .15s,background .15s}
kk-home[part="page"] .btn:hover{background:#9a6cff;transform:translateY(-2px)}
kk-home[part="page"] .btn.ghost{background:transparent;border:2px solid var(--line2)}
kk-home[part="page"] .btn.ghost:hover{border-color:var(--lav);background:rgba(136,88,237,.12)}
kk-home[part="page"] .btn:focus-visible,kk-home[part="page"] .chip:focus-visible,kk-home[part="page"] .sw:focus-visible,kk-home[part="page"] a:focus-visible,kk-home[part="page"] summary:focus-visible{outline:3px solid #fff;outline-offset:3px}
kk-home[part="page"] .link{font-family:var(--h);font-weight:800;font-size:14px;letter-spacing:.06em;text-transform:uppercase;color:var(--lav);text-decoration:none}
kk-home[part="page"] .link:hover{color:#fff}
kk-home[part="page"] .sample{font-size:13px;color:var(--soft)}
kk-home[part="page"] .strip{background:linear-gradient(90deg,#2a1260,#4B23A1 50%,#2a1260);font-size:14px;font-weight:600;color:#eee6ff}
kk-home[part="page"] .strip .wrap{display:flex;justify-content:center;gap:28px;flex-wrap:wrap;padding-block:8px}
kk-home[part="page"] .strip span{display:inline-flex;align-items:center;gap:8px;white-space:nowrap}
kk-home[part="page"] .strip svg{width:16px;height:16px;color:var(--gold)}
kk-home[part="page"] header.top{position:sticky;top:0;z-index:20;background:rgba(6,5,6,.86);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
kk-home[part="page"] header.top .wrap{display:flex;align-items:center;gap:28px;min-height:72px}
kk-home[part="page"] .logo img{height:34px;width:auto}
kk-home[part="page"] nav.main{display:flex;gap:22px;margin-left:auto;flex-wrap:wrap}
kk-home[part="page"] .brand{display:flex;flex-direction:column;gap:6px;padding-block:8px}
kk-home[part="page"] .soc{display:flex;gap:4px;flex-wrap:wrap}
kk-home[part="page"] .soc a{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;color:#fff;background:rgba(255,255,255,.08);transition:background .15s,transform .15s}
kk-home[part="page"] .soc a:hover{background:var(--btn);transform:translateY(-2px)}
kk-home[part="page"] .soc svg{width:15px;height:15px}
kk-home[part="page"] .soc.big{gap:8px;margin:2px 0 6px}
kk-home[part="page"] .soc.big a{width:44px;height:44px}
kk-home[part="page"] .soc.big svg{width:20px;height:20px}
kk-home[part="page"] .follow{margin:18px 0 8px;font-family:var(--h);font-weight:800;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--lav)}
kk-home[part="page"] nav.main a{text-decoration:none;font-weight:700;color:var(--text)}
kk-home[part="page"] nav.main a:hover{color:#fff}
kk-home[part="page"] .icons{display:flex;align-items:center;gap:6px}
kk-home[part="page"] .ib{width:44px;height:44px;border-radius:12px;border:1px solid transparent;background:none;display:grid;place-items:center;position:relative}
kk-home[part="page"] .ib:hover{border-color:var(--line2)}
kk-home[part="page"] .ib svg{width:22px;height:22px}
kk-home[part="page"] .ib b{position:absolute;top:4px;right:3px;min-width:18px;height:18px;border-radius:9px;background:var(--pink);color:#1a0820;font-size:11px;display:grid;place-items:center}
kk-home[part="page"] .aud{font-weight:700;font-size:14px;padding:6px 10px;border:1px solid var(--line2);border-radius:10px;white-space:nowrap}
kk-home[part="page"] .menu{display:none}
kk-home[part="page"] .hero{position:relative;overflow:hidden;background:radial-gradient(1200px 700px at 78% 40%,#3b1d86 0%,#1c0d3d 45%,var(--ink) 75%)}
kk-home[part="page"] .hero .wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);gap:clamp(24px,4vw,64px);align-items:center;padding-block:clamp(40px,6vw,80px)}
kk-home[part="page"] .hero h1{font-size:clamp(44px,6.4vw,84px);font-weight:900;text-transform:uppercase;letter-spacing:-.02em}
kk-home[part="page"] .hero h1 em{font-style:normal;color:transparent;background:linear-gradient(90deg,var(--lav),var(--pink));-webkit-background-clip:text;background-clip:text}
kk-home[part="page"] .hero .lede{font-size:clamp(17px,1.5vw,20px)}
kk-home[part="page"] .cta{display:flex;gap:14px;flex-wrap:wrap;margin-top:28px}
kk-home[part="page"] .proof{display:flex;align-items:center;gap:14px;margin-top:26px;flex-wrap:wrap}
kk-home[part="page"] .stars{color:var(--gold);letter-spacing:2px;font-size:18px}
kk-home[part="page"] .proof strong{font-family:var(--h);font-weight:900;font-size:20px}
kk-home[part="page"] .proof span{color:var(--soft)}
kk-home[part="page"] .proof .stars{color:var(--gold)}
kk-home[part="page"] .trust{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 22px;margin-top:30px;padding-top:26px;border-top:1px solid var(--line)}
kk-home[part="page"] .trust div{display:flex;gap:10px;align-items:center;font-weight:600;color:var(--text);font-size:15px}
kk-home[part="page"] .trust svg{flex:none;width:28px;height:28px;padding:5px;border-radius:9px;background:rgba(136,88,237,.18);color:var(--lav)}
kk-home[part="page"] .stagebox{position:relative;border-radius:28px;background:linear-gradient(180deg,rgba(28,13,61,.9),rgba(15,10,28,.95));border:1px solid var(--line2);box-shadow:0 30px 80px rgba(80,30,180,.35);overflow:hidden}
kk-home[part="page"] .stage{position:relative;height:clamp(380px,46vw,560px)}
kk-home[part="page"] .stage kk-toy-viewer{position:absolute;inset:0;min-height:0;--kk-accent:var(--pink)}
kk-home[part="page"] .tag3d{position:absolute;left:18px;top:18px;z-index:2;font-family:var(--h);font-weight:800;font-size:12px;letter-spacing:.12em;text-transform:uppercase;padding:8px 12px;border-radius:999px;background:rgba(6,5,6,.6);border:1px solid var(--line2)}
kk-home[part="page"] .nameplate{position:absolute;right:18px;top:18px;z-index:2;text-align:right}
kk-home[part="page"] .nameplate b{display:block;font-family:var(--h);font-weight:900;font-size:clamp(24px,2.6vw,34px);letter-spacing:-.01em;text-transform:uppercase;line-height:1}
kk-home[part="page"] .nameplate span{color:var(--lav);font-weight:700}
kk-home[part="page"] .nameplate a{display:inline-block;margin-top:10px}
kk-home[part="page"] .panel{padding:18px 20px 20px;border-top:1px solid var(--line);display:grid;gap:14px;background:rgba(6,5,6,.35)}
kk-home[part="page"] .prow{display:grid;grid-template-columns:92px minmax(0,1fr);gap:12px;align-items:center}
kk-home[part="page"] .plabel{font-family:var(--h);font-weight:800;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--soft)}
kk-home[part="page"] .chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:2px}
kk-home[part="page"] .chips::-webkit-scrollbar{display:none}
kk-home[part="page"] .cscroll{display:flex;align-items:center;gap:6px;min-width:0}
kk-home[part="page"] .cscroll .chips{flex:1;min-width:0;cursor:grab;-webkit-mask:linear-gradient(90deg,transparent 0,#000 18px,#000 calc(100% - 18px),transparent 100%);mask:linear-gradient(90deg,transparent 0,#000 18px,#000 calc(100% - 18px),transparent 100%);padding:2px 10px}
kk-home[part="page"] .cscroll .chips.dragging{cursor:grabbing}
kk-home[part="page"] .cscroll .chips.dragging .chip{pointer-events:none}
kk-home[part="page"] .cs{flex:none;width:36px;height:36px;border-radius:50%;border:0;background:#fff;color:#2a1260;display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,0,0,.45);transition:opacity .2s,transform .15s}
kk-home[part="page"] .cs:hover{transform:scale(1.08)}
kk-home[part="page"] .cs svg{width:18px;height:18px}
kk-home[part="page"] .cs[disabled]{opacity:.2;pointer-events:none}
@media (pointer:coarse){kk-home[part="page"] .cs{display:none}}
kk-home[part="page"] .chip{flex:none;min-height:40px;padding:0 14px;border-radius:999px;border:1.5px solid var(--line2);background:transparent;font-weight:700;font-size:15px;white-space:nowrap}
kk-home[part="page"] .chip:hover{border-color:var(--lav)}
kk-home[part="page"] .chip .ci{width:24px;height:22px;object-fit:contain;margin:0 7px 0 -4px;vertical-align:-6px}
kk-home[part="page"] .chip[aria-pressed="true"] .ci{filter:brightness(0) saturate(100%) invert(9%) sepia(42%) saturate(3000%) hue-rotate(245deg)}
kk-home[part="page"] .stchar{position:absolute;left:18px;bottom:16px;z-index:2;width:clamp(84px,11vw,132px);height:clamp(84px,11vw,132px);object-fit:contain;object-position:left bottom;pointer-events:none;filter:drop-shadow(0 6px 18px rgba(0,0,0,.45));opacity:.95}
kk-home[part="page"] .stchar.in{animation:stin .5s cubic-bezier(.2,.9,.3,1.3)}
@keyframes stin{from{opacity:0;transform:translateY(10px) scale(.9)}}
@media (prefers-reduced-motion:reduce){kk-home[part="page"] .stchar.in{animation:none}}
kk-home[part="page"] .card .meta{position:relative}
kk-home[part="page"] .card .kc{position:absolute;right:14px;bottom:14px;width:58px;height:58px;object-fit:contain;object-position:right bottom;opacity:.92;pointer-events:none}
kk-home[part="page"] .chip[aria-pressed="true"]{background:#fff;color:#150a33;border-color:#fff}
kk-home[part="page"] .sws{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
kk-home[part="page"] .sw{width:34px;height:34px;border-radius:50%;border:2px solid rgba(255,255,255,.25);padding:0;position:relative}
kk-home[part="page"] .sw[aria-pressed="true"]{border-color:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.25)}
kk-home[part="page"] .sw.none{background:conic-gradient(from 45deg,#2a2240 0 25%,#3a3058 0 50%,#2a2240 0 75%,#3a3058 0)}
kk-home[part="page"] .sw.none::after{content:"";position:absolute;left:50%;top:4px;bottom:4px;width:2px;background:#ff7ab6;transform:rotate(45deg)}
kk-home[part="page"] .shuffle{min-height:40px;padding:0 14px;border-radius:999px;border:0;background:linear-gradient(90deg,#8858ED,#FF7AB6);font-weight:800;font-size:14px;display:inline-flex;gap:8px;align-items:center;margin-left:auto}
kk-home[part="page"] .shuffle svg{width:18px;height:18px}
kk-home[part="page"] .pourname{font-size:14px;color:var(--soft)}
kk-home[part="page"] .pourname b{color:#fff}
kk-home[part="page"] .cats{background:linear-gradient(180deg,var(--ink),#1a0b3a 50%,var(--ink))}
kk-home[part="page"] .archwrap{position:relative}
kk-home[part="page"] .arches{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(180px,1fr);gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding:8px 2px 8px;scrollbar-width:none;overscroll-behavior-x:contain}
kk-home[part="page"] .arches::-webkit-scrollbar{display:none}
kk-home[part="page"] .arches.dragging{scroll-snap-type:none;cursor:grabbing}
kk-home[part="page"] .arches.dragging .arch{pointer-events:none}
kk-home[part="page"] .arr{position:absolute;top:50%;z-index:4;width:52px;height:52px;margin-top:-26px;border-radius:50%;border:0;background:#fff;color:#2a1260;display:grid;place-items:center;box-shadow:0 8px 24px rgba(0,0,0,.5);transition:opacity .2s,transform .15s}
kk-home[part="page"] .arr:hover{transform:scale(1.08)}
kk-home[part="page"] .arr svg{width:24px;height:24px}
kk-home[part="page"] .arr.prev{left:-26px}
kk-home[part="page"] .arr.next{right:-26px}
kk-home[part="page"] .arr[disabled]{opacity:0;pointer-events:none}
kk-home[part="page"] .arch{scroll-snap-align:start;position:relative;display:flex;flex-direction:column;justify-content:space-between;aspect-ratio:3/4.6;border-radius:999px 999px 28px 28px;background:linear-gradient(180deg,#9b6dff,#6a3fd6 70%,#5430b8);text-decoration:none;overflow:hidden;isolation:isolate;transition:transform .2s}
kk-home[part="page"] .arch::before{content:"";position:absolute;inset:6px;border-radius:999px 999px 24px 24px;border:1.5px solid rgba(255,255,255,.28);z-index:2;pointer-events:none}
kk-home[part="page"] .arch:hover{transform:translateY(-6px)}
kk-home[part="page"] .arch img{position:absolute;inset:16% 6% 18%;width:88%;height:66%;object-fit:contain;filter:drop-shadow(0 14px 18px rgba(20,0,60,.55));transition:transform .3s}
kk-home[part="page"] .arch:hover img{transform:scale(1.07) rotate(-3deg)}
kk-home[part="page"] .arch b{position:relative;z-index:3;margin:auto 0 0;padding:14px 16px 18px;font-family:var(--h);font-weight:900;font-size:17px;text-transform:uppercase;letter-spacing:.02em;background:linear-gradient(0deg,rgba(40,14,100,.92),transparent)}
kk-home[part="page"] .arch small{display:block;font-family:Assistant,sans-serif;font-weight:600;font-size:13px;letter-spacing:0;text-transform:none;color:#eadfff}
kk-home[part="page"] .bento{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-auto-rows:minmax(190px,auto);gap:16px}
kk-home[part="page"] .tile{position:relative;border-radius:24px;overflow:hidden;background:#111;border:1px solid var(--line);display:flex;flex-direction:column;justify-content:flex-end;padding:24px;text-decoration:none;isolation:isolate;min-height:240px}
kk-home[part="page"] .tile>img.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;transition:transform .5s}
kk-home[part="page"] .tile:hover>img.bg{transform:scale(1.04)}
kk-home[part="page"] .tile::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,rgba(6,5,6,.88) 8%,rgba(6,5,6,.15) 60%,transparent)}
kk-home[part="page"] .tile .rib{position:absolute;left:20px;top:20px;font-family:var(--h);font-weight:800;font-size:12px;letter-spacing:.1em;text-transform:uppercase;padding:7px 12px;border-radius:999px;background:var(--pink);color:#1a0820}
kk-home[part="page"] .tile .rib.gold{background:var(--gold)}
kk-home[part="page"] .tile .rib.green{background:var(--green)}
kk-home[part="page"] .tile h3{font-size:clamp(24px,2.6vw,36px);font-weight:900;text-transform:uppercase}
kk-home[part="page"] .tile p{margin:6px 0 12px;color:var(--text);max-width:44ch}
kk-home[part="page"] .t-knots{grid-column:span 4;grid-row:span 2;min-height:420px}
kk-home[part="page"] .t-knots>img.bg{object-position:50% 70%}
kk-home[part="page"] .t-cyber{grid-column:span 2;grid-row:span 2}
kk-home[part="page"] .t-cyber .fg{position:absolute;left:50%;top:5%;transform:translateX(-50%);height:52%;width:auto;max-width:none;z-index:-1;filter:drop-shadow(0 20px 24px #000);clip-path:inset(0 0 14% 0)}
kk-home[part="page"] .t-tiamat{grid-column:span 2}
kk-home[part="page"] .t-sole{grid-column:span 2}
kk-home[part="page"] .t-soda{grid-column:span 2}
kk-home[part="page"] .t-tiamat>img.bg{object-position:70% 50%}
kk-home[part="page"] .filters{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:26px}
kk-home[part="page"] .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:18px}
kk-home[part="page"] .card{position:relative;border-radius:22px;padding:2px;background:linear-gradient(160deg,var(--line2),rgba(159,125,232,.08) 50%,var(--line2));text-decoration:none;transition:transform .2s}
kk-home[part="page"] .card:hover{transform:translateY(-4px);background:linear-gradient(160deg,#ff7ab6,#8858ED 40%,#46e0ff 70%,#ffc64d)}
kk-home[part="page"] .card-in{border-radius:20px;background:var(--card);overflow:hidden;height:100%;display:flex;flex-direction:column}
kk-home[part="page"] .card .ph{position:relative;aspect-ratio:1;background:#0b0614}
kk-home[part="page"] .card .ph img{width:100%;height:100%;object-fit:cover}
kk-home[part="page"] .card .rb{position:absolute;left:12px;top:12px;font-family:var(--h);font-weight:800;font-size:11px;letter-spacing:.1em;text-transform:uppercase;padding:6px 10px;border-radius:999px;background:var(--pink);color:#1a0820}
kk-home[part="page"] .card .rb.gold{background:var(--gold)}
kk-home[part="page"] .card .rb.sale{background:var(--green)}
kk-home[part="page"] .card .ar{position:absolute;right:12px;top:12px;font-family:var(--h);font-weight:800;font-size:11px;letter-spacing:.08em;padding:6px 9px;border-radius:8px;background:rgba(6,5,6,.72);border:1px solid var(--line2)}
kk-home[part="page"] .card .meta{padding:16px 18px 18px;display:flex;flex-direction:column;gap:4px;flex:1}
kk-home[part="page"] .card b{font-family:var(--h);font-weight:900;font-size:20px;text-transform:uppercase;line-height:1.1}
kk-home[part="page"] .card .sub{color:var(--lav);font-weight:700}
kk-home[part="page"] .card .price{margin-top:auto;padding-top:10px;font-weight:700;color:var(--text)}
kk-home[part="page"] .card .price small{color:var(--soft);font-weight:600}
kk-home[part="page"] .empty{color:var(--soft)}
kk-home[part="page"] .scale{background:radial-gradient(900px 500px at 50% 100%,#2a1260,transparent 70%),var(--ink)}
kk-home[part="page"] .scalebar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:22px}
kk-home[part="page"] .lineup{position:relative;border-radius:24px;border:1px solid var(--line);background:linear-gradient(180deg,#0f0a1c,#160e2a);padding:28px 18px 0 62px;overflow-x:auto;scrollbar-width:none;overscroll-behavior-x:contain}
kk-home[part="page"] .lineup::-webkit-scrollbar{display:none}
kk-home[part="page"] .lineup.more{cursor:ew-resize}
kk-home[part="page"] .rows{position:relative;height:460px;display:flex;align-items:flex-end;gap:var(--gap,18px);padding:0 10px;width:max-content;min-width:100%}
kk-home[part="page"] .ruler{position:absolute;left:-50px;top:0;bottom:0;width:46px}
kk-home[part="page"] .ruler i{position:absolute;right:0;left:0;white-space:nowrap;border-top:1px solid rgba(201,180,255,.35);font-style:normal;font-size:12px;color:var(--soft);text-align:right;padding-right:6px;transform:translateY(-1px)}
kk-home[part="page"] .gridl{position:absolute;left:0;right:0;border-top:1px dashed rgba(159,125,232,.16)}
kk-home[part="page"] .toy{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;flex:none;height:100%;cursor:default}
kk-home[part="page"] .toy img{width:auto;filter:drop-shadow(0 0 1px rgba(255,255,255,.4));transition:height .45s cubic-bezier(.2,.8,.2,1),filter .2s}
kk-home[part="page"] .toy.g0 img{filter:drop-shadow(0 0 0 transparent) brightness(0) invert(78%) sepia(30%) saturate(900%) hue-rotate(215deg)}
kk-home[part="page"] .toy:hover img,kk-home[part="page"] .toy:focus-within img{filter:brightness(0) invert(70%) sepia(80%) saturate(2000%) hue-rotate(290deg) drop-shadow(0 0 12px rgba(255,122,182,.6))}
kk-home[part="page"] .can{width:calc(6.6 * var(--pc));height:calc(11.5 * var(--pc));border-radius:10px 10px 6px 6px;background:linear-gradient(90deg,#8d939c,#d7dbe1 40%,#9ea3ab);position:relative;transition:all .45s}
kk-home[part="page"] .can::before{content:"";position:absolute;left:12%;right:12%;top:-5px;height:7px;border-radius:4px;background:#b9bec6}
kk-home[part="page"] .lbl{position:absolute;bottom:-44px;left:50%;transform:translateX(-50%);text-align:center;white-space:nowrap;font-size:11.5px;line-height:1.25;color:var(--soft)}
kk-home[part="page"] .lbl b{display:block;font-family:var(--h);font-weight:800;color:#fff;font-size:12px;letter-spacing:.04em;text-transform:uppercase}
kk-home[part="page"] .floor{height:56px}
kk-home[part="page"] .scalenote{margin-top:14px;font-size:14px;color:var(--soft)}
kk-home[part="page"] .lab{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,4vw,56px);align-items:center}
kk-home[part="page"] .fam{display:grid;gap:18px;margin-top:26px}
kk-home[part="page"] .fam h3{font-size:14px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--lav);margin-bottom:8px}
kk-home[part="page"] .dots{display:flex;flex-wrap:wrap;gap:8px}
kk-home[part="page"] .dot{width:30px;height:30px;border-radius:50%;border:2px solid rgba(255,255,255,.18)}
kk-home[part="page"] .dot.gl{background-image:radial-gradient(rgba(255,255,255,.75) 1px,transparent 1.4px),radial-gradient(rgba(255,255,255,.5) 1px,transparent 1.4px);background-size:7px 7px,9px 9px;background-position:0 0,3px 4px}
kk-home[part="page"] .dot.uv{box-shadow:0 0 12px currentColor}
kk-home[part="page"] .chart{border-radius:22px;overflow:hidden;border:1px solid var(--line);transform:rotate(1.5deg);box-shadow:0 30px 60px rgba(0,0,0,.5)}
kk-home[part="page"] .split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,4vw,56px);align-items:center}
kk-home[part="page"] .phone{border-radius:28px;overflow:hidden;border:1px solid var(--line2);box-shadow:0 30px 70px rgba(70,30,160,.4)}
kk-home[part="page"] .steps{list-style:none;padding:0;margin:26px 0 0;display:grid;gap:14px;counter-reset:s}
kk-home[part="page"] .steps li{display:grid;grid-template-columns:44px minmax(0,1fr);gap:14px;align-items:start;color:var(--text)}
kk-home[part="page"] .steps li::before{counter-increment:s;content:counter(s);width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:var(--btn);font-family:var(--h);font-weight:900;font-size:18px;color:#fff}
kk-home[part="page"] .steps b{color:#fff}
kk-home[part="page"] .made{position:relative;background:#140a2c;overflow:hidden}
kk-home[part="page"] .made .drip{position:absolute;left:0;top:-2px;width:100%;height:auto;max-width:none;z-index:0;pointer-events:none}
kk-home[part="page"] .made .wrap{position:relative;z-index:1;padding-top:clamp(60px,9vw,130px)}
kk-home[part="page"] .made h2,kk-home[part="page"] .made .lede,kk-home[part="page"] .made .eyebrow{text-shadow:0 2px 14px rgba(20,8,50,.75)}
kk-home[part="page"] .made .eyebrow{color:#fff}
kk-home[part="page"] .facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:34px}
kk-home[part="page"] .fact{border-radius:20px;background:rgba(6,5,6,.45);border:1px solid var(--line);padding:22px}
kk-home[part="page"] .fact svg{width:34px;height:34px;color:var(--gold);margin-bottom:42px}
@media (max-width:600px){kk-home[part="page"] .fact svg{margin-bottom:0}}
kk-home[part="page"] .fact b{display:block;font-family:var(--h);font-weight:900;font-size:19px;text-transform:uppercase;margin:12px 0 6px;line-height:1.1}
kk-home[part="page"] .fact p{margin:0;color:var(--soft);font-size:16px}
kk-home[part="page"] .score{display:flex;align-items:center;gap:16px}
kk-home[part="page"] .score .big{font-family:var(--h);font-weight:900;font-size:56px;line-height:1}
kk-home[part="page"] .revs{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(290px,360px);gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:16px;scrollbar-width:thin;scrollbar-color:var(--btn) transparent}
kk-home[part="page"] .rev{scroll-snap-align:start;border-radius:22px;background:var(--card);border:1px solid var(--line);padding:22px;display:flex;flex-direction:column;gap:10px}
kk-home[part="page"] .rev h3{font-size:18px;font-weight:800}
kk-home[part="page"] .rev p{margin:0;color:var(--text)}
kk-home[part="page"] .rev footer{margin-top:auto;display:flex;justify-content:space-between;gap:10px;font-size:14px;color:var(--soft);padding-top:8px;border-top:1px solid var(--line)}
kk-home[part="page"] .rev footer a{color:var(--lav);font-weight:700;text-decoration:none}
kk-home[part="page"] .ver{color:var(--green);font-weight:700;font-size:13px}
kk-home[part="page"] .navbtns{display:flex;gap:8px}
kk-home[part="page"] .navbtns button{width:48px;height:48px;border-radius:50%;border:1.5px solid var(--line2);background:none}
kk-home[part="page"] .navbtns button:hover{border-color:var(--lav)}
kk-home[part="page"] .duo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
kk-home[part="page"] .promo{position:relative;border-radius:26px;overflow:hidden;padding:clamp(26px,3vw,40px);background:linear-gradient(140deg,#4B23A1,#22104a);border:1px solid var(--line2);min-height:300px;display:flex;flex-direction:column;justify-content:flex-end;isolation:isolate}
kk-home[part="page"] .promo img{position:absolute;right:-10%;top:-16%;width:70%;z-index:-1;transform:rotate(-6deg);opacity:.55}
kk-home[part="page"] .promo.vote{background:linear-gradient(140deg,#1d4a3a,#0f1f1a)}
kk-home[part="page"] .promo.vote img{width:30%;right:4%;top:8%;transform:none;opacity:.9}
kk-home[part="page"] .promo.vote h3,kk-home[part="page"] .promo.vote p{max-width:62%}
kk-home[part="page"] .promo h3{font-size:clamp(26px,2.8vw,38px);font-weight:900;text-transform:uppercase}
kk-home[part="page"] .promo p{color:var(--text);max-width:40ch;margin:8px 0 18px}
kk-home[part="page"] .join{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
kk-home[part="page"] .jbox{border-radius:24px;border:1px solid var(--line);background:var(--card);padding:clamp(24px,3vw,36px)}
kk-home[part="page"] .jbox h3{font-size:clamp(22px,2.2vw,30px);font-weight:900;text-transform:uppercase}
kk-home[part="page"] .jbox p{color:var(--soft)}
kk-home[part="page"] form.sub{display:flex;gap:10px;flex-wrap:wrap;margin-top:8px}
kk-home[part="page"] form.sub label{flex:1 1 220px;display:flex;flex-direction:column;gap:6px;font-weight:700;font-size:14px;color:var(--text)}
kk-home[part="page"] form.sub input{min-height:52px;border-radius:14px;border:1.5px solid var(--line2);background:#0b0614;color:#fff;padding:0 16px;font:inherit;font-size:16px}
kk-home[part="page"] form.sub input:focus{outline:3px solid var(--lav);outline-offset:1px}
kk-home[part="page"] form.sub .btn{align-self:flex-end}
kk-home[part="page"] .thanks{color:var(--green);font-weight:700;margin:10px 0 0}
kk-home[part="page"] .faq{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(24px,4vw,64px)}
kk-home[part="page"] details{border-bottom:1px solid var(--line)}
kk-home[part="page"] summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:16px;align-items:center;padding:20px 4px;font-family:var(--h);font-weight:800;font-size:18px}
kk-home[part="page"] summary::-webkit-details-marker{display:none}
kk-home[part="page"] summary::after{content:"+";flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;border:1.5px solid var(--line2);font-size:20px;color:var(--lav);transition:transform .2s}
kk-home[part="page"] details[open] summary::after{transform:rotate(45deg)}
kk-home[part="page"] details p{margin:0 4px 20px;color:var(--text);max-width:70ch}
kk-home[part="page"] footer.site{border-top:1px solid var(--line);background:#09060f;padding:56px 0 30px}
kk-home[part="page"] .fcols{display:grid;grid-template-columns:1.3fr repeat(3,minmax(0,1fr));gap:28px}
kk-home[part="page"] .fcols h4{font-family:var(--h);font-weight:800;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--lav);margin:0 0 12px}
kk-home[part="page"] .fcols ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
kk-home[part="page"] .fcols a{text-decoration:none;color:var(--text)}
kk-home[part="page"] .fcols a:hover{color:#fff}
kk-home[part="page"] .mono{width:88px;margin-bottom:14px}
kk-home[part="page"] .fine{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;padding-top:20px;font-size:14px;color:var(--soft)}
kk-home[part="page"] .fline{position:relative;height:3px;border-radius:3px;background:#8858ED;margin-top:40px}
kk-home[part="page"] .sleepy{position:absolute;right:3%;bottom:-2px;width:250px;height:auto;pointer-events:none;user-select:none}
@media (max-width:1100px){kk-home[part="page"] .fline{margin-top:150px}
kk-home[part="page"] .sleepy{width:220px;right:4%}}
@media (max-width:560px){kk-home[part="page"] .fline{margin-top:120px}
kk-home[part="page"] .sleepy{width:180px;right:2%}}
kk-home[part="page"] .ausmade{display:inline-flex;gap:12px;align-items:center;padding:8px 16px 8px 8px;border-radius:12px;border:1px solid var(--line2);font-weight:700;font-size:14px;margin-top:16px}
kk-home[part="page"] .aum{display:block;object-fit:contain;flex:none;filter:drop-shadow(0 3px 8px rgba(0,0,0,.35))}
kk-home[part="page"] .trust .aum{width:46px;height:41px}
kk-home[part="page"] .trust .t-au{grid-column:1/-1}
kk-home[part="page"] .fact.au .aum{width:80px;height:72px}
kk-home[part="page"] .ausmade .aum{width:54px;height:48px}
kk-home[part="page"] .rise{opacity:0;transform:translateY(18px);transition:opacity .6s,transform .6s}
kk-home[part="page"] .rise.in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){kk-home[part="page"] *{transition:none!important;scroll-behavior:auto!important}
kk-home[part="page"] .rise{opacity:1;transform:none}}
@media (max-width:1380px){kk-home[part="page"] .arr.prev{left:6px}
kk-home[part="page"] .arr.next{right:6px}}
@media (max-width:980px){kk-home[part="page"] .hero .wrap,kk-home[part="page"] .lab,kk-home[part="page"] .split,kk-home[part="page"] .faq{grid-template-columns:minmax(0,1fr)}
kk-home[part="page"] .bento{grid-template-columns:repeat(2,minmax(0,1fr))}
kk-home[part="page"] .t-knots{grid-column:span 2;min-height:340px}
kk-home[part="page"] .t-cyber{grid-column:span 2;grid-row:auto;min-height:300px}
kk-home[part="page"] .t-tiamat,kk-home[part="page"] .t-sole,kk-home[part="page"] .t-soda{grid-column:span 1}
kk-home[part="page"] .facts{grid-template-columns:repeat(2,minmax(0,1fr))}
kk-home[part="page"] .fcols{grid-template-columns:repeat(2,minmax(0,1fr))}
kk-home[part="page"] nav.main{display:none}
kk-home[part="page"] .menu{display:grid}
kk-home[part="page"] .brand .soc{display:none}
kk-home[part="page"] .icons{margin-left:auto}
kk-home[part="page"] .duo,kk-home[part="page"] .join{grid-template-columns:minmax(0,1fr)}

}
@media (max-width:600px){kk-home[part="page"]{font-size:16px}
kk-home[part="page"] .strip .wrap{gap:4px 16px;font-size:13px}
kk-home[part="page"] .strip span:nth-child(3){display:none}
kk-home[part="page"] .logo img{height:26px}
kk-home[part="page"] .aud{display:none}
kk-home[part="page"] .trust{grid-template-columns:minmax(0,1fr)}
kk-home[part="page"] .prow{grid-template-columns:minmax(0,1fr);gap:8px}
kk-home[part="page"] .stage{height:420px}
kk-home[part="page"] .nameplate b{font-size:22px}
kk-home[part="page"] .bento{grid-template-columns:minmax(0,1fr)}
kk-home[part="page"] .t-tiamat,kk-home[part="page"] .t-sole,kk-home[part="page"] .t-soda,kk-home[part="page"] .t-knots,kk-home[part="page"] .t-cyber{grid-column:span 1}
kk-home[part="page"] .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
kk-home[part="page"] .card b{font-size:16px}
kk-home[part="page"] .card .meta{padding:12px}
kk-home[part="page"] .card .kc{width:40px;height:40px;right:10px;bottom:10px}
kk-home[part="page"] .facts{grid-template-columns:minmax(0,1fr)}
kk-home[part="page"] .fcols{grid-template-columns:minmax(0,1fr)}
kk-home[part="page"] .arches{grid-auto-columns:minmax(150px,46%)}
kk-home[part="page"] .arr{display:none}
kk-home[part="page"] .shuffle{margin-left:0}
kk-home[part="page"] .tag3d{top:auto;bottom:14px;left:14px;font-size:11px}
kk-home[part="page"] .nameplate{left:14px;right:14px;top:14px}
kk-home[part="page"] .card .ar{display:none}
kk-home[part="page"] .arch b{font-size:14px;padding:12px 12px 16px}

}
kk-home[part="page"] .score .big{flex:none}
kk-home[part="page"] .score>span:last-child{min-width:0}
@media (max-width:760px){kk-home[part="page"] .score{gap:12px}
kk-home[part="page"] .score .big{font-size:44px}}
@media (max-width:760px){kk-home[part="page"] summary{font-size:14px;padding:13px 2px;gap:12px}
kk-home[part="page"] summary::after{width:26px;height:26px;font-size:16px}
kk-home[part="page"] details p{font-size:14px;margin:0 2px 14px}}
kk-home[part="page"]{display:block;width:100%;position:relative}
kk-home[part="page"] [id]{scroll-margin-top:110px}

kk-home[part="page"] .panel .prow.choose{display:block;padding-top:6px}kk-home[part="page"] .panel .prow.choose .btn{display:flex;width:100%}@media (max-width:560px){kk-home[part="page"] .panel .prow.choose .btn{font-size:13px;padding:0 12px;white-space:nowrap;min-height:46px}}`,ce=`

<!-- ================= HERO ================= -->
<section class="hero" aria-labelledby="h1">
  <div class="wrap">
    <div>
      <p class="eyebrow">Hand-poured fantasy toys \xB7 Brisbane, Australia</p>
      <h1 id="h1">Meet your next <em>Kreature.</em></h1>
      <p class="lede">Dragons, tentacles, wolves and unicorns \u2013 sculpted in-house, poured in body-safe platinum silicone and made to order in the colours you choose.</p>
      <div class="cta">
        <a class="btn" href="https://www.kinkykreatures.au/shop-kinky-kreatures">Shop the Kreatures</a>
        <a class="btn ghost" href="#scale">Find your size</a>
      </div>
      <div class="proof">
        <span class="stars" aria-hidden="true">\u2605\u2605\u2605\u2605\u2605</span><strong>4.9</strong><span>from 97 verified reviews</span>
      </div>
      <div class="trust">
        <div class="t-au"><img class="aum" src="__BASE__assets/home/img/australian-made.webp" alt="Australian Made logo" width="400" height="358">Australian Made Certified</div>
        <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3c3 4 6 7 6 11a6 6 0 01-12 0c0-4 3-7 6-11z"/></svg>Platinum-cured silicone \xB7 vegan</div>
        <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>Ships in 2\u20135 business days</div>
        <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M8 4v5"/></svg>3D &amp; AR on every toy</div>
      </div>
    </div>

    <div class="stagebox">
      <div class="stage">
        <span class="tag3d">Interactive 3D \xB7 drag to spin</span>
        <div class="nameplate" aria-live="polite"><b id="npName">Kraken</b><span id="npSub">The Tentacle \xB7 from <span data-aud="115">$115</span></span></div>
        <kk-toy-viewer id="hero3d" assets="__MODELS__" model="kraken" spin minimal></kk-toy-viewer>
      </div>
      <div class="panel">
        <div class="prow"><span class="plabel" id="lk">Kreature</span><div class="cscroll"><button class="cs prev" id="pprev" type="button" aria-label="Previous Kreatures"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><div class="chips" id="pick" role="group" aria-labelledby="lk"></div><button class="cs next" id="pnext" type="button" aria-label="More Kreatures"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div></div>
        <div class="prow choose"><a class="btn" id="npChoose" href="https://www.kinkykreatures.au/product-page/kraken-the-tentacle">Choose this Kreature \u2192</a></div>
      </div>
    </div>
  </div>
</section>

<!-- ================= CATEGORIES ================= -->
<section class="band cats" aria-labelledby="hc">
  <div class="wrap">
    <div class="head">
      <div><p class="eyebrow">Shop by type</p><h2 id="hc">Pick your poison</h2></div>
      <a class="link" href="https://www.kinkykreatures.au/shop-kinky-kreatures">See every Kreature \u2192</a>
    </div>
    <div class="archwrap"><button class="arr prev" type="button" id="aprev" aria-label="Previous types"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><div class="arches" id="arches"></div><button class="arr next" type="button" id="anext" aria-label="More types"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>
  </div>
</section>

<!-- ================= SPOTLIGHT ================= -->
<section class="band" aria-labelledby="hs" style="padding-top:20px">
  <div class="wrap">
    <div class="head">
      <div><p class="eyebrow">Fresh out of the mould</p><h2 id="hs">This month's favourites</h2></div>
    </div>
    <div class="bento">
      <a class="tile t-knots rise" href="https://www.kinkykreatures.au/product-page/cock-knots-wearable">
        <img class="bg" src="https://static.wixstatic.com/media/50feb9_3eba8b8c0e8340df90f1c4a1340b7726~mv2.jpg/v1/fill/w_1520,h_836,al_c,q_85/b-cock-knots.webp" alt="Six cock knot designs lined up" loading="lazy">
        <span class="rib gold">Most popular \xB7 \u2605 5.0</span>
        <h3>Cock Knots</h3>
        <p>Slip it on for a thrilling, canine-style knot \u2013 six designs, two fits, from <span data-aud="100">$100</span>.</p>
        <span class="link">Choose your knot \u2192</span>
      </a>
      <a class="tile t-cyber rise" href="https://www.kinkykreatures.au/product-page/cybertech-syndicatecollection" style="background:#1b1d22">
        <img class="bg" src="https://static.wixstatic.com/media/50feb9_764e10421d8b450aba402aa0aeccade4~mv2.jpg/v1/fill/w_760,h_836,al_c,q_85/b-cyber.webp" alt="" loading="lazy">
        <img class="fg" src="__BASE__assets/home/img/p-cybertech-syndicatecollection.webp" alt="Core Node, Matrix Root and Sub-Net" loading="lazy">
        <span class="rib green">New</span>
        <h3>Cyber Tech</h3>
        <p>Plug into the pleasure net \u2013 three cyberpunk pieces, from <span data-aud="100">$100</span>.</p>
        <span class="link">Jack in \u2192</span>
      </a>
      <a class="tile t-tiamat rise" href="https://www.kinkykreatures.au/product-page/tiamat-dragon-goddess-masturbator">
        <img class="bg" src="https://static.wixstatic.com/media/50feb9_950053525fb34c11a565df0cca2cb818~mv2.jpg/v1/fill/w_760,h_480,al_c,q_85/b-tiamat.webp" alt="Tiamat dragon goddess" loading="lazy">
        <span class="rib">New goddess</span>
        <h3>Tiamat</h3>
        <p>The five-headed dragon queen, as a hand-held masturbator. <span data-aud="135">$135</span>.</p>
      </a>
      <a class="tile t-sole rise" href="https://www.kinkykreatures.au/product-page/foot-fetish-sole">
        <img class="bg" src="https://static.wixstatic.com/media/50feb9_cf07f121ad804ab98281b1f949d86213~mv2.jpg/v1/fill/w_760,h_480,al_c,q_85/b-sole.webp" alt="Sculpted silicone foot" loading="lazy">
        <span class="rib green">New</span>
        <h3>Sole &amp; Duo Sole</h3>
        <p>For the love of feet, toes, heels and arches. From <span data-aud="215">$215</span>.</p>
      </a>
      <a class="tile t-soda rise" href="https://www.kinkykreatures.au/product-page/coke-monster-soda-can">
        <img class="bg" src="https://static.wixstatic.com/media/50feb9_b37214ffafd2475e915e9703dccbede0~mv2.jpg/v1/fill/w_760,h_480,al_c,q_85/b-soda.webp" alt="Soda can toy in a vending machine" loading="lazy">
        <span class="rib green">New</span>
        <h3>Soda Toys</h3>
        <p>Quench your thirst \u2013 soda or Monster can, in silicone. From <span data-aud="115">$115</span>.</p>
      </a>
    </div>
  </div>
</section>

<!-- ================= BESTIARY ================= -->
<!-- ================= TO SCALE ================= -->
<section class="band scale" id="scale" aria-labelledby="hz">
  <div class="wrap">
    <div class="head">
      <div><p class="eyebrow">Size them up</p><h2 id="hz">Every Kreature, to scale</h2><p class="lede">Real outlines from our 3D files, all at the same scale next to a 375 ml soda can. Glide your mouse across (or swipe) to see them all.</p></div>
    </div>
    <div class="scalebar" role="group" aria-label="Size">
      <button class="chip" type="button" data-sz="small" aria-pressed="false">Smallest</button>
      <button class="chip" type="button" data-sz="medium" aria-pressed="true">Medium</button>
      <button class="chip" type="button" data-sz="large" aria-pressed="false">Biggest</button>
    </div>
    <div class="lineup"><div class="rows" id="rows"></div><div class="floor"></div></div>
    <p class="scalenote">Heights include the suction-cup base. Each product page has the exact length, width and diameters for every size.</p>
  </div>
</section>

<!-- ================= COLOUR LAB ================= -->
<section class="band" aria-labelledby="hl">
  <div class="wrap lab">
    <div>
      <p class="eyebrow">Made to order</p>
      <h2 id="hl">Pour it your way</h2>
      <p class="lede">Pick up to two colours or glitters for every toy \u2013 or leave it blank and we'll choose a stunning combo for you. Then choose your density: soft, or ultra soft.</p>
      <div class="fam" id="fam"></div>
      <div class="cta"><a class="btn" href="#top">Spin every Kreature in 3D</a></div>
    </div>
    <img class="chart" src="__BASE__assets/home/img/colour-chart.webp" alt="Kinky Kreatures colour and glitter chart" loading="lazy">
  </div>
</section>

<!-- ================= AR ================= -->
<section class="band" style="background:#0d0820" aria-labelledby="ha">
  <div class="wrap split">
    <img class="phone" src="__BASE__assets/home/img/ar-icon.webp" alt="A Kreature shown full size on a bedside table through a phone camera" loading="lazy">
    <div>
      <p class="eyebrow">Augmented reality</p>
      <h2 id="ha">See it in your room first</h2>
      <p class="lede">Fantasy toys are hard to judge from photos. So every Kreature opens in your room at its real size \u2013 on the bed, the desk, in your hand.</p>
      <ol class="steps">
        <li><span><b>Open any toy</b> and tap \u201CView large in your room\u201D.</span></li>
        <li><span><b>Point your phone</b> at a flat surface \u2013 it lands at true size.</span></li>
        <li><span><b>Walk around it</b>, switch sizes, then order the one that fits.</span></li>
      </ol>
    </div>
  </div>
</section>

<!-- ================= MADE IN BRISBANE ================= -->
<section class="band made" aria-labelledby="hm">
  <img class="drip" src="__BASE__assets/home/img/b-drip.webp" alt="" aria-hidden="true">
  <div class="wrap">
    <p class="eyebrow">Our story</p>
    <h2 id="hm">Sculpted, poured &amp; finished in Brisbane</h2>
    <p class="lede">Kinky Kreatures is an indie fantasy toy maker in Brisbane, Queensland, and Australia's only Australian Made Certified adult toy company. Every Kreature is designed in-house and hand-poured to order \u2013 a safe, inclusive space for our LGBTQ+ and kinky community to explore.</p>
    <div class="facts">
      <div class="fact rise au"><img class="aum" src="__BASE__assets/home/img/australian-made.webp" alt="Australian Made logo" width="400" height="358"><b>Australian Made &amp; Owned</b><p>Certified \u2013 look for the green kangaroo. Prices in AUD, no import fees.</p></div>
      <div class="fact rise"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3c3 4 6 7 6 11a6 6 0 01-12 0c0-4 3-7 6-11z"/></svg><b>Platinum silicone</b><p>100% platinum-cured, body-safe and vegan. No animal products, ever.</p></div>
      <div class="fact rise"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><b>Fast pours</b><p>Made to order and shipped in 2\u20135 business days \u2013 no months-long queue.</p></div>
      <div class="fact rise"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M3 11h18M9 7V4h6v3"/></svg><b>Discreet</b><p>Plain, unmarked packaging with a discreet sender name. Nobody knows what\u2019s inside.</p></div>
    </div>
  </div>
</section>

<!-- ================= REVIEWS ================= -->
<section class="band" aria-labelledby="hr">
  <div class="wrap">
    <div class="head">
      <div><p class="eyebrow">Reviews</p><h2 id="hr">Loved by 97 Kreature keepers</h2></div>
      <div class="score"><span class="big">4.9</span><span><span class="stars" aria-label="4.9 out of 5 stars">\u2605\u2605\u2605\u2605\u2605</span><br><span class="sample">92 five-star \xB7 94 verified buyers</span></span>
        <div class="navbtns"><button type="button" id="rp" aria-label="Previous reviews">\u2190</button><button type="button" id="rn" aria-label="Next reviews">\u2192</button></div></div>
    </div>
    <div class="revs" id="revs" tabindex="0" aria-label="Customer reviews"></div>
  </div>
</section>

<!-- ================= CARDS + VOTE ================= -->
<section class="band" style="padding-top:10px" aria-label="Collect and vote">
  <div class="wrap duo">
    <div class="promo rise">
      <img src="__BASE__assets/home/img/b-cards.webp" alt="" aria-hidden="true" loading="lazy">
      <p class="eyebrow">In every box</p>
      <h3>Collect the Kreature cards</h3>
      <p>Every order comes with a little catalogue and a Kreature trading card. Gotta collect 'em all.</p>
      <a class="btn ghost" href="https://www.kinkykreatures.au/shop-kinky-kreatures" style="align-self:flex-start">Start your collection</a>
    </div>
    <div class="promo vote rise">
      <img src="__BASE__assets/home/img/x-kraken.webp" alt="" aria-hidden="true" loading="lazy">
      <p class="eyebrow" style="color:var(--green)">Coming soon</p>
      <h3>What should we make next?</h3>
      <p>New Kreatures are always in the works. Vote for the next design and be first to know when it drops.</p>
      <a class="btn" href="#join" style="align-self:flex-start;background:#2fa36f">Cast your vote</a>
    </div>
  </div>
</section>

<!-- ================= JOIN ================= -->
<section class="band" id="join" style="padding-top:10px" aria-label="Stay in touch">
  <div class="wrap join">
    <div class="jbox">
      <p class="eyebrow">Newsletter</p>
      <h3>New Kreatures, first</h3>
      <p>Get new designs and special offers in your inbox. No spam, unsubscribe any time.</p>
      <form class="sub" id="news">
        <label for="em">Email address<input id="em" type="email" required autocomplete="email" placeholder="you@example.com"></label>
        <button class="btn" type="submit">Sign me up</button>
      </form>
      <p class="thanks" id="thx" hidden>Thanks \u2013 you're on the list!</p>
    </div>
    <div class="jbox">
      <p class="eyebrow">Affiliates &amp; influencers</p>
      <h3>Share Kreatures, get paid</h3>
      <p>Join our affiliate program and earn on every sale made through your link. Perfect for creators and reviewers.</p>
      <a class="btn ghost" href="#join">Join the affiliate program</a>
    </div>
  </div>
</section>

<!-- ================= FAQ ================= -->
<section class="band" id="faq" aria-labelledby="hf" style="background:#0d0820">
  <div class="wrap faq">
    <div>
      <p class="eyebrow">Good to know</p>
      <h2 id="hf">Questions, answered</h2>
      <p class="lede">Still stuck? Email <b>contact@kinkykreatures.au</b> and a real human in Brisbane will get back to you.</p>
    </div>
    <div>
      <details open><summary>Are these toys really made in Australia?</summary><p>Yes. Every Kinky Kreatures toy is designed and hand-poured locally in Brisbane, Queensland. We're 100% Australian Made and Owned Certified \u2013 look for the green kangaroo across the site \u2013 and the only Australian Made adult toy company in Australia.</p></details>
      <details><summary>How are you different from Bad Dragon?</summary><p>We're a Brisbane indie maker, priced in AUD, so Aussie and Kiwi buyers skip big international shipping, exchange rates and customs delays. Our range is tighter and our pours are fast \u2013 most orders ship in 2\u20135 business days. And every toy has 3D and AR sizing, so you can see its true size before you buy.</p></details>
      <details><summary>How do I pick the right size?</summary><p>Every toy page has a 3D model you can spin, measure with a ring gauge, and compare with a soda or Monster can. Tap \u201CView large in your room\u201D to see it at real size on your phone, and check the size table for exact lengths and diameters.</p></details>
      <details><summary>What are the toys made of? Are they vegan?</summary><p>100% platinum-cured, body-safe silicone. It contains no animal products or by-products, so every Kreature is vegan-friendly.</p></details>
      <details><summary>How is my order packaged?</summary><p>In plain, unmarked packaging with a discreet sender name \u2013 nothing on the box says what\u2019s inside. If you order from overseas, customs paperwork will carry a generic but honest description such as \u201Csilicone sculpture\u201D.</p></details>
      <details><summary>How do I care for my Kreature?</summary><p>Wash it with warm water and mild soap or a toy cleaner, let it dry fully and store it somewhere clean. Our Toy Care page has the full guide.</p></details>
    </div>
  </div>
</section>

`;function he(o,e){let t="https://www.kinkykreatures.au/shop-kinky-kreatures",a={dildos:"https://www.kinkykreatures.au/fantasy-dildos",masturbators:"https://www.kinkykreatures.au/fantasy-masturbators","cock-knots":"https://www.kinkykreatures.au/fantasy-cock-knots",sheaths:"https://www.kinkykreatures.au/sheaths",grinders:"https://www.kinkykreatures.au/fantasy-grinding-matts","butt-plugs":"https://www.kinkykreatures.au/fantasy-butt-plugs","grinder-gloves":"https://www.kinkykreatures.au/fantasy-grinder-gloves",objects:"https://www.kinkykreatures.au/objects",merch:"https://www.kinkykreatures.au/kreature-merch"},k="https://www.kinkykreatures.au/product-page/",g=i=>String(i).replace(/[&<>"']/g,d=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[d]),n={"the-black-lotus-masturbator":"black-lotus","draco-the-lava-dragon":"draco","giga-the-cut-flared-dragon-dildo":"giga","horned-devil-the-katerpillar":"horned-devil","kaden-the-dragon-tail":"kaden","kaio-the-wolf":"kaio","kraken-the-tentacle":"kraken","krescent-the-unicorn":"krescent","kristal-the-dragon-egg":"kristal","saddleback-the-kataterpillar":"saddleback","zilla-the-dragon":"zilla"},s=i=>n[i]?`${o}assets/kreatures/${n[i]}.svg`:"",x=[["kraken-the-tentacle","Kraken","The Tentacle",115,"",["dildos","grinders"],1],["cock-knots-wearable","Cock Knots","Wearable",100,"Most popular",["wearables"],1],["zilla-the-dragon","Zilla","The Dragon",115,"",["dildos"],1],["kaio-the-wolf","Kaio","The Wolf",90,"",["dildos"],1],["krescent-the-unicorn","Krescent","The Unicorn",115,"",["dildos"],1],["giga-the-cut-flared-dragon-dildo","Giga","Cut & Flared Dragon",120,"",["dildos"],1],["draco-the-lava-dragon","Draco","The Lava Dragon",145,"",["dildos","grinders"],1],["kaden-the-dragon-tail","Kaden","The Dragon Tail",185,"",["dildos","masturbators"],1],["cybertech-syndicatecollection","Cyber Tech","Syndicate Collection",100,"New",["dildos","wearables"],1],["tiamat-dragon-goddess-masturbator","Tiamat","Dragon Goddess",135,"",["masturbators"],1],["the-black-lotus-masturbator","The Black Lotus","Masturbator",135,"",["masturbators"],1],["kristal-the-dragon-egg","Kristal","The Dragon Egg",135,"",["plugs"],1],["octoplug-butt-plug","Octoplug","Butt Plug",85,"",["plugs"],1],["slime-monster-knot","Slime","Monster Knot",115,"",["dildos"],1],["dragon-sheath-wearable","Dragon Sheath","Wearable",105,"",["wearables"],1],["horned-devil-the-katerpillar","Horned Devil","The Katerpillar",245,"",["grinders"],1],["saddleback-the-kataterpillar","Saddleback","The Katerpillar",200,"",["grinders"],1],["tentacle-vibe-wrap","Tentacle","Vibe Wrap",115,"",["wearables"],1],["tentacle-masturbator-glove","Tentacle","Grinding Glove",95,"",["grinders"],1],["foot-fetish-sole","Sole","Foot Fetish",215,"New",["dildos"],1],["silicone-feet-fetish","Duo Sole","Feet Fetish",250,"New",["dildos"],1],["coke-monster-soda-can","Soda or Monster","Drink Can",115,"New",["dildos"],0],["tentacle-hoodie-unisex","Tentacle Hoodie","Unisex",85,"Sale",["merch"],0],["kinky-octopus-t-shirt","Kinky Octopus","T-shirt",40,"Sale",["merch"],0],["play-pony-underwear-ladies","Ladies Underwear","3 pack \xB7 pick 3 designs",40,"",["merch"],0]],h=[["dildos","Dildos","Dragons, wolves & more"],["masturbators","Masturbators","Tiamat, Black Lotus"],["cock-knots","Cock Knots","6 designs"],["sheaths","Sheaths","Dragon Sheath"],["grinders","Grinders","Katerpillars & more"],["butt-plugs","Butt Plugs","Eggs & Octoplug"],["vibe-wraps","Vibe Wraps","Tentacle wrap"],["grinder-gloves","Grinder Gloves","Tentacle glove"],["objects","Objects","Soda & Monster"],["merch","Merch","Tees, hoodies, undies"]],G={dildos:"dildos",masturbators:"masturbators","cock-knots":"wearables",sheaths:"wearables",grinders:"grinders","butt-plugs":"plugs","vibe-wraps":"wearables","grinder-gloves":"grinders",objects:"dildos",merch:"merch"},m=document.getElementById("arches");m.innerHTML=h.map(([i,d,f])=>`<a class="arch" href="${a[i]||t}" data-cat="${i}"><img src="${o}assets/home/img/cat-${i}.webp" alt="" loading="lazy"><b>${g(d)}<small>${g(f)}</small></b></a>`).join("");{let i=document.getElementById("aprev"),d=document.getElementById("anext"),f=()=>{let c=m.scrollWidth-m.clientWidth;i.disabled=m.scrollLeft<4,d.disabled=m.scrollLeft>c-4},v=c=>m.scrollBy({left:c*m.clientWidth*.8,behavior:"smooth"});i.addEventListener("click",()=>v(-1)),d.addEventListener("click",()=>v(1)),m.addEventListener("scroll",f,{passive:!0}),new ResizeObserver(f).observe(m),f();let b=null,S=!1;m.addEventListener("pointerdown",c=>{c.pointerType==="mouse"&&(b={x:c.clientX,l:m.scrollLeft},S=!1)}),window.addEventListener("pointermove",c=>{if(!b)return;let D=c.clientX-b.x;Math.abs(D)>5&&(S=!0,m.classList.add("dragging")),S&&(m.scrollLeft=b.l-D)}),window.addEventListener("pointerup",()=>{b&&(b=null,setTimeout(()=>m.classList.remove("dragging"),0))}),m.addEventListener("click",c=>{S&&(c.preventDefault(),c.stopImmediatePropagation(),S=!1)},!0),m.addEventListener("dragstart",c=>c.preventDefault())}let y=[["kraken","Kraken","The Tentacle",115,"kraken-the-tentacle"],["cock-knots","Cock Knots","Wearable",100,"cock-knots-wearable"],["zilla","Zilla","The Dragon",115,"zilla-the-dragon"],["kaio","Kaio","The Wolf",90,"kaio-the-wolf"],["krescent","Krescent","The Unicorn",115,"krescent-the-unicorn"],["giga","Giga","Cut & Flared Dragon",120,"giga-the-cut-flared-dragon-dildo"],["draco","Draco","The Lava Dragon",145,"draco-the-lava-dragon"],["cyber-tech","Cyber Tech","Syndicate Collection",100,"cybertech-syndicatecollection"],["tiamat","Tiamat","Dragon Goddess",135,"tiamat-dragon-goddess-masturbator"],["black-lotus","The Black Lotus","Masturbator",135,"the-black-lotus-masturbator"],["kristal","Kristal","The Dragon Egg",135,"kristal-the-dragon-egg"],["octoplug","Octoplug","Butt Plug",85,"octoplug-butt-plug"],["slime","Slime","Monster Knot",115,"slime-monster-knot"],["dragon-sheath","Dragon Sheath","Wearable",105,"dragon-sheath-wearable"],["horned-devil","Horned Devil","The Katerpillar",245,"horned-devil-the-katerpillar"],["saddleback","Saddleback","The Katerpillar",200,"saddleback-the-kataterpillar"],["vibe-wrap","Vibe Wrap","Tentacle",115,"tentacle-vibe-wrap"],["grinder-glove","Grinding Glove","Tentacle",95,"tentacle-masturbator-glove"],["sole","Sole","Foot Fetish",215,"foot-fetish-sole"],["duo-sole","Duo Sole","Feet Fetish",250,"silicone-feet-fetish"],["kaden","Kaden","The Dragon Tail",185,"kaden-the-dragon-tail"]],E=document.getElementById("hero3d"),p=document.getElementById("pick");p.innerHTML=y.map((i,d)=>`<button class="chip" type="button" data-h="${d}" aria-pressed="${d===0}">${g(i[1])}</button>`).join("");let z=()=>{};z(y[0][4]);{let i=document.getElementById("pprev"),d=document.getElementById("pnext"),f=()=>{let c=p.scrollWidth-p.clientWidth;i.disabled=p.scrollLeft<4,d.disabled=p.scrollLeft>c-4},v=c=>p.scrollBy({left:c*p.clientWidth*.7,behavior:"smooth"});i.addEventListener("click",()=>v(-1)),d.addEventListener("click",()=>v(1)),p.addEventListener("scroll",f,{passive:!0}),new ResizeObserver(f).observe(p),f();let b=null,S=!1;p.addEventListener("pointerdown",c=>{c.pointerType==="mouse"&&(b={x:c.clientX,l:p.scrollLeft},S=!1)}),window.addEventListener("pointermove",c=>{if(!b)return;let D=c.clientX-b.x;Math.abs(D)>5&&(S=!0,p.classList.add("dragging")),S&&(p.scrollLeft=b.l-D)}),window.addEventListener("pointerup",()=>{b&&(b=null,setTimeout(()=>p.classList.remove("dragging"),0))}),p.addEventListener("click",c=>{S&&(c.preventDefault(),c.stopImmediatePropagation(),S=!1)},!0),p.addEventListener("dragstart",c=>c.preventDefault())}p.addEventListener("click",i=>{let d=i.target.closest("[data-h]");if(!d)return;let f=y[+d.dataset.h];p.querySelectorAll("[data-h]").forEach(v=>v.setAttribute("aria-pressed",String(v===d)));{let v=d.getBoundingClientRect().left-p.getBoundingClientRect().left+p.scrollLeft,b=v+d.offsetWidth;(v<p.scrollLeft||b>p.scrollLeft+p.clientWidth)&&p.scrollTo({left:v-(p.clientWidth-d.offsetWidth)/2,behavior:"smooth"})}E.setAttribute("model",f[0]),document.getElementById("npName").textContent=f[1],document.getElementById("npSub").innerHTML=`${g(f[2])} \xB7 from <span data-aud="${f[3]}">$${f[3]}</span>`,window.__kkLocalise&&window.__kkLocalise(),document.getElementById("npChoose").href=k+f[4],z(f[4])});let F={kraken:["Kraken",{small:"xsmall",medium:"medium",large:"large"}],krescent:["Krescent",{small:"small",medium:"medium",large:"large"}],giga:["Giga",{small:"small",medium:"medium",large:"large"}],kaio:["Kaio",{small:"xsmall",medium:"medium",large:"xlarge"}],"cyber-tech":["Core Node",{small:"core-node",medium:"core-node",large:"core-node"}],kaden:["Kaden",{small:"small",medium:"small",large:"large"}],draco:["Draco",{small:"small",medium:"medium",large:"large"}],zilla:["Zilla",{small:"small",medium:"medium",large:"large"}],slime:["Slime",{small:"main",medium:"main",large:"main"}],octoplug:["Octoplug",{small:"small",medium:"medium",large:"large"}],kristal:["Kristal",{small:"small",medium:"medium",large:"large"}]},C={"kraken-xsmall":[20.9,9.1],"kraken-medium":[29.7,11.3],"kraken-large":[30,11.4],"zilla-small":[14.9,8],"zilla-medium":[20.8,10.3],"zilla-large":[29.1,13.7],"kaio-xsmall":[17.7,9.1],"kaio-medium":[21.5,9.2],"kaio-xlarge":[30.3,12.3],"krescent-small":[20.1,8],"krescent-medium":[28,11.2],"krescent-large":[37.1,14.8],"draco-small":[22.3,13.2],"draco-medium":[25.7,15],"draco-large":[29.3,15.1],"giga-small":[20.5,8.4],"giga-medium":[27.7,11.7],"giga-large":[34.5,14.1],"kristal-small":[13.4,12.4],"kristal-medium":[15.3,12.5],"kristal-large":[17.7,12.4],"octoplug-small":[9.7,6.9],"octoplug-medium":[14.5,10.4],"octoplug-large":[19.6,13.9],"kaden-small":[29.7,11.5],"kaden-large":[29.7,11.4],"slime-main":[19.1,10.5],"cyber-tech-core-node":[23.5,10.5]},T=document.getElementById("rows"),M=40,u=T.parentElement;function r(i){let d=Object.entries(F).map(([B,[,P]])=>`${B}-${P[i]}`),f=6.6+d.reduce((B,P)=>B+C[P][1],0),v=18,b=d.length+1,S=u.clientWidth-62-18-60-v*(b-1),c=Math.max(7,Math.min(460/M,S/f)),D=Math.round(M*c);T.style.height=D+"px",T.style.setProperty("--pc",c+"px"),T.style.setProperty("--gap",v+"px");let O='<div class="ruler" aria-hidden="true">'+[0,5,10,15,20,25,30,35,40].map(B=>`<i style="top:${D-B*c}px">${B} cm</i>`).join("")+"</div>";O+=[10,20,30,40].map(B=>`<div class="gridl" style="top:${D-B*c}px" aria-hidden="true"></div>`).join(""),O+='<div class="toy"><div class="can" role="img" aria-label="375 ml soda can, 11.5 cm"></div><span class="lbl"><b>Soda can</b>11.5 cm</span></div>',O+=Object.entries(F).map(([B,[P,ye]])=>{let re=`${B}-${ye[i]}`,[W,Ne]=C[re];return`<div class="toy" tabindex="0" title="${g(P)} \u2013 ${W} cm tall"><img src="${o}assets/home/sil/${re}.png" alt="${g(P)} outline, ${W} cm tall" style="height:${W*c}px"><span class="lbl"><b>${g(P)}</b>${W} cm</span></div>`}).join(""),T.innerHTML=O}let l="medium";document.querySelector(".scalebar").addEventListener("click",i=>{let d=i.target.closest("[data-sz]");d&&(l=d.dataset.sz,document.querySelectorAll("[data-sz]").forEach(f=>f.setAttribute("aria-pressed",String(f===d))),r(l))});let w=0;new ResizeObserver(()=>{u.clientWidth!==w&&(w=u.clientWidth,r(l))}).observe(u),r(l);{let i=0,d=0,f=()=>{let b=i-u.scrollLeft;u.scrollLeft+=b*.18,d=Math.abs(b)>.5?requestAnimationFrame(f):0},v=()=>u.classList.toggle("more",u.scrollWidth>u.clientWidth+2);new ResizeObserver(v).observe(u),v(),u.addEventListener("pointermove",b=>{if(b.pointerType!=="mouse")return;let S=u.scrollWidth-u.clientWidth;if(S<=0)return;let c=u.getBoundingClientRect();i=Math.min(1,Math.max(0,(b.clientX-c.left-60)/(c.width-120)))*S,d||(d=requestAnimationFrame(f))})}let _=[["Solid",[["Black","#1E1A26"],["White","#E8E2DA"],["Violet","#4B2BB8"],["Purple","#7A3FC9"],["Red","#B3202E"],["Blue","#1F4FD1"],["Aqua","#1A8FA3"],["Green","#2E9E4F"],["Pink","#F05497"],["Yellow","#F2C531"]],""],["Glitter",[["Black","#191723"],["White","#E8DBD3"],["Silver","#979296"],["Red","#AB2530"],["Blue","#142F9A"],["Aqua","#1A6372"],["Purple","#9E2F96"],["Hot pink","#941E58"],["Gold","#C6A627"],["Neon pink","#B10C6E"]],"gl"],["Fluorescent",[["Pink","#F05497"],["Yellow","#F9F25C"],["Orange","#FBA748"],["Green","#A1DD33"],["Blue","#34D0EF"]],""],["UV \xB7 glows in the dark",[["Pink","#FE447E"],["Yellow","#D5E020"],["Orange","#F6941E"],["Green","#89D600"],["Blue","#00AFF0"]],"uv"]];document.getElementById("fam").innerHTML=_.map(([i,d,f])=>`<div><h3>${g(i)}</h3><div class="dots">${d.map(([v,b])=>`<span class="dot ${f}" style="background-color:${b};color:${b}" role="img" aria-label="${g(i+" "+v)}" title="${g(i+" "+v)}"></span>`).join("")}</div></div>`).join("");let K=[["WOW WOW WOW!","For my first foray into fantasy toys, I decided to go with DRACO and to say I was not disappointed would be an understatement! Delivery was the fastest I think I\u2019ve ever received an item. Exactly 3 days from ordering to delivery.","Liam","Draco","draco-the-lava-dragon","Apr 2026"],["Fantastic!","Quality at every measure. Sizing options meant an excellent fit, silicone was perfect balance of flex & firm, anchor ring was snug without being constricting, internal ribbing on knot means no loss of sensation. Four thumbs up.","David","Cock Knots","cock-knots-wearable","May 2026"],["Beautiful design, great quality","It\u2019s very soft, which makes it comfortable and easy to enjoy. I ordered the Violet + Glitter Neon Pink in Medium (Soft), and the colour combination looks so beautiful.","Kristina","Kraken","kraken-the-tentacle","Jul 2026"],["Extremely impressed!","Large Giga in ultra-soft is basically the perfect big boy. Whilst the measurements may look a bit crazy, the combination of design and softness make him surprisingly easy to take.","Steven","Giga","giga-the-cut-flared-dragon-dildo","Nov 2025"],["I dig it!","Super quick turnaround time. I was initially intimidated by the price but when I saw the size in person I understood why! I also really enjoyed the little catalogue and trading cards included.","Ollie","Horned Devil","horned-devil-the-katerpillar","Jul 2026"],["Spectacular!","Just came in, it\u2019s just like I ordered. A translucent white with a light yellow stamen. Its feel is firm and flexible. The experience is definitely worth the price.","Steve","The Black Lotus","the-black-lotus-masturbator","Nov 2026"],["Absolutely delectable","Exceptional turn around time and super kind!!! Great quality product + fantastic feeling :) We both love it.","Georgia","Dragon Sheath","dragon-sheath-wearable","Sep 2026"],["Unique among my collection","Probably the smoothest in my collection, and the only one in the general horse-ish kind of design. Fun to use, and less friction makes it easier to use by hand.","David","Krescent","krescent-the-unicorn","Apr 2026"]],I=document.getElementById("revs");I.innerHTML=K.map(([i,d,f,v,b,S])=>`<article class="rev"><span class="stars" aria-label="5 out of 5 stars">\u2605\u2605\u2605\u2605\u2605</span><h3>${g(i)}</h3><p>${g(d)}</p><footer><span><b style="color:#fff">${g(f)}</b> \xB7 <span class="ver">Verified</span> \xB7 ${g(S)}</span><a href="${k+b}">${g(v)} \u2192</a></footer></article>`).join("");let $=i=>I.scrollBy({left:i*Math.min(I.clientWidth,740),behavior:"smooth"});document.getElementById("rp").addEventListener("click",()=>$(-1)),document.getElementById("rn").addEventListener("click",()=>$(1)),I.addEventListener("keydown",i=>{i.key==="ArrowRight"&&$(1),i.key==="ArrowLeft"&&$(-1)}),document.getElementById("news").addEventListener("submit",i=>{i.preventDefault(),e.subscribe(i.target)});let te=new IntersectionObserver(i=>i.forEach(d=>{d.isIntersecting&&(d.target.classList.add("in"),te.unobserve(d.target))}),{threshold:.12});document.querySelectorAll(".rise").forEach(i=>te.observe(i))}function ge(){if(window.self===window.top||window.__kkSandboxFit)return;window.__kkSandboxFit=!0;let o=document.createElement("style");o.textContent="html,body{height:auto!important;min-height:0!important;margin:0}",(document.head||document.documentElement).appendChild(o)}ge();var me=document.currentScript&&document.currentScript.src||"",Be="v50",N=/\/dist\/kk-home(\.min)?\.js(\?.*)?$/.test(me)?me.replace(/dist\/kk-home(\.min)?\.js(\?.*)?$/,""):"https://cdn.jsdelivr.net/gh/AusFlexDesigns/kinky-kreatures-3d@"+Be+"/",ze=N+"dist/kk-viewer.js",ke="https://www.kinkykreatures.au/product-page/",A=o=>String(o).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),J={"the-black-lotus-masturbator":"black-lotus","draco-the-lava-dragon":"draco","giga-the-cut-flared-dragon-dildo":"giga","horned-devil-the-katerpillar":"horned-devil","kaden-the-dragon-tail":"kaden","kaio-the-wolf":"kaio","kraken-the-tentacle":"kraken","krescent-the-unicorn":"krescent","kristal-the-dragon-egg":"kristal","saddleback-the-kataterpillar":"saddleback","zilla-the-dragon":"zilla"},Fe=[["kraken-the-tentacle","Kraken","The Tentacle",115,"",["dildos","grinders"],1],["cock-knots-wearable","Cock Knots","Wearable",100,"Most popular",["wearables"],1],["zilla-the-dragon","Zilla","The Dragon",115,"",["dildos"],1],["kaio-the-wolf","Kaio","The Wolf",90,"",["dildos"],1],["krescent-the-unicorn","Krescent","The Unicorn",115,"",["dildos"],1],["giga-the-cut-flared-dragon-dildo","Giga","Cut & Flared Dragon",120,"",["dildos"],1],["draco-the-lava-dragon","Draco","The Lava Dragon",145,"",["dildos","grinders"],1],["kaden-the-dragon-tail","Kaden","The Dragon Tail",185,"",["dildos","masturbators"],1],["cybertech-syndicatecollection","Cyber Tech","Syndicate Collection",100,"New",["dildos","wearables"],1],["tiamat-dragon-goddess-masturbator","Tiamat","Dragon Goddess",135,"",["masturbators"],1],["the-black-lotus-masturbator","The Black Lotus","Masturbator",135,"",["masturbators"],1],["kristal-the-dragon-egg","Kristal","The Dragon Egg",135,"",["plugs"],1],["octoplug-butt-plug","Octoplug","Butt Plug",85,"",["plugs"],1],["slime-monster-knot","Slime","Monster Knot",115,"",["dildos"],1],["dragon-sheath-wearable","Dragon Sheath","Wearable",105,"",["wearables"],1],["horned-devil-the-katerpillar","Horned Devil","The Katerpillar",245,"",["grinders"],1],["saddleback-the-kataterpillar","Saddleback","The Katerpillar",200,"",["grinders"],1],["tentacle-vibe-wrap","Tentacle","Vibe Wrap",115,"",["wearables"],1],["tentacle-masturbator-glove","Tentacle","Grinding Glove",95,"",["grinders"],1],["foot-fetish-sole","Sole","Foot Fetish",215,"New",["dildos"],1],["silicone-feet-fetish","Duo Sole","Feet Fetish",250,"New",["dildos"],1],["coke-monster-soda-can","Soda or Monster","Drink Can",115,"New",["dildos"],0],["tentacle-hoodie-unisex","Tentacle Hoodie","Unisex",85,"Sale",["merch"],0],["kinky-octopus-t-shirt","Kinky Octopus","T-shirt",40,"Sale",["merch"],0],["play-pony-underwear-ladies","Ladies Underwear","3 pack \xB7 pick 3 designs",40,"",["merch"],0]],_e=[["all","All"],["dildos","Dildos"],["masturbators","Masturbators"],["wearables","Knots, sheaths & wraps"],["grinders","Grinders"],["plugs","Plugs & eggs"],["merch","Merch"]],X=[["kraken","Kraken","The Tentacle",115,"kraken-the-tentacle"],["zilla","Zilla","The Dragon",115,"zilla-the-dragon"],["kaio","Kaio","The Wolf",90,"kaio-the-wolf"],["krescent","Krescent","The Unicorn",115,"krescent-the-unicorn"],["draco","Draco","The Lava Dragon",145,"draco-the-lava-dragon"],["giga","Giga","Cut & Flared Dragon",120,"giga-the-cut-flared-dragon-dildo"],["kristal","Kristal","The Dragon Egg",135,"kristal-the-dragon-egg"],["tiamat","Tiamat","Dragon Goddess",135,"tiamat-dragon-goddess-masturbator"]],j=[["Violet","#4B2BB8"],["Purple","#7A3FC9"],["Black","#1E1A26"],["Red","#B3202E"],["Blue","#1F4FD1"],["Aqua","#1A8FA3"],["Green","#2E9E4F"],["Pink","#F05497"],["Gold","#C6A627"],["White","#E8E2DA"]],U=[["None",""],["Hot pink","#FF5FA2"],["UV yellow","#D5E020"],["UV blue","#00AFF0"],["UV green","#89D600"],["Neon orange","#F18004"],["Glitter silver","#B8B3BC"],["Glitter gold","#E0C04A"],["Black","#16131D"],["White","#F1ECE6"]],ue={kraken:["Kraken",{small:"xsmall",medium:"medium",large:"large"}],krescent:["Krescent",{small:"small",medium:"medium",large:"large"}],giga:["Giga",{small:"small",medium:"medium",large:"large"}],kaio:["Kaio",{small:"xsmall",medium:"medium",large:"xlarge"}],"cyber-tech":["Core Node",{small:"core-node",medium:"core-node",large:"core-node"}],kaden:["Kaden",{small:"small",medium:"small",large:"large"}],draco:["Draco",{small:"small",medium:"medium",large:"large"}],zilla:["Zilla",{small:"small",medium:"medium",large:"large"}],slime:["Slime",{small:"main",medium:"main",large:"main"}],octoplug:["Octoplug",{small:"small",medium:"medium",large:"large"}],kristal:["Kristal",{small:"small",medium:"medium",large:"large"}]},fe={"kraken-xsmall":[20.9,9.1],"kraken-medium":[29.7,11.3],"kraken-large":[30,11.4],"zilla-small":[14.9,8],"zilla-medium":[20.8,10.3],"zilla-large":[29.1,13.7],"kaio-xsmall":[17.7,9.1],"kaio-medium":[21.5,9.2],"kaio-xlarge":[30.3,12.3],"krescent-small":[20.1,8],"krescent-medium":[28,11.2],"krescent-large":[37.1,14.8],"draco-small":[22.3,13.2],"draco-medium":[25.7,15],"draco-large":[29.3,15.1],"giga-small":[20.5,8.4],"giga-medium":[27.7,11.7],"giga-large":[34.5,14.1],"kristal-small":[13.4,12.4],"kristal-medium":[15.3,12.5],"kristal-large":[17.7,12.4],"octoplug-small":[9.7,6.9],"octoplug-medium":[14.5,10.4],"octoplug-large":[19.6,13.9],"kaden-small":[29.7,11.5],"kaden-large":[29.7,11.4],"slime-main":[19.1,10.5],"cyber-tech-core-node":[23.5,10.5]},R=o=>J[o]?`${N}assets/kreatures/${J[o]}.${J[o]==="giga"?"gif":"svg"}`:"",Q=null;function be(){return customElements.get("kk-toy-viewer")?Promise.resolve():(Q||(Q=new Promise((o,e)=>{let t=document.createElement("script");t.src=ze,t.onload=o,t.onerror=e,document.head.appendChild(t)})),Q)}function we(o){let e=/^#(bestiary|scale|kreatures-[a-z]+)$/.exec(o||"");return e?document.querySelector(`kk-home[part="${e[1].startsWith("kreatures")?"bestiary":e[1]}"]`):null}function ee(o){let e=o.getBoundingClientRect().top+window.scrollY-140;window.scrollTo({top:Math.max(0,e),behavior:"smooth"})}window.__kkHomeLinks||(window.__kkHomeLinks=!0,document.addEventListener("click",o=>{let e=o.target.closest&&o.target.closest('a[href*="#"]');if(!e)return;let t;try{t=new URL(e.href,location.href)}catch{return}let a=we(t.hash);!a||!(t.pathname.replace(/\/$/,"")===location.pathname.replace(/\/$/,"")||t.pathname==="/")&&!document.contains(a)||(o.preventDefault(),o.stopPropagation(),history.replaceState(null,"",t.hash),ee(a),window.dispatchEvent(new HashChangeEvent("hashchange")))},!0));var Ke="https://ausflexdesigns.github.io/kinky-kreatures-models/models/",xe={vote:"https://www.kinkykreatures.au/blog",affiliate:"https://www.kinkykreatures.au/account/my-account"},ve="kk-home-style";function Pe(){if(document.getElementById(ve))return;if(!document.querySelector("link[data-kk-fonts]")){let e=document.createElement("link");e.rel="stylesheet",e.dataset.kkFonts="1",e.href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Assistant:wght@400;600;700&display=swap",document.head.appendChild(e)}let o=document.createElement("style");o.id=ve,o.textContent=`
kk-home{display:block;width:100%;max-width:none;--ink:#060506;--card:#0F0A1C;--card2:#160E2A;--line:rgba(159,125,232,.24);--line2:rgba(159,125,232,.45);--lav:#C9B4FF;--soft:#C8BFDB;--text:#E4DDF3;--btn:#8858ED;--pink:#FF7AB6;--gold:#FFC64D;--green:#6BE39A;--h:Montserrat,"Helvetica Neue",Arial,sans-serif;color:#fff;font:17px/1.55 Assistant,"Helvetica Neue",Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;color-scheme:dark}
kk-home *{box-sizing:border-box;min-width:0}
kk-home img{display:block;max-width:100%}
kk-home a{color:inherit}
kk-home button{font:inherit;color:inherit;cursor:pointer}
kk-home h3{font-family:var(--h);margin:0;line-height:1.05}
kk-home .card{color:#fff}
kk-home .chip{color:#fff}
kk-home .chip[aria-pressed="true"]{color:#150a33}
kk-home .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 26px;border-radius:999px;border:0;background:var(--btn);color:#fff;font-family:var(--h);font-weight:800;font-size:15px;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;transition:transform .15s,background .15s}
kk-home .btn:hover{background:#9a6cff;transform:translateY(-2px)}
kk-home .btn.ghost{background:transparent;border:2px solid var(--line2)}
kk-home .btn.ghost:hover{border-color:var(--lav);background:rgba(136,88,237,.12)}
kk-home .btn:focus-visible,kk-home .chip:focus-visible,kk-home .sw:focus-visible,kk-home a:focus-visible,kk-home summary:focus-visible{outline:3px solid #fff;outline-offset:3px}
kk-home .link{font-family:var(--h);font-weight:800;font-size:14px;letter-spacing:.06em;text-transform:uppercase;color:var(--lav);text-decoration:none}
kk-home .link:hover{color:#fff}
kk-home .stagebox{position:relative;border-radius:28px;background:linear-gradient(180deg,rgba(28,13,61,.9),rgba(15,10,28,.95));border:1px solid var(--line2);box-shadow:0 30px 80px rgba(80,30,180,.35);overflow:hidden}
kk-home .stage{position:relative;height:clamp(380px,46vw,560px)}
kk-home .stage kk-toy-viewer{position:absolute;inset:0;min-height:0;--kk-accent:var(--pink)}
kk-home .tag3d{position:absolute;left:18px;top:18px;z-index:2;font-family:var(--h);font-weight:800;font-size:12px;letter-spacing:.12em;text-transform:uppercase;padding:8px 12px;border-radius:999px;background:rgba(6,5,6,.6);border:1px solid var(--line2)}
kk-home .nameplate{position:absolute;right:18px;top:18px;z-index:2;text-align:right}
kk-home .nameplate b{display:block;font-family:var(--h);font-weight:900;font-size:clamp(24px,2.6vw,34px);letter-spacing:-.01em;text-transform:uppercase;line-height:1}
kk-home .nameplate span{color:var(--lav);font-weight:700}
kk-home .nameplate a{display:inline-block;margin-top:10px}
kk-home .panel{padding:18px 20px 20px;border-top:1px solid var(--line);display:grid;gap:14px;background:rgba(6,5,6,.35)}
kk-home .prow{display:grid;grid-template-columns:92px minmax(0,1fr);gap:12px;align-items:center}
kk-home .plabel{font-family:var(--h);font-weight:800;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--soft)}
kk-home .chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:2px}
kk-home .chips::-webkit-scrollbar{display:none}
kk-home .cscroll{display:flex;align-items:center;gap:6px;min-width:0}
kk-home .cscroll .chips{flex:1;min-width:0;cursor:grab;-webkit-mask:linear-gradient(90deg,transparent 0,#000 18px,#000 calc(100% - 18px),transparent 100%);mask:linear-gradient(90deg,transparent 0,#000 18px,#000 calc(100% - 18px),transparent 100%);padding:2px 10px}
kk-home .cscroll .chips.dragging{cursor:grabbing}
kk-home .cscroll .chips.dragging .chip{pointer-events:none}
kk-home .cs{flex:none;width:36px;height:36px;border-radius:50%;border:0;background:#fff;color:#2a1260;display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,0,0,.45);transition:opacity .2s,transform .15s}
kk-home .cs:hover{transform:scale(1.08)}
kk-home .cs svg{width:18px;height:18px}
kk-home .cs[disabled]{opacity:.2;pointer-events:none}
kk-home .chip{flex:none;min-height:40px;padding:0 14px;border-radius:999px;border:1.5px solid var(--line2);background:transparent;font-weight:700;font-size:15px;white-space:nowrap}
kk-home .chip:hover{border-color:var(--lav)}
kk-home .chip .ci{width:24px;height:22px;object-fit:contain;margin:0 7px 0 -4px;vertical-align:-6px}
kk-home .chip[aria-pressed="true"] .ci{filter:brightness(0) saturate(100%) invert(9%) sepia(42%) saturate(3000%) hue-rotate(245deg)}
kk-home .stchar{position:absolute;left:18px;bottom:16px;z-index:2;width:clamp(84px,11vw,132px);height:clamp(84px,11vw,132px);object-fit:contain;object-position:left bottom;pointer-events:none;filter:drop-shadow(0 6px 18px rgba(0,0,0,.45));opacity:.95}
kk-home .stchar.in{animation:stin .5s cubic-bezier(.2,.9,.3,1.3)}
kk-home .card .meta{position:relative}
kk-home .card .kc{position:absolute;right:14px;bottom:14px;width:58px;height:58px;object-fit:contain;object-position:right bottom;opacity:.92;pointer-events:none}
kk-home .chip[aria-pressed="true"]{background:#fff;color:#150a33;border-color:#fff}
kk-home .sws{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
kk-home .sw{width:34px;height:34px;border-radius:50%;border:2px solid rgba(255,255,255,.25);padding:0;position:relative}
kk-home .sw[aria-pressed="true"]{border-color:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.25)}
kk-home .sw.none{background:conic-gradient(from 45deg,#2a2240 0 25%,#3a3058 0 50%,#2a2240 0 75%,#3a3058 0)}
kk-home .sw.none::after{content:"";position:absolute;left:50%;top:4px;bottom:4px;width:2px;background:#ff7ab6;transform:rotate(45deg)}
kk-home .shuffle{min-height:40px;padding:0 14px;border-radius:999px;border:0;background:linear-gradient(90deg,#8858ED,#FF7AB6);font-weight:800;font-size:14px;display:inline-flex;gap:8px;align-items:center;margin-left:auto}
kk-home .shuffle svg{width:18px;height:18px}
kk-home .pourname{font-size:14px;color:var(--soft)}
kk-home .pourname b{color:#fff}
kk-home .filters{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:26px}
kk-home .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:18px}
kk-home .card{position:relative;border-radius:22px;padding:2px;background:linear-gradient(160deg,var(--line2),rgba(159,125,232,.08) 50%,var(--line2));text-decoration:none;transition:transform .2s}
kk-home .card:hover{transform:translateY(-4px);background:linear-gradient(160deg,#ff7ab6,#8858ED 40%,#46e0ff 70%,#ffc64d)}
kk-home .card-in{border-radius:20px;background:var(--card);overflow:hidden;height:100%;display:flex;flex-direction:column}
kk-home .card .ph{position:relative;aspect-ratio:1;background:#0b0614}
kk-home .card .ph img{width:100%;height:100%;object-fit:cover}
kk-home .card .rb{position:absolute;left:12px;top:12px;font-family:var(--h);font-weight:800;font-size:11px;letter-spacing:.1em;text-transform:uppercase;padding:6px 10px;border-radius:999px;background:var(--pink);color:#1a0820}
kk-home .card .rb.gold{background:var(--gold)}
kk-home .card .rb.sale{background:var(--green)}
kk-home .card .ar{position:absolute;right:12px;top:12px;font-family:var(--h);font-weight:800;font-size:11px;letter-spacing:.08em;padding:6px 9px;border-radius:8px;background:rgba(6,5,6,.72);border:1px solid var(--line2)}
kk-home .card .meta{padding:16px 18px 18px;display:flex;flex-direction:column;gap:4px;flex:1}
kk-home .card b{font-family:var(--h);font-weight:900;font-size:20px;text-transform:uppercase;line-height:1.1}
kk-home .card .sub{color:var(--lav);font-weight:700}
kk-home .card .price{margin-top:auto;padding-top:10px;font-weight:700;color:var(--text)}
kk-home .card .price small{color:var(--soft);font-weight:600}
kk-home .empty{color:var(--soft)}
kk-home /* ---------- to scale ---------- */
.scale{background:radial-gradient(900px 500px at 50% 100%,#2a1260,transparent 70%),var(--ink)}
kk-home .scalebar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:22px}
kk-home .lineup{position:relative;border-radius:24px;border:1px solid var(--line);background:linear-gradient(180deg,#0f0a1c,#160e2a);padding:28px 18px 0 62px;overflow-x:auto;scrollbar-width:none;overscroll-behavior-x:contain}
kk-home .lineup::-webkit-scrollbar{display:none}
kk-home .lineup.more{cursor:ew-resize}
kk-home .rows{position:relative;height:460px;display:flex;align-items:flex-end;gap:var(--gap,18px);padding:0 10px;width:max-content;min-width:100%}
kk-home .ruler{position:absolute;left:-50px;top:0;bottom:0;width:46px}
kk-home .ruler i{position:absolute;right:0;left:0;white-space:nowrap;border-top:1px solid rgba(201,180,255,.35);font-style:normal;font-size:12px;color:var(--soft);text-align:right;padding-right:6px;transform:translateY(-1px)}
kk-home .gridl{position:absolute;left:0;right:0;border-top:1px dashed rgba(159,125,232,.16)}
kk-home .toy{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;flex:none;height:100%;cursor:default}
kk-home .toy img{width:auto;filter:drop-shadow(0 0 1px rgba(255,255,255,.4));transition:height .45s cubic-bezier(.2,.8,.2,1),filter .2s}
kk-home .toy.g0 img{filter:drop-shadow(0 0 0 transparent) brightness(0) invert(78%) sepia(30%) saturate(900%) hue-rotate(215deg)}
kk-home .toy:hover img,kk-home .toy:focus-within img{filter:brightness(0) invert(70%) sepia(80%) saturate(2000%) hue-rotate(290deg) drop-shadow(0 0 12px rgba(255,122,182,.6))}
kk-home .can{width:calc(6.6 * var(--pc));height:calc(11.5 * var(--pc));border-radius:10px 10px 6px 6px;background:linear-gradient(90deg,#8d939c,#d7dbe1 40%,#9ea3ab);position:relative;transition:all .45s}
kk-home .can::before{content:"";position:absolute;left:12%;right:12%;top:-5px;height:7px;border-radius:4px;background:#b9bec6}
kk-home .lbl{position:absolute;bottom:-44px;left:50%;transform:translateX(-50%);text-align:center;white-space:nowrap;font-size:11.5px;line-height:1.25;color:var(--soft)}
kk-home .lbl b{display:block;font-family:var(--h);font-weight:800;color:#fff;font-size:12px;letter-spacing:.04em;text-transform:uppercase}
kk-home .floor{height:56px}
kk-home .scalenote{margin-top:14px;font-size:14px;color:var(--soft)}
@keyframes stin{from{opacity:0;transform:translateY(10px) scale(.9)}}
@media (pointer:coarse){kk-home .cs{display:none}}
@media (max-width:600px){kk-home .stage{height:420px}
kk-home .nameplate b{font-size:22px}
kk-home .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
kk-home .card b{font-size:16px}
kk-home .card .meta{padding:12px}
kk-home .card .kc{width:40px;height:40px;right:10px;bottom:10px}
kk-home .shuffle{margin-left:0}
kk-home .tag3d{top:auto;bottom:14px;left:14px;font-size:11px}
kk-home .nameplate{left:14px;right:14px;top:14px}
kk-home .card .ar{display:none}}
`,document.head.appendChild(o)}var ae=class extends HTMLElement{static get observedAttributes(){return["us-pricing","subscribe-result"]}connectedCallback(){if(this._done)return;this._done=!0,Pe();let e=this.getAttribute("part")||"stage";if(e==="page")return this._page();if(e==="stage"?this._stage():e==="bestiary"?this._bestiary():e==="scale"&&this._scale(),this._offC=ne(()=>this._prices()),this.hasAttribute("wide")){let t=()=>{let a=document.documentElement.clientWidth,k=Number(this.getAttribute("wide"))||1320,g=Math.min(a-(a<760?24:48),k);this.style.width=g+"px",this.style.marginLeft="0px";let n=this.getBoundingClientRect().left;this.style.marginLeft=(a-g)/2-n+"px"};t(),window.addEventListener("resize",t),this._fit=t}}disconnectedCallback(){this._offC&&this._offC()}attributeChangedCallback(e,t,a){if(e==="subscribe-result"){a&&this._subDone&&this._subDone(a.startsWith("ok"));return}this._prices()}get _usp(){try{return JSON.parse(this.getAttribute("us-pricing")||"null")}catch{return null}}_money(e){let t=this._usp,a=t&&V(q())?Z(e,t):e;return"$"+(Number.isInteger(a)?a:a.toFixed(2))}_prices(){this.querySelectorAll("[data-aud]").forEach(e=>{e.textContent=this._money(Number(e.dataset.aud))})}_page(){if(!document.getElementById("kk-home-page-style")){let n=document.createElement("style");n.id="kk-home-page-style",n.textContent=de+`
/* the home page has its own reviews section; hide the review app's extra home-page carousel (it also adds a second H1) */
.fera-widget-targetSection--home.fera-testimonialCarousel-widget{display:none!important}`,document.head.appendChild(n)}this.innerHTML=ce.split("__BASE__").join(N).split("__MODELS__").join(Ke),this.id="top",this.querySelectorAll('a[href="#join"]').forEach(n=>{let s=n.textContent.toLowerCase();s.includes("vote")?n.href=xe.vote:s.includes("affiliate")&&(n.href=xe.affiliate)});let e=window.self!==window.top,t=()=>{if(e)return;let n=document.documentElement.clientWidth;this.style.width=n+"px",this.style.marginLeft="0px";let s=this.getBoundingClientRect().left;this.style.marginLeft=-s+"px"};t(),window.addEventListener("resize",t),new ResizeObserver(t).observe(document.documentElement);let a=()=>{this.style.minHeight="0px";let n=this.parentElement;for(let s=0;n&&s<8&&!(/^(BODY|HTML|MAIN)$/.test(n.tagName)||n.id==="PAGES_CONTAINER"||n.id==="SITE_PAGES");s++,n=n.parentElement)if(n.style.minHeight="0px",n.tagName==="SECTION"){n.style.height="auto";break}};a(),setTimeout(a,1500),be().catch(n=>console.warn("[kk-home] viewer failed",n));let k={subscribe:n=>{let s=(n.querySelector("input[type=email]")||{}).value||"",x=this.querySelector("#thx"),h=n.querySelector("button");h&&(h.disabled=!0),this._subTimer=setTimeout(()=>{h&&(h.disabled=!1),x&&(x.textContent="Sorry, we couldn't sign you up just now. Please try again in a minute.",x.hidden=!1)},1e4),this.dispatchEvent(new CustomEvent("kk-subscribe",{detail:{email:s},bubbles:!0}))}};this._subDone=n=>{clearTimeout(this._subTimer);let s=this.querySelector("#thx"),x=this.querySelector("#news button");x&&(x.disabled=!1),s&&(s.textContent=n?"Thanks \u2013 you're on the list!":"Sorry, we couldn't sign you up just now. Please try again in a minute.",s.hidden=!1)};try{he(N,k)}catch(n){console.warn("[kk-home] page script failed",n)}let g=()=>this.querySelectorAll("[data-aud]").forEach(n=>{let s=le(Number(n.dataset.aud));n.textContent=pe(s.value,s.cur,{cents:!s.converted})+(s.converted?" "+s.cur:"")});window.__kkLocalise=g,g(),this._offP=se(g)}_stage(){this.innerHTML=`<div class="stagebox">
      <div class="stage">
        <span class="tag3d">Interactive 3D \xB7 drag to spin</span>
        <div class="nameplate" aria-live="polite"><b data-np></b><span data-nps></span><br><a class="link" data-npl href="#"></a></div>
        <img class="stchar" data-stchar alt="" aria-hidden="true" hidden>
        <kk-toy-viewer data-v assets="https://ausflexdesigns.github.io/kinky-kreatures-models/models/" model="kraken" spin minimal colour="#4B2BB8" colour2="#FF5FA2"></kk-toy-viewer>
      </div>
      <div class="panel">
        <div class="prow"><span class="plabel">Kreature</span><div class="cscroll"><button class="cs prev" data-prev type="button" aria-label="Previous Kreatures"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><div class="chips" data-pick role="group" aria-label="Kreature"></div><button class="cs next" data-next type="button" aria-label="More Kreatures"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div></div>
        <div class="prow"><span class="plabel">Colour</span><div class="sws" data-c1 role="group" aria-label="Colour"></div></div>
        <div class="prow"><span class="plabel">Swirl</span><div class="sws" data-c2 role="group" aria-label="Swirl"></div></div>
        <div class="prow"><span class="plabel">Your pour</span><div class="sws"><span class="pourname" data-pour></span><button class="shuffle" data-shuffle type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/></svg>Surprise me</button></div></div>
      </div>
    </div>`,be().catch(r=>console.warn("[kk-home] viewer failed",r));let e=r=>this.querySelector(r),t=e("[data-v]"),a=e("[data-pick]"),k=e("[data-stchar]");a.innerHTML=X.map((r,l)=>`<button class="chip" type="button" data-h="${l}" aria-pressed="${l===0}">${R(r[4])?`<img class="ci" src="${R(r[4])}" alt="" aria-hidden="true">`:""}${A(r[1])}</button>`).join("");let g=r=>{let l=R(r);k.hidden=!l,l&&(k.classList.remove("in"),k.src=l,k.offsetWidth,k.classList.add("in"))},n=r=>{t.setAttribute("model",r[0]),e("[data-np]").textContent=r[1];let l=e("[data-nps]");l.innerHTML=`${A(r[2])} \xB7 from <span data-aud="${r[3]}"></span>`;let w=e("[data-npl]");w.href=ke+r[4],w.textContent=`Shop ${r[1]} \u2192`,g(r[4]),this._prices()};n(X[0]);let s=e("[data-prev]"),x=e("[data-next]"),h=()=>{let r=a.scrollWidth-a.clientWidth;s.disabled=a.scrollLeft<4,x.disabled=a.scrollLeft>r-4},G=r=>a.scrollBy({left:r*a.clientWidth*.7,behavior:"smooth"});s.addEventListener("click",()=>G(-1)),x.addEventListener("click",()=>G(1)),a.addEventListener("scroll",h,{passive:!0}),new ResizeObserver(h).observe(a),h();let m=null,y=!1;a.addEventListener("pointerdown",r=>{r.pointerType==="mouse"&&(m={x:r.clientX,s:a.scrollLeft},y=!1)}),window.addEventListener("pointermove",r=>{if(!m)return;let l=r.clientX-m.x;Math.abs(l)>5&&(y=!0,a.classList.add("dragging")),a.scrollLeft=m.s-l}),window.addEventListener("pointerup",()=>{m=null,setTimeout(()=>a.classList.remove("dragging"),0)}),a.addEventListener("click",r=>{y&&(r.preventDefault(),r.stopImmediatePropagation(),y=!1)},!0),a.addEventListener("click",r=>{let l=r.target.closest("[data-h]");if(!l)return;a.querySelectorAll("[data-h]").forEach(_=>_.setAttribute("aria-pressed",String(_===l)));let w=l.offsetLeft,L=w+l.offsetWidth;(w<a.scrollLeft||L>a.scrollLeft+a.clientWidth)&&a.scrollTo({left:w-(a.clientWidth-l.offsetWidth)/2,behavior:"smooth"}),n(X[+l.dataset.h])});let E="#4B2BB8",p="#FF5FA2",z=(r,l,w)=>{let L=e(r);return L.innerHTML=l.map(([_,K])=>`<button class="sw${K?"":" none"}" type="button" data-c="${K}" aria-pressed="${K===w}" title="${A(_)}" aria-label="${A(_)}"${K?` style="background:${K}"`:""}></button>`).join(""),L},F=(r,l)=>(r.find(w=>w[1]===l)||[""])[0],C=()=>{e("[data-pour]").innerHTML=`<b>${A(F(j,E))}</b>${p?" + <b>"+A(F(U,p))+"</b>":""}`},T=z("[data-c1]",j,E),M=z("[data-c2]",U,p),u=(r,l)=>{E=r,p=l,t.setAttribute("colour",E),p?t.setAttribute("colour2",p):t.removeAttribute("colour2"),T.querySelectorAll("[data-c]").forEach(w=>w.setAttribute("aria-pressed",String(w.dataset.c===E))),M.querySelectorAll("[data-c]").forEach(w=>w.setAttribute("aria-pressed",String(w.dataset.c===p))),C()};T.addEventListener("click",r=>{let l=r.target.closest("[data-c]");l&&u(l.dataset.c,p)}),M.addEventListener("click",r=>{let l=r.target.closest("[data-c]");l&&u(E,l.dataset.c)}),e("[data-shuffle]").addEventListener("click",()=>{let r=j[Math.floor(Math.random()*j.length)][1],l;do l=U[1+Math.floor(Math.random()*(U.length-1))][1];while(l===r);u(r,l)}),C()}_bestiary(){this.innerHTML='<div class="filters" data-filters role="group" aria-label="Filter Kreatures"></div><div class="grid" data-grid aria-live="polite"></div>';let e=s=>s?`<span class="rb ${s==="Most popular"?"gold":s==="Sale"?"sale":""}">${A(s)}</span>`:"",t=this.querySelector("[data-grid]"),a=this.querySelector("[data-filters]"),k=s=>`${N}assets/home/p/${s}.webp`,g=s=>{let x=Fe.filter(h=>s==="all"||h[5].includes(s));t.innerHTML=x.map(h=>`<a class="card" href="${ke+h[0]}"><div class="card-in">
        <div class="ph"><img src="${k(h[0])}" alt="${A(h[1]+" \u2013 "+h[2])}" loading="lazy" width="600" height="600">${e(h[4])}${h[6]?'<span class="ar">3D \xB7 AR</span>':""}</div>
        <div class="meta">${R(h[0])?`<img class="kc" src="${R(h[0])}" alt="" aria-hidden="true" loading="lazy">`:""}<b>${A(h[1])}</b><span class="sub">${A(h[2])}</span><span class="price">${h[5].includes("merch")&&h[3]===40?"":"<small>from </small>"}<span data-aud="${h[3]}"></span> <small>AUD</small></span></div></div></a>`).join("")||'<p class="empty">Nothing here yet.</p>',this._prices()};a.innerHTML=_e.map(([s,x],h)=>`<button class="chip" type="button" data-f="${s}" aria-pressed="${h===0}">${A(x)}</button>`).join(""),a.addEventListener("click",s=>{let x=s.target.closest("[data-f]");x&&(a.querySelectorAll("[data-f]").forEach(h=>h.setAttribute("aria-pressed",String(h===x))),g(x.dataset.f))});let n=()=>{let s=/^#kreatures-([a-z]+)$/.exec(location.hash);if(s){let x=a.querySelector(`[data-f="${s[1]}"]`);x&&x.click()}};window.addEventListener("hashchange",n),g("all"),n(),we(location.hash)===this&&setTimeout(()=>ee(this),600)}_scale(){this.innerHTML=`<div class="scalebar" role="group" aria-label="Size">
      <button class="chip" type="button" data-sz="small" aria-pressed="false">Smallest</button>
      <button class="chip" type="button" data-sz="medium" aria-pressed="true">Medium</button>
      <button class="chip" type="button" data-sz="large" aria-pressed="false">Biggest</button></div>
      <div class="lineup"><div class="rows" data-rows></div><div class="floor"></div></div>
      <p class="scalenote">Outlines traced from our 3D files. Every toy's page has its exact sizes, and you can see it at true size in your room with AR.</p>`;let e=this.querySelector("[data-rows]"),t=e.parentElement,a=40,k=m=>{let y=Object.entries(ue).map(([u,[,r]])=>`${u}-${r[m]}`),E=6.6+y.reduce((u,r)=>u+fe[r][1],0),p=18,z=y.length+1,F=t.clientWidth-62-18-60-p*(z-1),C=Math.max(7,Math.min(460/a,F/E)),T=Math.round(a*C);e.style.height=T+"px",e.style.setProperty("--pc",C+"px"),e.style.setProperty("--gap",p+"px");let M='<div class="ruler" aria-hidden="true">'+[0,5,10,15,20,25,30,35,40].map(u=>`<i style="top:${T-u*C}px">${u} cm</i>`).join("")+"</div>";M+=[10,20,30,40].map(u=>`<div class="gridl" style="top:${T-u*C}px" aria-hidden="true"></div>`).join(""),M+='<div class="toy"><div class="can" role="img" aria-label="375 ml soda can, 11.5 cm"></div><span class="lbl"><b>Soda can</b>11.5 cm</span></div>',M+=Object.entries(ue).map(([u,[r,l]])=>{let w=`${u}-${l[m]}`,[L]=fe[w];return`<div class="toy" tabindex="0" title="${A(r)} \u2013 ${L} cm tall"><img src="${N}assets/home/sil/${w}.png" alt="${A(r)} outline, ${L} cm tall" style="height:${L*C}px"><span class="lbl"><b>${A(r)}</b>${L} cm</span></div>`}).join(""),e.innerHTML=M},g="medium";location.hash==="#scale"&&setTimeout(()=>ee(this),600),this.querySelector(".scalebar").addEventListener("click",m=>{let y=m.target.closest("[data-sz]");y&&(g=y.dataset.sz,this.querySelectorAll("[data-sz]").forEach(E=>E.setAttribute("aria-pressed",String(E===y))),k(g))});let n=0;new ResizeObserver(()=>{t.clientWidth!==n&&(n=t.clientWidth,k(g))}).observe(t);let s=0,x=0,h=()=>{let m=s-t.scrollLeft;t.scrollLeft+=m*.18,x=Math.abs(m)>.5?requestAnimationFrame(h):0},G=()=>t.classList.toggle("more",t.scrollWidth>t.clientWidth+2);new ResizeObserver(G).observe(t),t.addEventListener("pointermove",m=>{if(m.pointerType!=="mouse")return;let y=t.scrollWidth-t.clientWidth;if(y<=0)return;let E=t.getBoundingClientRect();s=Math.min(1,Math.max(0,(m.clientX-E.left-60)/(E.width-120)))*y,x||(x=requestAnimationFrame(h))})}};customElements.get("kk-home")||customElements.define("kk-home",ae);})();
