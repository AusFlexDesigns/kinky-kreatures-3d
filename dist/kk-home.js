(()=>{var Ce="kk.shipTo",se="kk:shipto",ze=["US","PR","GU","VI","AS","MP","UM"],le=d=>ze.includes(String(d||"").toUpperCase()),Ke="AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");function Be(){try{let d=JSON.parse(localStorage.getItem(Ce)||"null");return d&&/^[A-Z]{2}$/.test(d.c)?d.c:null}catch{return null}}var pe=()=>Be()||window.__kkShipTo||null;function de(d){let a=n=>d(n.detail.country,n.detail.previous);return window.addEventListener(se,a),()=>window.removeEventListener(se,a)}function ce(d,a){if(!a)return Number(d);let n=Number(d)*(1+(a.dutyRate||0)+(a.extraRate||0))+(a.perItemAud||0),e=a.roundTo>0?a.roundTo:.01;return Math.round(Math.ceil(n/e-1e-9)*e*100)/100}var he=`kk-home[part="page"]{--ink:#060506;--card:#0F0A1C;--card2:#160E2A;--deep:#120A22;--line:rgba(159,125,232,.24);--line2:rgba(159,125,232,.45);--lav:#C9B4FF;--soft:#C8BFDB;--text:#E4DDF3;--btn:#8858ED;--pink:#FF7AB6;--gold:#FFC64D;--green:#6BE39A;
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


kk-home[part="page"]{display:block;width:100%;position:relative}
kk-home[part="page"] [id]{scroll-margin-top:110px}
`,ge=`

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
        <div class="nameplate" aria-live="polite"><b id="npName">Kraken</b><span id="npSub">The Tentacle \xB7 from $115</span><br><a class="link" id="npLink" href="https://www.kinkykreatures.au/product-page/kraken-the-tentacle">Shop Kraken \u2192</a></div>
        <img class="stchar" id="stChar" alt="" aria-hidden="true" hidden>
        <kk-toy-viewer id="hero3d" assets="__MODELS__" model="kraken" spin minimal colour="#4B2BB8" colour2="#FF5FA2"></kk-toy-viewer>
      </div>
      <div class="panel">
        <div class="prow"><span class="plabel" id="lk">Kreature</span><div class="cscroll"><button class="cs prev" id="pprev" type="button" aria-label="Previous Kreatures"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><div class="chips" id="pick" role="group" aria-labelledby="lk"></div><button class="cs next" id="pnext" type="button" aria-label="More Kreatures"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div></div>
        <div class="prow"><span class="plabel" id="lc1">Colour</span><div class="sws" id="c1" role="group" aria-labelledby="lc1"></div></div>
        <div class="prow"><span class="plabel" id="lc2">Swirl</span><div class="sws" id="c2" role="group" aria-labelledby="lc2"></div></div>
        <div class="prow"><span class="plabel">Your pour</span><div class="sws"><span class="pourname" id="pour"></span><button class="shuffle" id="shuffle" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/></svg>Surprise me</button></div></div>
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
        <img class="bg" src="__BASE__assets/home/img/b-cock-knots.webp" alt="Six cock knot designs lined up" loading="lazy">
        <span class="rib gold">Most popular \xB7 \u2605 5.0</span>
        <h3>Cock Knots</h3>
        <p>Slip it on for a thrilling, canine-style knot \u2013 six designs, two fits, from $100.</p>
        <span class="link">Choose your knot \u2192</span>
      </a>
      <a class="tile t-cyber rise" href="https://www.kinkykreatures.au/product-page/cybertech-syndicatecollection" style="background:#1b1d22">
        <img class="bg" src="__BASE__assets/home/img/b-cyber.webp" alt="" loading="lazy">
        <img class="fg" src="__BASE__assets/home/img/p-cybertech-syndicatecollection.webp" alt="Core Node, Matrix Root and Sub-Net" loading="lazy">
        <span class="rib green">New</span>
        <h3>Cyber Tech</h3>
        <p>Plug into the pleasure net \u2013 three cyberpunk pieces, from $100.</p>
        <span class="link">Jack in \u2192</span>
      </a>
      <a class="tile t-tiamat rise" href="https://www.kinkykreatures.au/product-page/tiamat-dragon-goddess-masturbator">
        <img class="bg" src="__BASE__assets/home/img/b-tiamat.webp" alt="Tiamat dragon goddess" loading="lazy">
        <span class="rib">New goddess</span>
        <h3>Tiamat</h3>
        <p>The five-headed dragon queen, as a hand-held masturbator. $135.</p>
      </a>
      <a class="tile t-sole rise" href="https://www.kinkykreatures.au/product-page/foot-fetish-sole">
        <img class="bg" src="__BASE__assets/home/img/b-sole.webp" alt="Sculpted silicone foot" loading="lazy">
        <span class="rib green">New</span>
        <h3>Sole &amp; Duo Sole</h3>
        <p>For the love of feet, toes, heels and arches. From $215.</p>
      </a>
      <a class="tile t-soda rise" href="https://www.kinkykreatures.au/product-page/coke-monster-soda-can">
        <img class="bg" src="__BASE__assets/home/img/b-soda.webp" alt="Soda can toy in a vending machine" loading="lazy">
        <span class="rib green">New</span>
        <h3>Soda Toys</h3>
        <p>Quench your thirst \u2013 soda or Monster can, in silicone. From $115.</p>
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
      <div class="cta"><a class="btn" href="#top">Try a pour in 3D</a></div>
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

`;function me(d,a){let n="https://www.kinkykreatures.au/shop-kinky-kreatures",e={dildos:"https://www.kinkykreatures.au/fantasy-dildos",masturbators:"https://www.kinkykreatures.au/fantasy-masturbators","cock-knots":"https://www.kinkykreatures.au/fantasy-cock-knots",sheaths:"https://www.kinkykreatures.au/sheaths",grinders:"https://www.kinkykreatures.au/fantasy-grinding-matts","butt-plugs":"https://www.kinkykreatures.au/fantasy-butt-plugs","grinder-gloves":"https://www.kinkykreatures.au/fantasy-grinder-gloves",objects:"https://www.kinkykreatures.au/objects",merch:"https://www.kinkykreatures.au/kreature-merch"},k="https://www.kinkykreatures.au/product-page/",l=r=>String(r).replace(/[&<>"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o]),y={"the-black-lotus-masturbator":"black-lotus","draco-the-lava-dragon":"draco","giga-the-cut-flared-dragon-dildo":"giga","horned-devil-the-katerpillar":"horned-devil","kaden-the-dragon-tail":"kaden","kaio-the-wolf":"kaio","kraken-the-tentacle":"kraken","krescent-the-unicorn":"krescent","kristal-the-dragon-egg":"kristal","saddleback-the-kataterpillar":"saddleback","zilla-the-dragon":"zilla"},u=r=>y[r]?`${d}assets/kreatures/${y[r]}.svg`:"",E=[["kraken-the-tentacle","Kraken","The Tentacle",115,"",["dildos","grinders"],1],["cock-knots-wearable","Cock Knots","Wearable",100,"Most popular",["wearables"],1],["zilla-the-dragon","Zilla","The Dragon",115,"",["dildos"],1],["kaio-the-wolf","Kaio","The Wolf",90,"",["dildos"],1],["krescent-the-unicorn","Krescent","The Unicorn",115,"",["dildos"],1],["giga-the-cut-flared-dragon-dildo","Giga","Cut & Flared Dragon",120,"",["dildos"],1],["draco-the-lava-dragon","Draco","The Lava Dragon",145,"",["dildos","grinders"],1],["kaden-the-dragon-tail","Kaden","The Dragon Tail",185,"",["dildos","masturbators"],1],["cybertech-syndicatecollection","Cyber Tech","Syndicate Collection",100,"New",["dildos","wearables"],1],["tiamat-dragon-goddess-masturbator","Tiamat","Dragon Goddess",135,"",["masturbators"],1],["the-black-lotus-masturbator","The Black Lotus","Masturbator",135,"",["masturbators"],1],["kristal-the-dragon-egg","Kristal","The Dragon Egg",135,"",["plugs"],1],["octoplug-butt-plug","Octoplug","Butt Plug",85,"",["plugs"],1],["slime-monster-knot","Slime","Monster Knot",115,"",["dildos"],1],["dragon-sheath-wearable","Dragon Sheath","Wearable",105,"",["wearables"],1],["horned-devil-the-katerpillar","Horned Devil","The Katerpillar",245,"",["grinders"],1],["saddleback-the-kataterpillar","Saddleback","The Katerpillar",200,"",["grinders"],1],["tentacle-vibe-wrap","Tentacle","Vibe Wrap",115,"",["wearables"],1],["tentacle-masturbator-glove","Tentacle","Grinding Glove",95,"",["grinders"],1],["foot-fetish-sole","Sole","Foot Fetish",215,"New",["dildos"],1],["silicone-feet-fetish","Duo Sole","Feet Fetish",250,"New",["dildos"],1],["coke-monster-soda-can","Soda or Monster","Drink Can",115,"New",["dildos"],0],["tentacle-hoodie-unisex","Tentacle Hoodie","Unisex",85,"Sale",["merch"],0],["kinky-octopus-t-shirt","Kinky Octopus","T-shirt",40,"Sale",["merch"],0],["play-pony-underwear-ladies","Ladies Underwear","3 pack \xB7 pick 3 designs",40,"",["merch"],0]],m=[["dildos","Dildos","Dragons, wolves & more"],["masturbators","Masturbators","Tiamat, Black Lotus"],["cock-knots","Cock Knots","6 designs"],["sheaths","Sheaths","Dragon Sheath"],["grinders","Grinders","Katerpillars & more"],["butt-plugs","Butt Plugs","Eggs & Octoplug"],["vibe-wraps","Vibe Wraps","Tentacle wrap"],["grinder-gloves","Grinder Gloves","Tentacle glove"],["objects","Objects","Soda & Monster"],["merch","Merch","Tees, hoodies, undies"]],j={dildos:"dildos",masturbators:"masturbators","cock-knots":"wearables",sheaths:"wearables",grinders:"grinders","butt-plugs":"plugs","vibe-wraps":"wearables","grinder-gloves":"grinders",objects:"dildos",merch:"merch"},h=document.getElementById("arches");h.innerHTML=m.map(([r,o,p])=>`<a class="arch" href="${e[r]||n}" data-cat="${r}"><img src="${d}assets/home/img/cat-${r}.webp" alt="" loading="lazy"><b>${l(o)}<small>${l(p)}</small></b></a>`).join("");{let r=document.getElementById("aprev"),o=document.getElementById("anext"),p=()=>{let i=h.scrollWidth-h.clientWidth;r.disabled=h.scrollLeft<4,o.disabled=h.scrollLeft>i-4},v=i=>h.scrollBy({left:i*h.clientWidth*.8,behavior:"smooth"});r.addEventListener("click",()=>v(-1)),o.addEventListener("click",()=>v(1)),h.addEventListener("scroll",p,{passive:!0}),new ResizeObserver(p).observe(h),p();let c=null,f=!1;h.addEventListener("pointerdown",i=>{i.pointerType==="mouse"&&(c={x:i.clientX,l:h.scrollLeft},f=!1)}),window.addEventListener("pointermove",i=>{if(!c)return;let T=i.clientX-c.x;Math.abs(T)>5&&(f=!0,h.classList.add("dragging")),f&&(h.scrollLeft=c.l-T)}),window.addEventListener("pointerup",()=>{c&&(c=null,setTimeout(()=>h.classList.remove("dragging"),0))}),h.addEventListener("click",i=>{f&&(i.preventDefault(),i.stopImmediatePropagation(),f=!1)},!0),h.addEventListener("dragstart",i=>i.preventDefault())}let S=[["kraken","Kraken","The Tentacle",115,"kraken-the-tentacle"],["zilla","Zilla","The Dragon",115,"zilla-the-dragon"],["kaio","Kaio","The Wolf",90,"kaio-the-wolf"],["krescent","Krescent","The Unicorn",115,"krescent-the-unicorn"],["draco","Draco","The Lava Dragon",145,"draco-the-lava-dragon"],["giga","Giga","Cut & Flared Dragon",120,"giga-the-cut-flared-dragon-dildo"],["kristal","Kristal","The Dragon Egg",135,"kristal-the-dragon-egg"],["tiamat","Tiamat","Dragon Goddess",135,"tiamat-dragon-goddess-masturbator"]],w=[["Violet","#4B2BB8"],["Purple","#7A3FC9"],["Black","#1E1A26"],["Red","#B3202E"],["Blue","#1F4FD1"],["Aqua","#1A8FA3"],["Green","#2E9E4F"],["Pink","#F05497"],["Gold","#C6A627"],["White","#E8E2DA"]],A=[["None",""],["Hot pink","#FF5FA2"],["UV yellow","#D5E020"],["UV blue","#00AFF0"],["UV green","#89D600"],["Neon orange","#F18004"],["Glitter silver","#B8B3BC"],["Glitter gold","#E0C04A"],["Black","#16131D"],["White","#F1ECE6"]],F=document.getElementById("hero3d"),g=document.getElementById("pick");g.innerHTML=S.map((r,o)=>`<button class="chip" type="button" data-h="${o}" aria-pressed="${o===0}">${u(r[4])?`<img class="ci" src="${u(r[4])}" alt="" aria-hidden="true">`:""}${l(r[1])}</button>`).join("");let C=document.getElementById("stChar"),$=r=>{let o=u(r);C.hidden=!o,o&&(C.classList.remove("in"),C.src=o,C.offsetWidth,C.classList.add("in"))};$(S[0][4]);{let r=document.getElementById("pprev"),o=document.getElementById("pnext"),p=()=>{let i=g.scrollWidth-g.clientWidth;r.disabled=g.scrollLeft<4,o.disabled=g.scrollLeft>i-4},v=i=>g.scrollBy({left:i*g.clientWidth*.7,behavior:"smooth"});r.addEventListener("click",()=>v(-1)),o.addEventListener("click",()=>v(1)),g.addEventListener("scroll",p,{passive:!0}),new ResizeObserver(p).observe(g),p();let c=null,f=!1;g.addEventListener("pointerdown",i=>{i.pointerType==="mouse"&&(c={x:i.clientX,l:g.scrollLeft},f=!1)}),window.addEventListener("pointermove",i=>{if(!c)return;let T=i.clientX-c.x;Math.abs(T)>5&&(f=!0,g.classList.add("dragging")),f&&(g.scrollLeft=c.l-T)}),window.addEventListener("pointerup",()=>{c&&(c=null,setTimeout(()=>g.classList.remove("dragging"),0))}),g.addEventListener("click",i=>{f&&(i.preventDefault(),i.stopImmediatePropagation(),f=!1)},!0),g.addEventListener("dragstart",i=>i.preventDefault())}let M=(r,o,p,v)=>{let c=document.getElementById(r);return c.innerHTML=o.map(([f,i])=>`<button class="sw${i?"":" none"}" type="button" data-c="${i}" aria-label="${l(f)}" title="${l(f)}" aria-pressed="${i===v}" style="${i?"background:"+i:""}"></button>`).join(""),c},x="#4B2BB8",t="#FF5FA2",s=(r,o)=>(r.find(p=>p[1]===o)||[""])[0],b=()=>{document.getElementById("pour").innerHTML=`<b>${l(s(w,x))}</b>${t?" + <b>"+l(s(A,t))+"</b>":" \u2013 solid"}`},L=M("c1",w,"colour",x),I=M("c2",A,"colour2",t),_=(r,o)=>{x=r,t=o,F.setAttribute("colour",x),t?F.setAttribute("colour2",t):F.removeAttribute("colour2"),L.querySelectorAll("[data-c]").forEach(p=>p.setAttribute("aria-pressed",String(p.dataset.c===x))),I.querySelectorAll("[data-c]").forEach(p=>p.setAttribute("aria-pressed",String(p.dataset.c===t))),b()};L.addEventListener("click",r=>{let o=r.target.closest("[data-c]");o&&_(o.dataset.c,t)}),I.addEventListener("click",r=>{let o=r.target.closest("[data-c]");o&&_(x,o.dataset.c)}),document.getElementById("shuffle").addEventListener("click",()=>{let r=w[Math.floor(Math.random()*w.length)][1],o;do o=A[1+Math.floor(Math.random()*(A.length-1))][1];while(o===r);_(r,o)}),g.addEventListener("click",r=>{let o=r.target.closest("[data-h]");if(!o)return;let p=S[+o.dataset.h];g.querySelectorAll("[data-h]").forEach(c=>c.setAttribute("aria-pressed",String(c===o)));{let c=o.getBoundingClientRect().left-g.getBoundingClientRect().left+g.scrollLeft,f=c+o.offsetWidth;(c<g.scrollLeft||f>g.scrollLeft+g.clientWidth)&&g.scrollTo({left:c-(g.clientWidth-o.offsetWidth)/2,behavior:"smooth"})}F.setAttribute("model",p[0]),document.getElementById("npName").textContent=p[1],document.getElementById("npSub").textContent=`${p[2]} \xB7 from $${p[3]}`;let v=document.getElementById("npLink");v.href=k+p[4],v.textContent=`Shop ${p[1]} \u2192`,$(p[4])}),b();let ae={kraken:["Kraken",{small:"xsmall",medium:"medium",large:"large"}],krescent:["Krescent",{small:"small",medium:"medium",large:"large"}],giga:["Giga",{small:"small",medium:"medium",large:"large"}],kaio:["Kaio",{small:"xsmall",medium:"medium",large:"xlarge"}],"cyber-tech":["Core Node",{small:"core-node",medium:"core-node",large:"core-node"}],kaden:["Kaden",{small:"small",medium:"small",large:"large"}],draco:["Draco",{small:"small",medium:"medium",large:"large"}],zilla:["Zilla",{small:"small",medium:"medium",large:"large"}],slime:["Slime",{small:"main",medium:"main",large:"main"}],octoplug:["Octoplug",{small:"small",medium:"medium",large:"large"}],kristal:["Kristal",{small:"small",medium:"medium",large:"large"}]},te={"kraken-xsmall":[20.9,9.1],"kraken-medium":[29.7,11.3],"kraken-large":[30,11.4],"zilla-small":[14.9,8],"zilla-medium":[20.8,10.3],"zilla-large":[29.1,13.7],"kaio-xsmall":[17.7,9.1],"kaio-medium":[21.5,9.2],"kaio-xlarge":[30.3,12.3],"krescent-small":[20.1,8],"krescent-medium":[28,11.2],"krescent-large":[37.1,14.8],"draco-small":[22.3,13.2],"draco-medium":[25.7,15],"draco-large":[29.3,15.1],"giga-small":[20.5,8.4],"giga-medium":[27.7,11.7],"giga-large":[34.5,14.1],"kristal-small":[13.4,12.4],"kristal-medium":[15.3,12.5],"kristal-large":[17.7,12.4],"octoplug-small":[9.7,6.9],"octoplug-medium":[14.5,10.4],"octoplug-large":[19.6,13.9],"kaden-small":[29.7,11.5],"kaden-large":[29.7,11.4],"slime-main":[19.1,10.5],"cyber-tech-core-node":[23.5,10.5]},P=document.getElementById("rows"),re=40,z=P.parentElement;function Y(r){let o=Object.entries(ae).map(([D,[,K]])=>`${D}-${K[r]}`),p=6.6+o.reduce((D,K)=>D+te[K][1],0),v=18,c=o.length+1,f=z.clientWidth-62-18-60-v*(c-1),i=Math.max(7,Math.min(460/re,f/p)),T=Math.round(re*i);P.style.height=T+"px",P.style.setProperty("--pc",i+"px"),P.style.setProperty("--gap",v+"px");let H='<div class="ruler" aria-hidden="true">'+[0,5,10,15,20,25,30,35,40].map(D=>`<i style="top:${T-D*i}px">${D} cm</i>`).join("")+"</div>";H+=[10,20,30,40].map(D=>`<div class="gridl" style="top:${T-D*i}px" aria-hidden="true"></div>`).join(""),H+='<div class="toy"><div class="can" role="img" aria-label="375 ml soda can, 11.5 cm"></div><span class="lbl"><b>Soda can</b>11.5 cm</span></div>',H+=Object.entries(ae).map(([D,[K,Ae]])=>{let ie=`${D}-${Ae[r]}`,[U,Ie]=te[ie];return`<div class="toy" tabindex="0" title="${l(K)} \u2013 ${U} cm tall"><img src="${d}assets/home/sil/${ie}.png" alt="${l(K)} outline, ${U} cm tall" style="height:${U*i}px"><span class="lbl"><b>${l(K)}</b>${U} cm</span></div>`}).join(""),P.innerHTML=H}let G="medium";document.querySelector(".scalebar").addEventListener("click",r=>{let o=r.target.closest("[data-sz]");o&&(G=o.dataset.sz,document.querySelectorAll("[data-sz]").forEach(p=>p.setAttribute("aria-pressed",String(p===o))),Y(G))});let oe=0;new ResizeObserver(()=>{z.clientWidth!==oe&&(oe=z.clientWidth,Y(G))}).observe(z),Y(G);{let r=0,o=0,p=()=>{let c=r-z.scrollLeft;z.scrollLeft+=c*.18,o=Math.abs(c)>.5?requestAnimationFrame(p):0},v=()=>z.classList.toggle("more",z.scrollWidth>z.clientWidth+2);new ResizeObserver(v).observe(z),v(),z.addEventListener("pointermove",c=>{if(c.pointerType!=="mouse")return;let f=z.scrollWidth-z.clientWidth;if(f<=0)return;let i=z.getBoundingClientRect();r=Math.min(1,Math.max(0,(c.clientX-i.left-60)/(i.width-120)))*f,o||(o=requestAnimationFrame(p))})}let Ee=[["Solid",[["Black","#1E1A26"],["White","#E8E2DA"],["Violet","#4B2BB8"],["Purple","#7A3FC9"],["Red","#B3202E"],["Blue","#1F4FD1"],["Aqua","#1A8FA3"],["Green","#2E9E4F"],["Pink","#F05497"],["Yellow","#F2C531"]],""],["Glitter",[["Black","#191723"],["White","#E8DBD3"],["Silver","#979296"],["Red","#AB2530"],["Blue","#142F9A"],["Aqua","#1A6372"],["Purple","#9E2F96"],["Hot pink","#941E58"],["Gold","#C6A627"],["Neon pink","#B10C6E"]],"gl"],["Fluorescent",[["Pink","#F05497"],["Yellow","#F9F25C"],["Orange","#FBA748"],["Green","#A1DD33"],["Blue","#34D0EF"]],""],["UV \xB7 glows in the dark",[["Pink","#FE447E"],["Yellow","#D5E020"],["Orange","#F6941E"],["Green","#89D600"],["Blue","#00AFF0"]],"uv"]];document.getElementById("fam").innerHTML=Ee.map(([r,o,p])=>`<div><h3>${l(r)}</h3><div class="dots">${o.map(([v,c])=>`<span class="dot ${p}" style="background-color:${c};color:${c}" role="img" aria-label="${l(r+" "+v)}" title="${l(r+" "+v)}"></span>`).join("")}</div></div>`).join("");let Se=[["WOW WOW WOW!","For my first foray into fantasy toys, I decided to go with DRACO and to say I was not disappointed would be an understatement! Delivery was the fastest I think I\u2019ve ever received an item. Exactly 3 days from ordering to delivery.","Liam","Draco","draco-the-lava-dragon","Apr 2026"],["Fantastic!","Quality at every measure. Sizing options meant an excellent fit, silicone was perfect balance of flex & firm, anchor ring was snug without being constricting, internal ribbing on knot means no loss of sensation. Four thumbs up.","David","Cock Knots","cock-knots-wearable","May 2026"],["Beautiful design, great quality","It\u2019s very soft, which makes it comfortable and easy to enjoy. I ordered the Violet + Glitter Neon Pink in Medium (Soft), and the colour combination looks so beautiful.","Kristina","Kraken","kraken-the-tentacle","Jul 2026"],["Extremely impressed!","Large Giga in ultra-soft is basically the perfect big boy. Whilst the measurements may look a bit crazy, the combination of design and softness make him surprisingly easy to take.","Steven","Giga","giga-the-cut-flared-dragon-dildo","Nov 2025"],["I dig it!","Super quick turnaround time. I was initially intimidated by the price but when I saw the size in person I understood why! I also really enjoyed the little catalogue and trading cards included.","Ollie","Horned Devil","horned-devil-the-katerpillar","Jul 2026"],["Spectacular!","Just came in, it\u2019s just like I ordered. A translucent white with a light yellow stamen. Its feel is firm and flexible. The experience is definitely worth the price.","Steve","The Black Lotus","the-black-lotus-masturbator","Nov 2026"],["Absolutely delectable","Exceptional turn around time and super kind!!! Great quality product + fantastic feeling :) We both love it.","Georgia","Dragon Sheath","dragon-sheath-wearable","Sep 2026"],["Unique among my collection","Probably the smoothest in my collection, and the only one in the general horse-ish kind of design. Fun to use, and less friction makes it easier to use by hand.","David","Krescent","krescent-the-unicorn","Apr 2026"]],O=document.getElementById("revs");O.innerHTML=Se.map(([r,o,p,v,c,f])=>`<article class="rev"><span class="stars" aria-label="5 out of 5 stars">\u2605\u2605\u2605\u2605\u2605</span><h3>${l(r)}</h3><p>${l(o)}</p><footer><span><b style="color:#fff">${l(p)}</b> \xB7 <span class="ver">Verified</span> \xB7 ${l(f)}</span><a href="${k+c}">${l(v)} \u2192</a></footer></article>`).join("");let R=r=>O.scrollBy({left:r*Math.min(O.clientWidth,740),behavior:"smooth"});document.getElementById("rp").addEventListener("click",()=>R(-1)),document.getElementById("rn").addEventListener("click",()=>R(1)),O.addEventListener("keydown",r=>{r.key==="ArrowRight"&&R(1),r.key==="ArrowLeft"&&R(-1)}),document.getElementById("news").addEventListener("submit",r=>{r.preventDefault(),a.subscribe(r.target)});let ne=new IntersectionObserver(r=>r.forEach(o=>{o.isIntersecting&&(o.target.classList.add("in"),ne.unobserve(o.target))}),{threshold:.12});document.querySelectorAll(".rise").forEach(r=>ne.observe(r))}var ke=document.currentScript&&document.currentScript.src||"",Le="v34",W=/\/dist\/kk-home(\.min)?\.js(\?.*)?$/.test(ke)?ke.replace(/dist\/kk-home(\.min)?\.js(\?.*)?$/,""):"https://cdn.jsdelivr.net/gh/AusFlexDesigns/kinky-kreatures-3d@"+Le+"/",Me=W+"dist/kk-viewer.js",ue="https://www.kinkykreatures.au/product-page/",B=d=>String(d).replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),Z={"the-black-lotus-masturbator":"black-lotus","draco-the-lava-dragon":"draco","giga-the-cut-flared-dragon-dildo":"giga","horned-devil-the-katerpillar":"horned-devil","kaden-the-dragon-tail":"kaden","kaio-the-wolf":"kaio","kraken-the-tentacle":"kraken","krescent-the-unicorn":"krescent","kristal-the-dragon-egg":"kristal","saddleback-the-kataterpillar":"saddleback","zilla-the-dragon":"zilla"},Te=[["kraken-the-tentacle","Kraken","The Tentacle",115,"",["dildos","grinders"],1],["cock-knots-wearable","Cock Knots","Wearable",100,"Most popular",["wearables"],1],["zilla-the-dragon","Zilla","The Dragon",115,"",["dildos"],1],["kaio-the-wolf","Kaio","The Wolf",90,"",["dildos"],1],["krescent-the-unicorn","Krescent","The Unicorn",115,"",["dildos"],1],["giga-the-cut-flared-dragon-dildo","Giga","Cut & Flared Dragon",120,"",["dildos"],1],["draco-the-lava-dragon","Draco","The Lava Dragon",145,"",["dildos","grinders"],1],["kaden-the-dragon-tail","Kaden","The Dragon Tail",185,"",["dildos","masturbators"],1],["cybertech-syndicatecollection","Cyber Tech","Syndicate Collection",100,"New",["dildos","wearables"],1],["tiamat-dragon-goddess-masturbator","Tiamat","Dragon Goddess",135,"",["masturbators"],1],["the-black-lotus-masturbator","The Black Lotus","Masturbator",135,"",["masturbators"],1],["kristal-the-dragon-egg","Kristal","The Dragon Egg",135,"",["plugs"],1],["octoplug-butt-plug","Octoplug","Butt Plug",85,"",["plugs"],1],["slime-monster-knot","Slime","Monster Knot",115,"",["dildos"],1],["dragon-sheath-wearable","Dragon Sheath","Wearable",105,"",["wearables"],1],["horned-devil-the-katerpillar","Horned Devil","The Katerpillar",245,"",["grinders"],1],["saddleback-the-kataterpillar","Saddleback","The Katerpillar",200,"",["grinders"],1],["tentacle-vibe-wrap","Tentacle","Vibe Wrap",115,"",["wearables"],1],["tentacle-masturbator-glove","Tentacle","Grinding Glove",95,"",["grinders"],1],["foot-fetish-sole","Sole","Foot Fetish",215,"New",["dildos"],1],["silicone-feet-fetish","Duo Sole","Feet Fetish",250,"New",["dildos"],1],["coke-monster-soda-can","Soda or Monster","Drink Can",115,"New",["dildos"],0],["tentacle-hoodie-unisex","Tentacle Hoodie","Unisex",85,"Sale",["merch"],0],["kinky-octopus-t-shirt","Kinky Octopus","T-shirt",40,"Sale",["merch"],0],["play-pony-underwear-ladies","Ladies Underwear","3 pack \xB7 pick 3 designs",40,"",["merch"],0]],De=[["all","All"],["dildos","Dildos"],["masturbators","Masturbators"],["wearables","Knots, sheaths & wraps"],["grinders","Grinders"],["plugs","Plugs & eggs"],["merch","Merch"]],J=[["kraken","Kraken","The Tentacle",115,"kraken-the-tentacle"],["zilla","Zilla","The Dragon",115,"zilla-the-dragon"],["kaio","Kaio","The Wolf",90,"kaio-the-wolf"],["krescent","Krescent","The Unicorn",115,"krescent-the-unicorn"],["draco","Draco","The Lava Dragon",145,"draco-the-lava-dragon"],["giga","Giga","Cut & Flared Dragon",120,"giga-the-cut-flared-dragon-dildo"],["kristal","Kristal","The Dragon Egg",135,"kristal-the-dragon-egg"],["tiamat","Tiamat","Dragon Goddess",135,"tiamat-dragon-goddess-masturbator"]],q=[["Violet","#4B2BB8"],["Purple","#7A3FC9"],["Black","#1E1A26"],["Red","#B3202E"],["Blue","#1F4FD1"],["Aqua","#1A8FA3"],["Green","#2E9E4F"],["Pink","#F05497"],["Gold","#C6A627"],["White","#E8E2DA"]],V=[["None",""],["Hot pink","#FF5FA2"],["UV yellow","#D5E020"],["UV blue","#00AFF0"],["UV green","#89D600"],["Neon orange","#F18004"],["Glitter silver","#B8B3BC"],["Glitter gold","#E0C04A"],["Black","#16131D"],["White","#F1ECE6"]],fe={kraken:["Kraken",{small:"xsmall",medium:"medium",large:"large"}],krescent:["Krescent",{small:"small",medium:"medium",large:"large"}],giga:["Giga",{small:"small",medium:"medium",large:"large"}],kaio:["Kaio",{small:"xsmall",medium:"medium",large:"xlarge"}],"cyber-tech":["Core Node",{small:"core-node",medium:"core-node",large:"core-node"}],kaden:["Kaden",{small:"small",medium:"small",large:"large"}],draco:["Draco",{small:"small",medium:"medium",large:"large"}],zilla:["Zilla",{small:"small",medium:"medium",large:"large"}],slime:["Slime",{small:"main",medium:"main",large:"main"}],octoplug:["Octoplug",{small:"small",medium:"medium",large:"large"}],kristal:["Kristal",{small:"small",medium:"medium",large:"large"}]},be={"kraken-xsmall":[20.9,9.1],"kraken-medium":[29.7,11.3],"kraken-large":[30,11.4],"zilla-small":[14.9,8],"zilla-medium":[20.8,10.3],"zilla-large":[29.1,13.7],"kaio-xsmall":[17.7,9.1],"kaio-medium":[21.5,9.2],"kaio-xlarge":[30.3,12.3],"krescent-small":[20.1,8],"krescent-medium":[28,11.2],"krescent-large":[37.1,14.8],"draco-small":[22.3,13.2],"draco-medium":[25.7,15],"draco-large":[29.3,15.1],"giga-small":[20.5,8.4],"giga-medium":[27.7,11.7],"giga-large":[34.5,14.1],"kristal-small":[13.4,12.4],"kristal-medium":[15.3,12.5],"kristal-large":[17.7,12.4],"octoplug-small":[9.7,6.9],"octoplug-medium":[14.5,10.4],"octoplug-large":[19.6,13.9],"kaden-small":[29.7,11.5],"kaden-large":[29.7,11.4],"slime-main":[19.1,10.5],"cyber-tech-core-node":[23.5,10.5]},N=d=>Z[d]?`${W}assets/kreatures/${Z[d]}.${Z[d]==="giga"?"gif":"svg"}`:"",X=null;function xe(){return customElements.get("kk-toy-viewer")?Promise.resolve():(X||(X=new Promise((d,a)=>{let n=document.createElement("script");n.src=Me,n.onload=d,n.onerror=a,document.head.appendChild(n)})),X)}function ye(d){let a=/^#(bestiary|scale|kreatures-[a-z]+)$/.exec(d||"");return a?document.querySelector(`kk-home[part="${a[1].startsWith("kreatures")?"bestiary":a[1]}"]`):null}function Q(d){let a=d.getBoundingClientRect().top+window.scrollY-140;window.scrollTo({top:Math.max(0,a),behavior:"smooth"})}window.__kkHomeLinks||(window.__kkHomeLinks=!0,document.addEventListener("click",d=>{let a=d.target.closest&&d.target.closest('a[href*="#"]');if(!a)return;let n;try{n=new URL(a.href,location.href)}catch{return}let e=ye(n.hash);!e||!(n.pathname.replace(/\/$/,"")===location.pathname.replace(/\/$/,"")||n.pathname==="/")&&!document.contains(e)||(d.preventDefault(),d.stopPropagation(),history.replaceState(null,"",n.hash),Q(e),window.dispatchEvent(new HashChangeEvent("hashchange")))},!0));var Fe="https://ausflexdesigns.github.io/kinky-kreatures-models/models/",ve={vote:"https://www.kinkykreatures.au/blog",affiliate:"https://www.kinkykreatures.au/account/my-account"},we="kk-home-style";function $e(){if(document.getElementById(we))return;if(!document.querySelector("link[data-kk-fonts]")){let a=document.createElement("link");a.rel="stylesheet",a.dataset.kkFonts="1",a.href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Assistant:wght@400;600;700&display=swap",document.head.appendChild(a)}let d=document.createElement("style");d.id=we,d.textContent=`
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
`,document.head.appendChild(d)}var ee=class extends HTMLElement{static get observedAttributes(){return["us-pricing","subscribe-result"]}connectedCallback(){if(this._done)return;this._done=!0,$e();let a=this.getAttribute("part")||"stage";if(a==="page")return this._page();if(a==="stage"?this._stage():a==="bestiary"?this._bestiary():a==="scale"&&this._scale(),this._offC=de(()=>this._prices()),this.hasAttribute("wide")){let n=()=>{let e=document.documentElement.clientWidth,k=Number(this.getAttribute("wide"))||1320,l=Math.min(e-(e<760?24:48),k);this.style.width=l+"px",this.style.marginLeft="0px";let y=this.getBoundingClientRect().left;this.style.marginLeft=(e-l)/2-y+"px"};n(),window.addEventListener("resize",n),this._fit=n}}disconnectedCallback(){this._offC&&this._offC()}attributeChangedCallback(a,n,e){if(a==="subscribe-result"){e&&this._subDone&&this._subDone(e.startsWith("ok"));return}this._prices()}get _usp(){try{return JSON.parse(this.getAttribute("us-pricing")||"null")}catch{return null}}_money(a){let n=this._usp,e=n&&le(pe())?ce(a,n):a;return"$"+(Number.isInteger(e)?e:e.toFixed(2))}_prices(){this.querySelectorAll("[data-aud]").forEach(a=>{a.textContent=this._money(Number(a.dataset.aud))})}_page(){if(!document.getElementById("kk-home-page-style")){let e=document.createElement("style");e.id="kk-home-page-style",e.textContent=he,document.head.appendChild(e)}this.innerHTML=ge.split("__BASE__").join(W).split("__MODELS__").join(Fe),this.id="top",this.querySelectorAll('a[href="#join"]').forEach(e=>{let k=e.textContent.toLowerCase();k.includes("vote")?e.href=ve.vote:k.includes("affiliate")&&(e.href=ve.affiliate)});let a=()=>{let e=document.documentElement.clientWidth;this.style.width=e+"px",this.style.marginLeft="0px";let k=this.getBoundingClientRect().left;this.style.marginLeft=-k+"px"};a(),window.addEventListener("resize",a),new ResizeObserver(a).observe(document.documentElement),xe().catch(e=>console.warn("[kk-home] viewer failed",e));let n={subscribe:e=>{let k=(e.querySelector("input[type=email]")||{}).value||"",l=this.querySelector("#thx"),y=e.querySelector("button");y&&(y.disabled=!0),this._subTimer=setTimeout(()=>{y&&(y.disabled=!1),l&&(l.textContent="Sorry, we couldn't sign you up just now. Please try again in a minute.",l.hidden=!1)},1e4),this.dispatchEvent(new CustomEvent("kk-subscribe",{detail:{email:k},bubbles:!0}))}};this._subDone=e=>{clearTimeout(this._subTimer);let k=this.querySelector("#thx"),l=this.querySelector("#news button");l&&(l.disabled=!1),k&&(k.textContent=e?"Thanks \u2013 you're on the list!":"Sorry, we couldn't sign you up just now. Please try again in a minute.",k.hidden=!1)};try{me(W,n)}catch(e){console.warn("[kk-home] page script failed",e)}}_stage(){this.innerHTML=`<div class="stagebox">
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
    </div>`,xe().catch(t=>console.warn("[kk-home] viewer failed",t));let a=t=>this.querySelector(t),n=a("[data-v]"),e=a("[data-pick]"),k=a("[data-stchar]");e.innerHTML=J.map((t,s)=>`<button class="chip" type="button" data-h="${s}" aria-pressed="${s===0}">${N(t[4])?`<img class="ci" src="${N(t[4])}" alt="" aria-hidden="true">`:""}${B(t[1])}</button>`).join("");let l=t=>{let s=N(t);k.hidden=!s,s&&(k.classList.remove("in"),k.src=s,k.offsetWidth,k.classList.add("in"))},y=t=>{n.setAttribute("model",t[0]),a("[data-np]").textContent=t[1];let s=a("[data-nps]");s.innerHTML=`${B(t[2])} \xB7 from <span data-aud="${t[3]}"></span>`;let b=a("[data-npl]");b.href=ue+t[4],b.textContent=`Shop ${t[1]} \u2192`,l(t[4]),this._prices()};y(J[0]);let u=a("[data-prev]"),E=a("[data-next]"),m=()=>{let t=e.scrollWidth-e.clientWidth;u.disabled=e.scrollLeft<4,E.disabled=e.scrollLeft>t-4},j=t=>e.scrollBy({left:t*e.clientWidth*.7,behavior:"smooth"});u.addEventListener("click",()=>j(-1)),E.addEventListener("click",()=>j(1)),e.addEventListener("scroll",m,{passive:!0}),new ResizeObserver(m).observe(e),m();let h=null,S=!1;e.addEventListener("pointerdown",t=>{t.pointerType==="mouse"&&(h={x:t.clientX,s:e.scrollLeft},S=!1)}),window.addEventListener("pointermove",t=>{if(!h)return;let s=t.clientX-h.x;Math.abs(s)>5&&(S=!0,e.classList.add("dragging")),e.scrollLeft=h.s-s}),window.addEventListener("pointerup",()=>{h=null,setTimeout(()=>e.classList.remove("dragging"),0)}),e.addEventListener("click",t=>{S&&(t.preventDefault(),t.stopImmediatePropagation(),S=!1)},!0),e.addEventListener("click",t=>{let s=t.target.closest("[data-h]");if(!s)return;e.querySelectorAll("[data-h]").forEach(I=>I.setAttribute("aria-pressed",String(I===s)));let b=s.offsetLeft,L=b+s.offsetWidth;(b<e.scrollLeft||L>e.scrollLeft+e.clientWidth)&&e.scrollTo({left:b-(e.clientWidth-s.offsetWidth)/2,behavior:"smooth"}),y(J[+s.dataset.h])});let w="#4B2BB8",A="#FF5FA2",F=(t,s,b)=>{let L=a(t);return L.innerHTML=s.map(([I,_])=>`<button class="sw${_?"":" none"}" type="button" data-c="${_}" aria-pressed="${_===b}" title="${B(I)}" aria-label="${B(I)}"${_?` style="background:${_}"`:""}></button>`).join(""),L},g=(t,s)=>(t.find(b=>b[1]===s)||[""])[0],C=()=>{a("[data-pour]").innerHTML=`<b>${B(g(q,w))}</b>${A?" + <b>"+B(g(V,A))+"</b>":""}`},$=F("[data-c1]",q,w),M=F("[data-c2]",V,A),x=(t,s)=>{w=t,A=s,n.setAttribute("colour",w),A?n.setAttribute("colour2",A):n.removeAttribute("colour2"),$.querySelectorAll("[data-c]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.c===w))),M.querySelectorAll("[data-c]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.c===A))),C()};$.addEventListener("click",t=>{let s=t.target.closest("[data-c]");s&&x(s.dataset.c,A)}),M.addEventListener("click",t=>{let s=t.target.closest("[data-c]");s&&x(w,s.dataset.c)}),a("[data-shuffle]").addEventListener("click",()=>{let t=q[Math.floor(Math.random()*q.length)][1],s;do s=V[1+Math.floor(Math.random()*(V.length-1))][1];while(s===t);x(t,s)}),C()}_bestiary(){this.innerHTML='<div class="filters" data-filters role="group" aria-label="Filter Kreatures"></div><div class="grid" data-grid aria-live="polite"></div>';let a=u=>u?`<span class="rb ${u==="Most popular"?"gold":u==="Sale"?"sale":""}">${B(u)}</span>`:"",n=this.querySelector("[data-grid]"),e=this.querySelector("[data-filters]"),k=u=>`${W}assets/home/p/${u}.webp`,l=u=>{let E=Te.filter(m=>u==="all"||m[5].includes(u));n.innerHTML=E.map(m=>`<a class="card" href="${ue+m[0]}"><div class="card-in">
        <div class="ph"><img src="${k(m[0])}" alt="${B(m[1]+" \u2013 "+m[2])}" loading="lazy" width="600" height="600">${a(m[4])}${m[6]?'<span class="ar">3D \xB7 AR</span>':""}</div>
        <div class="meta">${N(m[0])?`<img class="kc" src="${N(m[0])}" alt="" aria-hidden="true" loading="lazy">`:""}<b>${B(m[1])}</b><span class="sub">${B(m[2])}</span><span class="price">${m[5].includes("merch")&&m[3]===40?"":"<small>from </small>"}<span data-aud="${m[3]}"></span> <small>AUD</small></span></div></div></a>`).join("")||'<p class="empty">Nothing here yet.</p>',this._prices()};e.innerHTML=De.map(([u,E],m)=>`<button class="chip" type="button" data-f="${u}" aria-pressed="${m===0}">${B(E)}</button>`).join(""),e.addEventListener("click",u=>{let E=u.target.closest("[data-f]");E&&(e.querySelectorAll("[data-f]").forEach(m=>m.setAttribute("aria-pressed",String(m===E))),l(E.dataset.f))});let y=()=>{let u=/^#kreatures-([a-z]+)$/.exec(location.hash);if(u){let E=e.querySelector(`[data-f="${u[1]}"]`);E&&E.click()}};window.addEventListener("hashchange",y),l("all"),y(),ye(location.hash)===this&&setTimeout(()=>Q(this),600)}_scale(){this.innerHTML=`<div class="scalebar" role="group" aria-label="Size">
      <button class="chip" type="button" data-sz="small" aria-pressed="false">Smallest</button>
      <button class="chip" type="button" data-sz="medium" aria-pressed="true">Medium</button>
      <button class="chip" type="button" data-sz="large" aria-pressed="false">Biggest</button></div>
      <div class="lineup"><div class="rows" data-rows></div><div class="floor"></div></div>
      <p class="scalenote">Outlines traced from our 3D files. Every toy's page has its exact sizes, and you can see it at true size in your room with AR.</p>`;let a=this.querySelector("[data-rows]"),n=a.parentElement,e=40,k=h=>{let S=Object.entries(fe).map(([x,[,t]])=>`${x}-${t[h]}`),w=6.6+S.reduce((x,t)=>x+be[t][1],0),A=18,F=S.length+1,g=n.clientWidth-62-18-60-A*(F-1),C=Math.max(7,Math.min(460/e,g/w)),$=Math.round(e*C);a.style.height=$+"px",a.style.setProperty("--pc",C+"px"),a.style.setProperty("--gap",A+"px");let M='<div class="ruler" aria-hidden="true">'+[0,5,10,15,20,25,30,35,40].map(x=>`<i style="top:${$-x*C}px">${x} cm</i>`).join("")+"</div>";M+=[10,20,30,40].map(x=>`<div class="gridl" style="top:${$-x*C}px" aria-hidden="true"></div>`).join(""),M+='<div class="toy"><div class="can" role="img" aria-label="375 ml soda can, 11.5 cm"></div><span class="lbl"><b>Soda can</b>11.5 cm</span></div>',M+=Object.entries(fe).map(([x,[t,s]])=>{let b=`${x}-${s[h]}`,[L]=be[b];return`<div class="toy" tabindex="0" title="${B(t)} \u2013 ${L} cm tall"><img src="${W}assets/home/sil/${b}.png" alt="${B(t)} outline, ${L} cm tall" style="height:${L*C}px"><span class="lbl"><b>${B(t)}</b>${L} cm</span></div>`}).join(""),a.innerHTML=M},l="medium";location.hash==="#scale"&&setTimeout(()=>Q(this),600),this.querySelector(".scalebar").addEventListener("click",h=>{let S=h.target.closest("[data-sz]");S&&(l=S.dataset.sz,this.querySelectorAll("[data-sz]").forEach(w=>w.setAttribute("aria-pressed",String(w===S))),k(l))});let y=0;new ResizeObserver(()=>{n.clientWidth!==y&&(y=n.clientWidth,k(l))}).observe(n);let u=0,E=0,m=()=>{let h=u-n.scrollLeft;n.scrollLeft+=h*.18,E=Math.abs(h)>.5?requestAnimationFrame(m):0},j=()=>n.classList.toggle("more",n.scrollWidth>n.clientWidth+2);new ResizeObserver(j).observe(n),n.addEventListener("pointermove",h=>{if(h.pointerType!=="mouse")return;let S=n.scrollWidth-n.clientWidth;if(S<=0)return;let w=n.getBoundingClientRect();u=Math.min(1,Math.max(0,(h.clientX-w.left-60)/(w.width-120)))*S,E||(E=requestAnimationFrame(m))})}};customElements.get("kk-home")||customElements.define("kk-home",ee);})();
