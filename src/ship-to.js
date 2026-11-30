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

// 18+ check, asked once together with the shipping country (replaces Wix's "Must be 18+" lightbox).
// Remembered in localStorage and a long-lived cookie, so it only shows again if the visitor clears their browser data.
const AGE_KEY = 'kk.age18';
export function ageOk() {
  try { if (localStorage.getItem(AGE_KEY)) return true; } catch (e) { /* private mode */ }
  return /(?:^|;\s*)kk_age18=1/.test(document.cookie || '') || !!window.__kkAge18;
}
function setAgeOk() {
  window.__kkAge18 = true;
  try { localStorage.setItem(AGE_KEY, String(Date.now())); } catch (e) { /* private mode */ }
  try { document.cookie = 'kk_age18=1; max-age=34560000; path=/; SameSite=Lax; Secure'; } catch (e) { /* ignore */ }
}
// Search engines and page-speed tools see the page without the question.
const isBot = () => /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|lighthouse|headlesschrome|pagespeed/i.test(navigator.userAgent || '');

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
.kkst-card small a{color:#C9B4FF}
.kkst-card .kkst-age{display:inline-block;margin:0 0 10px;padding:4px 10px;border-radius:999px;background:rgba(255,122,182,.16);border:1px solid rgba(255,122,182,.5);color:#FFB3D3;font:800 12px Montserrat,Arial,sans-serif;letter-spacing:.08em}
.kkst-card .kkst-no{display:block;margin:10px auto 0;background:none;border:0;color:#B9B0CC;font:600 13px Montserrat,Arial,sans-serif;text-decoration:underline;cursor:pointer;height:auto;width:auto;padding:4px}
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
    const needAge = !ageOk();
    back.innerHTML = `<div class="kkst-card" role="dialog" aria-modal="true" aria-labelledby="kkst-h">
      ${needAge ? `<span class="kkst-age">18+ ONLY</span>
      <h2 id="kkst-h">Welcome to Kinky Kreatures</h2>
      <p>This site is for adults. Please confirm you're 18 or older, and tell us where we're shipping to so we can show the right prices.</p>` : `<h2 id="kkst-h">Where are we shipping to?</h2>
      <p>So we can show you the right prices, in your currency.</p>`}
      <label for="kkst-sel">Country</label>
      <select id="kkst-sel">${list.map((c, i) => `${i === TOP.length ? '<option disabled>──────────</option>' : ''}<option value="${c}">${countryName(c)}</option>`).join('')}</select>
      <button type="button" class="kkst-go">${needAge ? "I'M 18 OR OLDER – ENTER" : 'CONTINUE'}</button>
      ${needAge ? `<button type="button" class="kkst-no">I'm under 18</button>
      <small>By entering you confirm you're 18 or older and accept our <a href="https://www.kinkykreatures.au/terms-and-conditions" target="_blank" rel="noopener">Terms &amp; Conditions</a>. Prices show in your currency as a guide; you're charged in AUD at checkout.</small>` : `<small>Prices show in your local currency as a guide; you're charged in AUD at checkout. You can change this any time from the top of the page.</small>`}
    </div>`;
    const sel = back.querySelector('select');
    sel.value = cur || 'AU';
    if (!cur) guess().then((g) => { if (!sel.dataset.touched) sel.value = g; });
    sel.addEventListener('change', () => { sel.dataset.touched = '1'; });
    const done = () => {
      if (needAge) setAgeOk();
      setCountry(sel.value);
      back.remove(); document.removeEventListener('keydown', key);
      window.__kkShipToOpen = null;
      resolve(sel.value);
    };
    const key = (e) => { if (e.key === 'Escape' && !needAge) done(); };
    back.querySelector('.kkst-go').addEventListener('click', done);
    const no = back.querySelector('.kkst-no');
    if (no) no.addEventListener('click', () => { location.href = 'https://www.google.com/'; });
    document.addEventListener('keydown', key);
    document.body.appendChild(back);
    setTimeout(() => sel.focus(), 50);
  });
  return window.__kkShipToOpen;
}

// First visit: ask once (country, plus the 18+ check if it hasn't been confirmed yet).
export function ensureCountry() {
  const c = currentCountry();
  if (isBot()) return Promise.resolve(c || 'AU');
  return c && ageOk() ? Promise.resolve(c) : openPicker();
}

// Same price formula as the backend (backend/kkUsPricingCore.js) — the backend's settings are passed in.
export function usPrice(aud, s) {
  if (!s) return Number(aud);
  const raw = Number(aud) * (1 + (s.dutyRate || 0) + (s.extraRate || 0)) + (s.perItemAud || 0);
  const step = s.roundTo > 0 ? s.roundTo : 0.01;
  return Math.round(Math.ceil(raw / step - 1e-9) * step * 100) / 100;
}


// ---------- currency: every price is shown in the shipping country's currency (checkout is always in AUD) ----------
export const SITE_CURRENCY = 'AUD';
const CURRENCY_OF = (() => { const t = {"AED":"AE","AFN":"AF","ALL":"AL","AMD":"AM","AOA":"AO","ARS":"AR","AUD":"AU CC CX KI NF NR TV","AWG":"AW","AZN":"AZ","BAM":"BA","BBD":"BB","BDT":"BD","BGN":"BG","BHD":"BH","BIF":"BI","BMD":"BM","BND":"BN","BOB":"BO","BRL":"BR","BSD":"BS","BWP":"BW","BYN":"BY","BZD":"BZ","CAD":"CA","CDF":"CD","CHF":"CH LI","CLP":"CL","CNY":"CN","COP":"CO","CRC":"CR","CUP":"CU","CVE":"CV","CZK":"CZ","DJF":"DJ","DKK":"DK FO GL","DOP":"DO","DZD":"DZ","EGP":"EG","ERN":"ER","ETB":"ET","EUR":"AD AT AX BE BL CY DE EE ES FI FR GF GP GR HR IE IT LT LU LV MC ME MF MQ MT NL PM PT RE SI SK SM VA YT","FJD":"FJ","FKP":"FK","GBP":"GB GG IM JE","GEL":"GE","GHS":"GH","GIP":"GI","GMD":"GM","GNF":"GN","GTQ":"GT","GYD":"GY","HKD":"HK","HNL":"HN","HTG":"HT","HUF":"HU","IDR":"ID","ILS":"IL PS","INR":"BT IN","IQD":"IQ","IRR":"IR","ISK":"IS","JMD":"JM","JOD":"JO","JPY":"JP","KES":"KE","KGS":"KG","KHR":"KH","KMF":"KM","KPW":"KP","KRW":"KR","KWD":"KW","KYD":"KY","KZT":"KZ","LAK":"LA","LBP":"LB","LKR":"LK","LRD":"LR","LYD":"LY","MAD":"EH MA","MDL":"MD","MGA":"MG","MKD":"MK","MMK":"MM","MNT":"MN","MOP":"MO","MRU":"MR","MUR":"MU","MVR":"MV","MWK":"MW","MXN":"MX","MYR":"MY","MZN":"MZ","NGN":"NG","NIO":"NI","NOK":"NO SJ","NPR":"NP","NZD":"CK NU NZ PN TK","OMR":"OM","PAB":"PA","PEN":"PE","PGK":"PG","PHP":"PH","PKR":"PK","PLN":"PL","PYG":"PY","QAR":"QA","RON":"RO","RSD":"RS","RUB":"RU","RWF":"RW","SAR":"SA","SBD":"SB","SCR":"SC","SDG":"SD","SEK":"SE","SGD":"SG","SHP":"SH","SLE":"SL","SOS":"SO","SRD":"SR","SSP":"SS","STN":"ST","SYP":"SY","SZL":"SZ","THB":"TH","TJS":"TJ","TMT":"TM","TND":"TN","TOP":"TO","TRY":"TR","TTD":"TT","TWD":"TW","TZS":"TZ","UAH":"UA","UGX":"UG","USD":"AS BQ EC FM GU MH MP PR PW SV TC TL UM US VG VI ZW","UYU":"UY","UZS":"UZ","VES":"VE","VND":"VN","VUV":"VU","WST":"WS","XAF":"CF CG CM GA GQ TD","XCD":"AG AI DM GD KN LC MS VC","XCG":"CW SX","XOF":"BF BJ CI GW ML NE SN TG","XPF":"NC PF WF","YER":"YE","ZAR":"LS NA ZA","ZMW":"ZM"}; const m = {}; for (const [cur, cs] of Object.entries(t)) cs.split(' ').forEach((c) => { m[c] = cur; }); return m; })();
export const currencyOf = (c) => CURRENCY_OF[String(c || '').toUpperCase()] || SITE_CURRENCY;
const PKEY = 'kk.pricing';
const PEVT = 'kk:pricing';
// What the page code (Velo) tells us: { cur, rate } = AUD→cur from Wix's currency converter, and us = US pricing settings.
function readPricing() { try { return JSON.parse(localStorage.getItem(PKEY) || 'null') || {}; } catch (e) { return window.__kkPricing || {}; } }
export function setPricing(p) {
  const old = readPricing(); const next = { ...old, ...p, rates: { ...(old.rates || {}), ...(p.rates || {}) }, t: Date.now() };
  window.__kkPricing = next;
  try { localStorage.setItem(PKEY, JSON.stringify(next)); } catch (e) { /* ok */ }
  window.dispatchEvent(new CustomEvent(PEVT, { detail: next }));
}
export const getPricing = () => window.__kkPricing || readPricing();
export function onPricing(fn) { const h = () => fn(getPricing()); window.addEventListener(PEVT, h); window.addEventListener(EVT, h); return () => { window.removeEventListener(PEVT, h); window.removeEventListener(EVT, h); }; }
// AUD shelf price -> what this visitor sees: US duty added for the US zone, then converted to their currency.
// Returns { aud, value, cur, converted }. Falls back to AUD until the exchange rate is known.
export function localPrice(aud, country = currentCountry()) {
  const p = getPricing(); let a = Number(aud);
  if (isUs(country) && p.us) a = usPrice(a, p.us);
  const cur = currencyOf(country);
  if (cur !== SITE_CURRENCY && p.rates && p.rates[cur] > 0) return { aud: a, value: a * p.rates[cur], cur, converted: true };
  return { aud: a, value: a, cur: SITE_CURRENCY, converted: false };
}
const NO_CENTS = new Set(['JPY', 'KRW', 'VND', 'IDR', 'CLP', 'ISK', 'HUF', 'TWD']);
export function formatMoney(value, cur, { cents = true } = {}) {
  const whole = NO_CENTS.has(cur) || !cents;
  let s;
  try { s = new Intl.NumberFormat('en-AU', { style: 'currency', currency: cur, currencyDisplay: 'narrowSymbol', minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: whole ? 0 : 2 }).format(whole ? Math.round(value) : value); }
  catch (e) { s = '$' + Number(value).toFixed(whole ? 0 : 2); }
  return s.replace(/\.00(?!\d)/, '');
}
// "$181.17 USD" style label, plus the AUD amount the card is charged.
export function priceLabel(aud, opts = {}) {
  const lp = localPrice(aud, opts.country);
  return { text: formatMoney(lp.value, lp.cur, opts), cur: lp.cur, converted: lp.converted, audText: formatMoney(lp.aud, SITE_CURRENCY, opts), aud: lp.aud };
}
