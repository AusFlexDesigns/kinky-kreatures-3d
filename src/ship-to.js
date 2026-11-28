// "Shipping to" — the visitor's delivery country, shared by every Kinky Kreatures element on the page.
// Stored in localStorage so it survives page changes. US visitors see prices with US import duty included.
const KEY = 'kk.shipTo';
const EVT = 'kk:shipto';
export const US_ZONE = ['US', 'PR', 'GU', 'VI', 'AS', 'MP', 'UM'];
export const isUs = (c) => US_ZONE.includes(String(c || '').toUpperCase());

const CODES = 'AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' ');
const TOP = ['AU', 'US', 'NZ', 'GB', 'CA'];

let names;
export function countryName(c) {
  if (!names) { try { names = new Intl.DisplayNames(['en'], { type: 'region' }); } catch (e) { names = { of: (x) => x }; } }
  try { return names.of(c) || c; } catch (e) { return c; }
}

function read() {
  try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); return v && /^[A-Z]{2}$/.test(v.c) ? v.c : null; } catch (e) { return null; }
}
export const getCountry = () => read();
export function setCountry(c) {
  c = String(c || '').toUpperCase();
  if (!/^[A-Z]{2}$/.test(c)) return;
  const old = read();
  try { localStorage.setItem(KEY, JSON.stringify({ c, t: Date.now() })); } catch (e) { /* private mode: still works for this page */ }
  window.__kkShipTo = c;
  if (old !== c) window.dispatchEvent(new CustomEvent(EVT, { detail: { country: c, previous: old } }));
}
export const currentCountry = () => read() || window.__kkShipTo || null;
export function onCountry(fn) {
  const h = (e) => fn(e.detail.country, e.detail.previous);
  window.addEventListener(EVT, h);
  return () => window.removeEventListener(EVT, h);
}

// Best guess from the visitor's connection (only used to pre-fill the question; they confirm it).
async function guess() {
  const tries = [
    () => fetch('https://api.country.is/').then((r) => r.json()).then((j) => j.country),
    () => fetch('https://get.geojs.io/v1/ip/country.json').then((r) => r.json()).then((j) => j.country),
  ];
  for (const t of tries) {
    try {
      const c = await Promise.race([t(), new Promise((_, no) => setTimeout(() => no(new Error('slow')), 2500))]);
      if (/^[A-Z]{2}$/i.test(c || '')) return c.toUpperCase();
    } catch (e) { /* try the next one */ }
  }
  return 'AU';
}

const CSS = `
.kkst-back{position:fixed;inset:0;z-index:2147483000;background:rgba(6,3,12,.72);display:flex;align-items:center;justify-content:center;padding:18px;backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
.kkst-card{width:100%;max-width:420px;background:#0F0A1C;color:#E4DDF3;border:1px solid rgba(159,125,232,.45);border-radius:20px;padding:26px 24px 22px;box-shadow:0 24px 70px rgba(0,0,0,.55);font:400 15px/1.5 Montserrat,Arial,sans-serif}
.kkst-card h2{margin:0 0 6px;font:800 22px/1.2 Montserrat,Arial,sans-serif;color:#fff;letter-spacing:.01em}
.kkst-card p{margin:0 0 16px;color:#C8BFDB}
.kkst-card label{display:block;font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#C9B4FF;margin-bottom:6px}
.kkst-card select{width:100%;box-sizing:border-box;height:48px;border-radius:12px;border:1px solid rgba(159,125,232,.45);background:#060506;color:#fff;font:600 16px Montserrat,Arial,sans-serif;padding:0 12px;appearance:auto}
.kkst-card button{margin-top:16px;width:100%;height:50px;border:0;border-radius:14px;background:#8858ED;color:#fff;font:800 15px Montserrat,Arial,sans-serif;letter-spacing:.06em;cursor:pointer}
.kkst-card button:focus-visible,.kkst-card select:focus-visible{outline:3px solid #FF9CC8;outline-offset:2px}
.kkst-card small{display:block;margin-top:12px;color:#B9B0CC;font-size:12px;text-align:center}
`;
function css() {
  if (document.getElementById('kkst-css')) return;
  const s = document.createElement('style'); s.id = 'kkst-css'; s.textContent = CSS; document.head.appendChild(s);
}

// Ask where we're shipping to. Resolves with the chosen country code.
export function openPicker() {
  if (window.__kkShipToOpen) return window.__kkShipToOpen;
  css();
  window.__kkShipToOpen = new Promise((resolve) => {
    const cur = currentCountry();
    const list = TOP.concat(CODES.filter((c) => !TOP.includes(c)).sort((a, b) => countryName(a).localeCompare(countryName(b))));
    const back = document.createElement('div');
    back.className = 'kkst-back';
    back.innerHTML = `<div class="kkst-card" role="dialog" aria-modal="true" aria-labelledby="kkst-h">
      <h2 id="kkst-h">Where are we shipping to?</h2>
      <p>So we can show you the right prices for your country.</p>
      <label for="kkst-sel">Country</label>
      <select id="kkst-sel">${list.map((c, i) => `${i === TOP.length ? '<option disabled>──────────</option>' : ''}<option value="${c}">${countryName(c)}</option>`).join('')}</select>
      <button type="button">CONTINUE</button>
      <small>You can change this any time from the top of the page.</small>
    </div>`;
    const sel = back.querySelector('select');
    sel.value = cur || 'AU';
    if (!cur) guess().then((g) => { if (!sel.dataset.touched) sel.value = g; });
    sel.addEventListener('change', () => { sel.dataset.touched = '1'; });
    const done = () => {
      setCountry(sel.value);
      back.remove(); document.removeEventListener('keydown', key);
      window.__kkShipToOpen = null;
      resolve(sel.value);
    };
    const key = (e) => { if (e.key === 'Escape') done(); };
    back.querySelector('button').addEventListener('click', done);
    document.addEventListener('keydown', key);
    document.body.appendChild(back);
    setTimeout(() => sel.focus(), 50);
  });
  return window.__kkShipToOpen;
}

// First visit: ask once.
export function ensureCountry() {
  const c = currentCountry();
  return c ? Promise.resolve(c) : openPicker();
}

// Same price formula as the backend (backend/kkUsPricingCore.js) — the backend's settings are passed in.
export function usPrice(aud, s) {
  if (!s) return Number(aud);
  const raw = Number(aud) * (1 + (s.dutyRate || 0) + (s.extraRate || 0)) + (s.perItemAud || 0);
  const step = s.roundTo > 0 ? s.roundTo : 0.01;
  return Math.round(Math.ceil(raw / step - 1e-9) * step * 100) / 100;
}
