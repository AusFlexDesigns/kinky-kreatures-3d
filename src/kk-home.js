// Kinky Kreatures home page blocks — a Wix custom element.
// <kk-home part="stage">     3D Kreature picker with live two-colour pour (hero, right-hand side)
// <kk-home part="bestiary">  filterable grid of every Kreature, linking to its shop page
// <kk-home part="scale">     every Kreature to scale beside a 375 ml soda can
// Headings and intro text for each section are normal Wix text (read by search engines); these blocks are the interactive parts.
// Drawn in the light DOM. Optional attribute us-pricing (JSON) from the page code shows US prices with duty for US visitors.
import { currentCountry, onCountry, isUs, usPrice, onPricing, localPrice, formatMoney } from './ship-to.js';
import { PAGE_CSS, PAGE_HTML, runPage } from './home-page.gen.js';
// Phone tweaks to "This month's favourites" (William, 30 Nov): smaller description text in the photo tiles, the text block
// sits lower, and the Cock Knots photo is shown 25% smaller (top of the tile) so more of the line-up is visible.
const MOBILE_TWEAKS = `
@media (max-width:600px){
kk-home[part="page"] .bento .tile p{font-size:14.5px;line-height:1.45;margin:6px 0 10px}
kk-home[part="page"] .bento .tile{padding:22px 22px 18px}
kk-home[part="page"] .bento .t-knots{background:#060506}
kk-home[part="page"] .bento .t-knots>img.bg{top:0;bottom:auto;height:75%;object-position:50% 70%;-webkit-mask-image:linear-gradient(#000 70%,transparent);mask-image:linear-gradient(#000 70%,transparent)}
}`;
import { fitEditorSandbox } from './editor-sandbox.js';
import qrcode from 'qrcode-generator';

// QR code as an SVG (dark modules on white), for the AR section's "scan to open on your phone"
function qrSVG(text) {
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  const n = q.getModuleCount(); let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`;
  return `<svg viewBox="-1 -1 ${n + 2} ${n + 2}" role="img" aria-label="QR code to open this on your phone" shape-rendering="crispEdges"><path d="${d}" fill="#0B0614"/></svg>`;
}
fitEditorSandbox();

const SCRIPT_SRC = (document.currentScript && document.currentScript.src) || '';
const VERSION = typeof __VERSION__ !== 'undefined' ? __VERSION__ : 'main';
const BASE = /\/dist\/kk-home(\.min)?\.js(\?.*)?$/.test(SCRIPT_SRC)
  ? SCRIPT_SRC.replace(/dist\/kk-home(\.min)?\.js(\?.*)?$/, '')
  : 'https://cdn.jsdelivr.net/gh/AusFlexDesigns/kinky-kreatures-3d@' + VERSION + '/';
const VIEWER_SRC = BASE + 'dist/kk-viewer.js';
const SHOP = 'https://www.kinkykreatures.au/product-page/';
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const CHAR = {'the-black-lotus-masturbator':'black-lotus','draco-the-lava-dragon':'draco','giga-the-cut-flared-dragon-dildo':'giga','horned-devil-the-katerpillar':'horned-devil','kaden-the-dragon-tail':'kaden','kaio-the-wolf':'kaio','kraken-the-tentacle':'kraken','krescent-the-unicorn':'krescent','kristal-the-dragon-egg':'kristal','saddleback-the-kataterpillar':'saddleback','zilla-the-dragon':'zilla'};
const P = [
  ['kraken-the-tentacle', 'Kraken', 'The Tentacle', 115, '', ['dildos', 'grinders'], 1],
  ['cock-knots-wearable', 'Cock Knots', 'Wearable', 100, 'Most popular', ['wearables'], 1],
  ['zilla-the-dragon', 'Zilla', 'The Dragon', 115, '', ['dildos'], 1],
  ['kaio-the-wolf', 'Kaio', 'The Wolf', 90, '', ['dildos'], 1],
  ['krescent-the-unicorn', 'Krescent', 'The Unicorn', 115, '', ['dildos'], 1],
  ['giga-the-cut-flared-dragon-dildo', 'Giga', 'Cut & Flared Dragon', 120, '', ['dildos'], 1],
  ['draco-the-lava-dragon', 'Draco', 'The Lava Dragon', 145, '', ['dildos', 'grinders'], 1],
  ['kaden-the-dragon-tail', 'Kaden', 'The Dragon Tail', 185, '', ['dildos', 'masturbators'], 1],
  ['cybertech-syndicatecollection', 'Cyber Tech', 'Syndicate Collection', 100, 'New', ['dildos', 'wearables'], 1],
  ['tiamat-dragon-goddess-masturbator', 'Tiamat', 'Dragon Goddess', 135, '', ['masturbators'], 1],
  ['the-black-lotus-masturbator', 'The Black Lotus', 'Masturbator', 135, '', ['masturbators'], 1],
  ['kristal-the-dragon-egg', 'Kristal', 'The Dragon Egg', 135, '', ['plugs'], 1],
  ['octoplug-butt-plug', 'Octoplug', 'Butt Plug', 85, '', ['plugs'], 1],
  ['slime-monster-knot', 'Slime', 'Monster Knot', 115, '', ['dildos'], 1],
  ['dragon-sheath-wearable', 'Dragon Sheath', 'Wearable', 105, '', ['wearables'], 1],
  ['horned-devil-the-katerpillar', 'Horned Devil', 'The Katerpillar', 245, '', ['grinders'], 1],
  ['saddleback-the-kataterpillar', 'Saddleback', 'The Katerpillar', 200, '', ['grinders'], 1],
  ['tentacle-vibe-wrap', 'Tentacle', 'Vibe Wrap', 115, '', ['wearables'], 1],
  ['tentacle-masturbator-glove', 'Tentacle', 'Grinding Glove', 95, '', ['grinders'], 1],
  ['foot-fetish-sole', 'Sole', 'Foot Fetish', 215, 'New', ['dildos'], 1],
  ['silicone-feet-fetish', 'Duo Sole', 'Feet Fetish', 250, 'New', ['dildos'], 1],
  ['coke-monster-soda-can', 'Soda or Monster', 'Drink Can', 115, 'New', ['dildos'], 0],
  ['tentacle-hoodie-unisex', 'Tentacle Hoodie', 'Unisex', 85, 'Sale', ['merch'], 0],
  ['kinky-octopus-t-shirt', 'Kinky Octopus', 'T-shirt', 40, 'Sale', ['merch'], 0],
  ['play-pony-underwear-ladies', 'Ladies Underwear', '3 pack · pick 3 designs', 40, '', ['merch'], 0],
];
const FILTERS = [['all', 'All'], ['dildos', 'Dildos'], ['masturbators', 'Masturbators'], ['wearables', 'Knots, sheaths & wraps'], ['grinders', 'Grinders'], ['plugs', 'Plugs & eggs'], ['merch', 'Merch']];
const HERO = [['kraken', 'Kraken', 'The Tentacle', 115, 'kraken-the-tentacle'], ['zilla', 'Zilla', 'The Dragon', 115, 'zilla-the-dragon'], ['kaio', 'Kaio', 'The Wolf', 90, 'kaio-the-wolf'], ['krescent', 'Krescent', 'The Unicorn', 115, 'krescent-the-unicorn'], ['draco', 'Draco', 'The Lava Dragon', 145, 'draco-the-lava-dragon'], ['giga', 'Giga', 'Cut & Flared Dragon', 120, 'giga-the-cut-flared-dragon-dildo'], ['kristal', 'Kristal', 'The Dragon Egg', 135, 'kristal-the-dragon-egg'], ['tiamat', 'Tiamat', 'Dragon Goddess', 135, 'tiamat-dragon-goddess-masturbator']];
const SOLID = [['Violet', '#4B2BB8'], ['Purple', '#7A3FC9'], ['Black', '#1E1A26'], ['Red', '#B3202E'], ['Blue', '#1F4FD1'], ['Aqua', '#1A8FA3'], ['Green', '#2E9E4F'], ['Pink', '#F05497'], ['Gold', '#C6A627'], ['White', '#E8E2DA']];
const SWIRL = [['None', ''], ['Hot pink', '#FF5FA2'], ['UV yellow', '#D5E020'], ['UV blue', '#00AFF0'], ['UV green', '#89D600'], ['Neon orange', '#F18004'], ['Glitter silver', '#B8B3BC'], ['Glitter gold', '#E0C04A'], ['Black', '#16131D'], ['White', '#F1ECE6']];
const SIL = { kraken: ['Kraken', { small: 'xsmall', medium: 'medium', large: 'large' }], krescent: ['Krescent', { small: 'small', medium: 'medium', large: 'large' }], giga: ['Giga', { small: 'small', medium: 'medium', large: 'large' }], kaio: ['Kaio', { small: 'xsmall', medium: 'medium', large: 'xlarge' }], 'cyber-tech': ['Core Node', { small: 'core-node', medium: 'core-node', large: 'core-node' }], kaden: ['Kaden', { small: 'small', medium: 'small', large: 'large' }], draco: ['Draco', { small: 'small', medium: 'medium', large: 'large' }], zilla: ['Zilla', { small: 'small', medium: 'medium', large: 'large' }], slime: ['Slime', { small: 'main', medium: 'main', large: 'main' }], octoplug: ['Octoplug', { small: 'small', medium: 'medium', large: 'large' }], kristal: ['Kristal', { small: 'small', medium: 'medium', large: 'large' }] };
const DIM = { 'kraken-xsmall': [20.9, 9.1], 'kraken-medium': [29.7, 11.3], 'kraken-large': [30.0, 11.4], 'zilla-small': [14.9, 8.0], 'zilla-medium': [20.8, 10.3], 'zilla-large': [29.1, 13.7], 'kaio-xsmall': [17.7, 9.1], 'kaio-medium': [21.5, 9.2], 'kaio-xlarge': [30.3, 12.3], 'krescent-small': [20.1, 8.0], 'krescent-medium': [28.0, 11.2], 'krescent-large': [37.1, 14.8], 'draco-small': [22.3, 13.2], 'draco-medium': [25.7, 15.0], 'draco-large': [29.3, 15.1], 'giga-small': [20.5, 8.4], 'giga-medium': [27.7, 11.7], 'giga-large': [34.5, 14.1], 'kristal-small': [13.4, 12.4], 'kristal-medium': [15.3, 12.5], 'kristal-large': [17.7, 12.4], 'octoplug-small': [9.7, 6.9], 'octoplug-medium': [14.5, 10.4], 'octoplug-large': [19.6, 13.9], 'kaden-small': [29.7, 11.5], 'kaden-large': [29.7, 11.4], 'slime-main': [19.1, 10.5], 'cyber-tech-core-node': [23.5, 10.5] };
const charSrc = (slug) => CHAR[slug] ? `${BASE}assets/kreatures/${CHAR[slug]}.${CHAR[slug] === 'giga' ? 'gif' : 'svg'}` : '';

let viewerLoading = null;
function loadViewer() {
  if (customElements.get('kk-toy-viewer')) return Promise.resolve();
  if (!viewerLoading) viewerLoading = new Promise((ok, bad) => { const s = document.createElement('script'); s.src = VIEWER_SRC; s.onload = ok; s.onerror = bad; document.head.appendChild(s); });
  return viewerLoading;
}

// Buttons elsewhere on the page (normal Wix buttons) link to …#bestiary or …#scale; scroll to the block instead of reloading.
function hashTarget(hash) { const m = /^#(bestiary|scale|kreatures-[a-z]+)$/.exec(hash || ''); if (!m) return null;
  return document.querySelector(`kk-home[part="${m[1].startsWith('kreatures') ? 'bestiary' : m[1]}"]`); }
function scrollToBlock(el) { const y = el.getBoundingClientRect().top + window.scrollY - 140; window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); }
if (!window.__kkHomeLinks) {
  window.__kkHomeLinks = true;
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href*="#"]'); if (!a) return;
    let u; try { u = new URL(a.href, location.href); } catch (err) { return; }
    const el = hashTarget(u.hash); if (!el) return;
    const here = u.pathname.replace(/\/$/, '') === location.pathname.replace(/\/$/, '') || u.pathname === '/' ;
    if (!here && !document.contains(el)) return;
    e.preventDefault(); e.stopPropagation(); history.replaceState(null, '', u.hash); scrollToBlock(el); window.dispatchEvent(new HashChangeEvent('hashchange'));
  }, true);
}

const MODELS = 'https://ausflexdesigns.github.io/kinky-kreatures-models/models/';
// Real destinations for the sample's placeholder links (the sample pointed these at #join).
const LINKS = {
  vote: 'https://www.kinkykreatures.au/blog',
  affiliate: 'https://www.kinkykreatures.au/account/my-account',
};

const STYLE_ID = 'kk-home-style';
function injectStyle() {
  if (document.getElementById(STYLE_ID)) return;
  if (!document.querySelector('link[data-kk-fonts]')) {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.dataset.kkFonts = '1';
    l.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Assistant:wght@400;600;700&display=swap';
    document.head.appendChild(l);
  }
  const st = document.createElement('style'); st.id = STYLE_ID;
  st.textContent = `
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
`;
  document.head.appendChild(st);
}

class KKHome extends HTMLElement {
  static get observedAttributes() { return ['us-pricing', 'subscribe-result']; }
  connectedCallback() {
    if (this._done) return; this._done = true;
    injectStyle();
    const part = this.getAttribute('part') || 'stage';
    if (part === 'page') return this._page();
    if (part === 'stage') this._stage();
    else if (part === 'bestiary') this._bestiary();
    else if (part === 'scale') this._scale();
    this._offC = onCountry(() => this._prices());
    // Wix puts custom elements in a 980 px column; the grid and lineup can use more of a wide window (attribute wide="1320").
    if (this.hasAttribute('wide')) {
      const fit = () => { const vw = document.documentElement.clientWidth, max = Number(this.getAttribute('wide')) || 1320;
        const w = Math.min(vw - (vw < 760 ? 24 : 48), max); this.style.width = w + 'px'; this.style.marginLeft = '0px';
        const left = this.getBoundingClientRect().left; this.style.marginLeft = ((vw - w) / 2 - left) + 'px'; };
      fit(); window.addEventListener('resize', fit); this._fit = fit;
    }
  }
  disconnectedCallback() { if (this._offC) this._offC(); }
  attributeChangedCallback(name, o, v) { if (name === 'subscribe-result') { if (v && this._subDone) this._subDone(v.startsWith('ok')); return; } this._prices(); }
  get _usp() { try { return JSON.parse(this.getAttribute('us-pricing') || 'null'); } catch (e) { return null; } }
  _money(aud) {
    const s = this._usp; const v = s && isUs(currentCountry()) ? usPrice(aud, s) : aud;
    return '$' + (Number.isInteger(v) ? v : v.toFixed(2));
  }
  _prices() {
    this.querySelectorAll('[data-aud]').forEach((el) => { el.textContent = this._money(Number(el.dataset.aud)); });
  }

  // ---------- the whole approved home page (design/home-sample.html) ----------
  _page() {
    if (!document.getElementById('kk-home-page-style')) { const st = document.createElement('style'); st.id = 'kk-home-page-style'; st.textContent = PAGE_CSS + '\n/* the home page has its own reviews section; hide the review app\'s extra home-page carousel (it also adds a second H1) */\n.fera-widget-targetSection--home.fera-testimonialCarousel-widget{display:none!important}' + MOBILE_TWEAKS; document.head.appendChild(st); }
    this.innerHTML = PAGE_HTML.split('__BASE__').join(BASE).split('__MODELS__').join(MODELS);
    this.id = 'top';
    // FAQ structured data for search engines and AI answers
    // FAQ structured data is added server-side by the home page code (velo/pages/home.js), so crawlers see it without JavaScript.
    // an image that fails to load (a CDN hiccup) gets one retry, so the size chart doesn't show a broken outline
    if (!this._retry) { this._retry = true; this.addEventListener('error', (e) => { const i = e.target; if (i && i.tagName === 'IMG' && !i.dataset.retried) { i.dataset.retried = '1'; const src = i.getAttribute('src'); setTimeout(() => { i.src = src + (src.includes('?') ? '&' : '?') + 'retry=1'; }, 700); } }, true); }
    // placeholder links in the sample → real pages
    this.querySelectorAll('a[href="#join"]').forEach((a) => {
      const t = a.textContent.toLowerCase();
      if (t.includes('vote')) a.href = LINKS.vote; else if (t.includes('affiliate')) a.href = LINKS.affiliate;
    });
    // break out of Wix's 980 px column to the full window width
    const inEditor = window.self !== window.top; // Wix editor runs custom elements in their own iframe
    const fit = () => { if (inEditor) return; const vw = document.documentElement.clientWidth; this.style.width = vw + 'px'; this.style.marginLeft = '0px';
      const left = this.getBoundingClientRect().left; this.style.marginLeft = (-left) + 'px'; };
    fit(); window.addEventListener('resize', fit); new ResizeObserver(fit).observe(document.documentElement);
    // Wix gives the element's box and its section a fixed minimum height (whatever the editor measured);
    // let them shrink to the page's real height so there's no empty band before the footer.
    const unpin = () => { this.style.minHeight = '0px'; let n = this.parentElement;
      for (let i = 0; n && i < 8; i++, n = n.parentElement) { if (/^(BODY|HTML|MAIN)$/.test(n.tagName) || n.id === 'PAGES_CONTAINER' || n.id === 'SITE_PAGES') break;
        n.style.minHeight = '0px'; if (n.tagName === 'SECTION') { n.style.height = 'auto'; break; } } };
    unpin(); setTimeout(unpin, 1500);
    loadViewer().catch((e) => console.warn('[kk-home] viewer failed', e));
    // newsletter: the page code (Velo) listens for kk-subscribe and answers with the subscribe-result attribute
    const hooks = { qr: qrSVG, subscribe: (form) => {
      const email = (form.querySelector('input[type=email]') || {}).value || ''; const thx = this.querySelector('#thx'); const btn = form.querySelector('button');
      if (btn) btn.disabled = true;
      this._subTimer = setTimeout(() => { if (btn) btn.disabled = false; if (thx) { thx.textContent = "Sorry, we couldn't sign you up just now. Please try again in a minute."; thx.hidden = false; } }, 10000);
      this.dispatchEvent(new CustomEvent('kk-subscribe', { detail: { email }, bubbles: true }));
    } };
    this._subDone = (ok) => { clearTimeout(this._subTimer); const thx = this.querySelector('#thx'); const btn = this.querySelector('#news button');
      if (btn) btn.disabled = false; if (thx) { thx.textContent = ok ? "Thanks – you're on the list!" : "Sorry, we couldn't sign you up just now. Please try again in a minute."; thx.hidden = false; } };
    try { runPage(BASE, hooks); } catch (e) { console.warn('[kk-home] page script failed', e); }
    // Arriving from another page with #faq, #see-it etc.: the sections only exist once this element has drawn, so scroll here.
    if (/^#[a-z][\w-]*$/i.test(location.hash) && window.self === window.top) {
      const t = this.querySelector(location.hash);
      if (t) setTimeout(() => { const y = t.getBoundingClientRect().top + window.scrollY - 110; window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); }, 900);
    }
    // prices in the visitor's currency (and US duty for the US), worked out from the AUD shelf price
    const localise = () => this.querySelectorAll('[data-aud]').forEach((el) => { const lp = localPrice(Number(el.dataset.aud)); el.textContent = formatMoney(lp.value, lp.cur, { cents: !lp.converted }) + (lp.converted ? ' ' + lp.cur : ''); });
    window.__kkLocalise = localise; localise(); this._offP = onPricing(localise);
  }

  // ---------- 3D stage ----------
  _stage() {
    this.innerHTML = `<div class="stagebox">
      <div class="stage">
        <span class="tag3d">Interactive 3D · drag to spin</span>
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
    </div>`;
    loadViewer().catch((e) => console.warn('[kk-home] viewer failed', e));
    const $ = (s) => this.querySelector(s);
    const v3d = $('[data-v]'), pick = $('[data-pick]'), stChar = $('[data-stchar]');
    pick.innerHTML = HERO.map((h, i) => `<button class="chip" type="button" data-h="${i}" aria-pressed="${i === 0}">${charSrc(h[4]) ? `<img class="ci" src="${charSrc(h[4])}" alt="" aria-hidden="true">` : ''}${esc(h[1])}</button>`).join('');
    const setStChar = (slug) => { const s = charSrc(slug); stChar.hidden = !s; if (s) { stChar.classList.remove('in'); stChar.src = s; void stChar.offsetWidth; stChar.classList.add('in'); } };
    const show = (h) => {
      v3d.setAttribute('model', h[0]);
      $('[data-np]').textContent = h[1];
      const sub = $('[data-nps]'); sub.innerHTML = `${esc(h[2])} · from <span data-aud="${h[3]}"></span>`;
      const l = $('[data-npl]'); l.href = SHOP + h[4]; l.textContent = `Shop ${h[1]} →`;
      setStChar(h[4]); this._prices();
    };
    show(HERO[0]);
    // Kreature row: arrows + mouse drag on desktop, swipe on phones
    const prev = $('[data-prev]'), next = $('[data-next]');
    const upd = () => { const max = pick.scrollWidth - pick.clientWidth; prev.disabled = pick.scrollLeft < 4; next.disabled = pick.scrollLeft > max - 4; };
    const page = (d) => pick.scrollBy({ left: d * pick.clientWidth * 0.7, behavior: 'smooth' });
    prev.addEventListener('click', () => page(-1)); next.addEventListener('click', () => page(1));
    pick.addEventListener('scroll', upd, { passive: true }); new ResizeObserver(upd).observe(pick); upd();
    let down = null, moved = false;
    pick.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = { x: e.clientX, s: pick.scrollLeft }; moved = false; });
    window.addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - down.x; if (Math.abs(dx) > 5) { moved = true; pick.classList.add('dragging'); } pick.scrollLeft = down.s - dx; });
    window.addEventListener('pointerup', () => { down = null; setTimeout(() => pick.classList.remove('dragging'), 0); });
    pick.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopImmediatePropagation(); moved = false; } }, true);
    pick.addEventListener('click', (e) => {
      const b = e.target.closest('[data-h]'); if (!b) return;
      pick.querySelectorAll('[data-h]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const l = b.offsetLeft, r = l + b.offsetWidth; if (l < pick.scrollLeft || r > pick.scrollLeft + pick.clientWidth) pick.scrollTo({ left: l - (pick.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
      show(HERO[+b.dataset.h]);
    });
    // colours
    let c1 = '#4B2BB8', c2 = '#FF5FA2';
    const sw = (sel, list, cur) => { const el = $(sel); el.innerHTML = list.map(([n, c]) => `<button class="sw${c ? '' : ' none'}" type="button" data-c="${c}" aria-pressed="${c === cur}" title="${esc(n)}" aria-label="${esc(n)}"${c ? ` style="background:${c}"` : ''}></button>`).join(''); return el; };
    const nameOf = (list, c) => (list.find((x) => x[1] === c) || [''])[0];
    const pourTxt = () => { $('[data-pour]').innerHTML = `<b>${esc(nameOf(SOLID, c1))}</b>${c2 ? ' + <b>' + esc(nameOf(SWIRL, c2)) + '</b>' : ''}`; };
    const s1 = sw('[data-c1]', SOLID, c1), s2 = sw('[data-c2]', SWIRL, c2);
    const setC = (a, b) => { c1 = a; c2 = b; v3d.setAttribute('colour', c1); if (c2) v3d.setAttribute('colour2', c2); else v3d.removeAttribute('colour2');
      s1.querySelectorAll('[data-c]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.c === c1))); s2.querySelectorAll('[data-c]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.c === c2))); pourTxt(); };
    s1.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) setC(b.dataset.c, c2); });
    s2.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) setC(c1, b.dataset.c); });
    $('[data-shuffle]').addEventListener('click', () => { const a = SOLID[Math.floor(Math.random() * SOLID.length)][1]; let b; do { b = SWIRL[1 + Math.floor(Math.random() * (SWIRL.length - 1))][1]; } while (b === a); setC(a, b); });
    pourTxt();
  }

  // ---------- bestiary ----------
  _bestiary() {
    this.innerHTML = `<div class="filters" data-filters role="group" aria-label="Filter Kreatures"></div><div class="grid" data-grid aria-live="polite"></div>`;
    const rib = (r) => !r ? '' : `<span class="rb ${r === 'Most popular' ? 'gold' : r === 'Sale' ? 'sale' : ''}">${esc(r)}</span>`;
    const grid = this.querySelector('[data-grid]'), fw = this.querySelector('[data-filters]');
    const img = (slug) => `${BASE}assets/home/p/${slug}.webp`;
    const draw = (f) => {
      const list = P.filter((p) => f === 'all' || p[5].includes(f));
      grid.innerHTML = list.map((p) => `<a class="card" href="${SHOP + p[0]}"><div class="card-in">
        <div class="ph"><img src="${img(p[0])}" alt="${esc(p[1] + ' – ' + p[2])}" loading="lazy" width="600" height="600">${rib(p[4])}${p[6] ? '<span class="ar">3D · AR</span>' : ''}</div>
        <div class="meta">${charSrc(p[0]) ? `<img class="kc" src="${charSrc(p[0])}" alt="" aria-hidden="true" loading="lazy">` : ''}<b>${esc(p[1])}</b><span class="sub">${esc(p[2])}</span><span class="price">${p[5].includes('merch') && p[3] === 40 ? '' : '<small>from </small>'}<span data-aud="${p[3]}"></span> <small>AUD</small></span></div></div></a>`).join('') || '<p class="empty">Nothing here yet.</p>';
      this._prices();
    };
    fw.innerHTML = FILTERS.map(([k, l], i) => `<button class="chip" type="button" data-f="${k}" aria-pressed="${i === 0}">${esc(l)}</button>`).join('');
    fw.addEventListener('click', (e) => { const b = e.target.closest('[data-f]'); if (!b) return; fw.querySelectorAll('[data-f]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); draw(b.dataset.f); });
    // other parts of the page (category tiles) can pick a filter: location.hash #kreatures-dildos etc.
    const fromHash = () => { const m = /^#kreatures-([a-z]+)$/.exec(location.hash); if (m) { const b = fw.querySelector(`[data-f="${m[1]}"]`); if (b) b.click(); } };
    window.addEventListener('hashchange', fromHash);
    draw('all'); fromHash();
    if (hashTarget(location.hash) === this) setTimeout(() => scrollToBlock(this), 600);
  }

  // ---------- to scale ----------
  _scale() {
    this.innerHTML = `<div class="scalebar" role="group" aria-label="Size">
      <button class="chip" type="button" data-sz="small" aria-pressed="false">Smallest</button>
      <button class="chip" type="button" data-sz="medium" aria-pressed="true">Medium</button>
      <button class="chip" type="button" data-sz="large" aria-pressed="false">Biggest</button></div>
      <div class="lineup"><div class="rows" data-rows></div><div class="floor"></div></div>
      <p class="scalenote">Outlines traced from our 3D files. Every toy's page has its exact sizes, and you can see it at true size in your room with AR.</p>`;
    const rows = this.querySelector('[data-rows]'), lineup = rows.parentElement, MAXCM = 40;
    const draw = (sz) => {
      const keys = Object.entries(SIL).map(([toy, [, map]]) => `${toy}-${map[sz]}`);
      const sumW = 6.6 + keys.reduce((a, k) => a + DIM[k][1], 0), gap = 18, n = keys.length + 1;
      const avail = lineup.clientWidth - 62 - 18 - 60 - gap * (n - 1);
      const pc = Math.max(7, Math.min(460 / MAXCM, avail / sumW)), H = Math.round(MAXCM * pc);
      rows.style.height = H + 'px'; rows.style.setProperty('--pc', pc + 'px'); rows.style.setProperty('--gap', gap + 'px');
      let html = '<div class="ruler" aria-hidden="true">' + [0, 5, 10, 15, 20, 25, 30, 35, 40].map((c) => `<i style="top:${H - c * pc}px">${c} cm</i>`).join('') + '</div>';
      html += [10, 20, 30, 40].map((c) => `<div class="gridl" style="top:${H - c * pc}px" aria-hidden="true"></div>`).join('');
      html += `<div class="toy"><div class="can" role="img" aria-label="375 ml soda can, 11.5 cm"></div><span class="lbl"><b>Soda can</b>11.5 cm</span></div>`;
      html += Object.entries(SIL).map(([toy, [name, map]]) => { const k = `${toy}-${map[sz]}`; const [h] = DIM[k];
        return `<div class="toy" tabindex="0" title="${esc(name)} – ${h} cm tall"><img src="${BASE}assets/home/sil/${k}.png" alt="${esc(name)} outline, ${h} cm tall" style="height:${h * pc}px"><span class="lbl"><b>${esc(name)}</b>${h} cm</span></div>`; }).join('');
      rows.innerHTML = html;
    };
    let cur = 'medium';
    if (location.hash === '#scale') setTimeout(() => scrollToBlock(this), 600);
    this.querySelector('.scalebar').addEventListener('click', (e) => { const b = e.target.closest('[data-sz]'); if (!b) return; cur = b.dataset.sz; this.querySelectorAll('[data-sz]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); draw(cur); });
    let lastW = 0; new ResizeObserver(() => { if (lineup.clientWidth !== lastW) { lastW = lineup.clientWidth; draw(cur); } }).observe(lineup);
    let target = 0, raf = 0;
    const glide = () => { const d = target - lineup.scrollLeft; lineup.scrollLeft += d * 0.18; raf = Math.abs(d) > 0.5 ? requestAnimationFrame(glide) : 0; };
    const mark = () => lineup.classList.toggle('more', lineup.scrollWidth > lineup.clientWidth + 2);
    new ResizeObserver(mark).observe(lineup);
    lineup.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const max = lineup.scrollWidth - lineup.clientWidth; if (max <= 0) return;
      const r = lineup.getBoundingClientRect(), f = Math.min(1, Math.max(0, (e.clientX - r.left - 60) / (r.width - 120))); target = f * max; if (!raf) raf = requestAnimationFrame(glide); });
  }
}
if (!customElements.get('kk-home')) customElements.define('kk-home', KKHome);
