// Kinky Kreatures product page — a Wix custom element.
// Usage: <kk-product-page slug="kraken-the-tentacle"></kk-product-page>
// The page code (Velo) passes the store product in as JSON on the `product` attribute and listens for
// `kk-add-to-cart`, answering on the `cart-status` attribute. Everything is drawn in the light DOM
// (not a shadow root) so search engines read the product name, description and sections as page text.
import qrcode from 'qrcode-generator';
import { currentCountry, onCountry, ensureCountry, openPicker, isUs, usPrice, countryName, setPricing, getPricing, onPricing, localPrice, formatMoney, SITE_CURRENCY } from './ship-to.js';

const SCRIPT_SRC = (document.currentScript && document.currentScript.src) || '';
const VERSION = typeof __VERSION__ !== 'undefined' ? __VERSION__ : 'main';
const BASE = /\/dist\/kk-product(\.min)?\.js(\?.*)?$/.test(SCRIPT_SRC)
  ? SCRIPT_SRC.replace(/dist\/kk-product(\.min)?\.js(\?.*)?$/, '')
  : 'https://cdn.jsdelivr.net/gh/AusFlexDesigns/kinky-kreatures-3d@' + VERSION + '/';
const VIEWER_SRC = BASE + 'dist/kk-viewer.js';
// 3D web files are served from their own repository on GitHub Pages (too big for jsDelivr's 50 MB limit)
const MODELS = 'https://ausflexdesigns.github.io/kinky-kreatures-models/models/';
const CHART_IDS = ['50feb9_7c9beadf61744817a82ca079c887e20c', '50feb9_ffaea2b3db184b6691efdd462b70edc4'];
const CHART_DEFAULT = 'https://static.wixstatic.com/media/50feb9_7c9beadf61744817a82ca079c887e20c~mv2.jpg';
// Videos (YouTube): a thumbnail until someone presses play, then the real player (privacy-enhanced youtube-nocookie)
function videoSection(list) {
  const ok = list.filter((v) => /^[\w-]{11}$/.test(v.id || ''));
  if (!ok.length) return '';
  return `<section class="kkp-sec" aria-labelledby="kkp-vid"><h2 id="kkp-vid">${esc(ok[0].heading || 'Watch it in action')}</h2>
    ${ok.map((v) => `<div class="kkp-card kkp-vid">
      <div class="kkp-vid-frame"><button type="button" class="kkp-vid-play" data-yt="${esc(v.id)}" aria-label="Play video: ${esc(v.title || '')}">
        <img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy"><span class="kkp-vid-btn" aria-hidden="true"><svg viewBox="0 0 68 48" width="68" height="48"><path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.3.3 34 .3 34 .3s-21.3 0-26.5 1.4a8.5 8.5 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.7 47.7 34 47.7 34 47.7s21.3 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#f00"/><path d="M45 24 27 14v20z" fill="#fff"/></svg></span></button></div>
      <div class="kkp-vid-txt">${v.kicker ? `<p class="kkp-eyebrow">${esc(v.kicker)}</p>` : ''}<h3>${esc(v.title || '')}</h3>${cleanHTML(v.html || '')}
        <a class="kkp-vid-yt" href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener">Watch on YouTube${v.channel ? ' · ' + esc(v.channel) : ''} ↗</a></div>
    </div>`).join('')}
  </section>`;
}
// "Which fit?" — standard vs well endowed, measured by diameter (straight across the shaft)
function fitGuide(g) {
  const st = g.standard || {}, wl = g.well || {};
  return `<section class="kkp-sec kkp-fg" id="kkp-fitguide" aria-labelledby="kkp-fgh">
    <div><h2 id="kkp-fgh">${esc(g.title || 'Which fit?')}</h2>${cleanHTML(g.html || '')}</div>
    <div class="kkp-fg-art"><svg data-fitsvg data-on="" viewBox="0 0 640 440" role="img" aria-label="${esc(`${st.label || 'Standard'} fit ${st.range || ''}, ${wl.label || 'Well endowed'} fit ${wl.range || ''}, measured by diameter across the width of the penis`)}">
      <g fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M282 150 C258 150 256 124 260 100 C266 62 296 44 320 44 C344 44 374 62 380 100 C384 124 382 150 358 150"/>
        <path d="M320 46 V68"/>
        <path d="M282 150 V300 M358 150 V300"/>
        <path d="M282 300 C232 300 210 330 212 362 C214 398 246 414 276 408 C298 404 312 394 320 382 C328 394 342 404 364 408 C394 414 426 398 428 362 C430 330 408 300 358 300"/>
      </g>
      <g stroke="#FFD84D" stroke-width="3" fill="none" stroke-linecap="round"><path d="M290 226 H350" stroke-dasharray="6 6"/><path d="M290 214 V238 M350 214 V238"/></g>
      <text x="320" y="262" text-anchor="middle" fill="#FFD84D" font-family="Montserrat,Arial,sans-serif" font-weight="800" font-size="15" letter-spacing="1">⌀ DIAMETER</text>
      <g class="side std" font-family="Montserrat,Arial,sans-serif" font-weight="900" fill="#fff">
        <path class="hl" d="M214 196 L246 226 L214 256" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
        <text class="hl" x="196" y="166" text-anchor="end" font-size="21" letter-spacing="1" stroke="none">${esc((st.label || 'Standard').toUpperCase())}</text>
        <text class="hl" x="196" y="190" text-anchor="end" font-size="21" letter-spacing="1" stroke="none">FIT</text>
        <text class="hl" x="196" y="236" text-anchor="end" font-size="25" stroke="none">${esc(st.range || '')}</text>
      </g>
      <g class="side well" font-family="Montserrat,Arial,sans-serif" font-weight="900" fill="#fff">
        <path class="hl" d="M426 196 L394 226 L426 256" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
        <text class="hl" x="444" y="142" font-size="21" letter-spacing="1" stroke="none">${esc((wl.label || 'Well endowed').toUpperCase().split(' ')[0])}</text>
        <text class="hl" x="444" y="166" font-size="21" letter-spacing="1" stroke="none">${esc((wl.label || 'Well endowed').toUpperCase().split(' ').slice(1).join(' '))}</text>
        <text class="hl" x="444" y="190" font-size="21" letter-spacing="1" stroke="none">FIT</text>
        <text class="hl" x="444" y="236" font-size="25" stroke="none">${esc(wl.range || '')}</text>
      </g>
    </svg></div>
  </section>`;
}
const AU_MADE = BASE + 'assets/australian-made.webp'; // official Australian Made logo with a white keyline

// ---------- small helpers ----------
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (root, s) => root.querySelector(s);
const $$ = (root, s) => Array.from(root.querySelectorAll(s));
const money = (s) => String(s || '').replace(/\.00(?!\d)/, '');
const isPhone = () => !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
function wixImg(url, w, h, mode) {
  if (!url) return '';
  const m = /^https:\/\/static\.wixstatic\.com\/media\/([^/?#]+)/.exec(url);
  if (!m) return url;
  const name = m[1].replace(/~mv2/, '').replace(/[^a-zA-Z0-9._-]/g, '');
  return `https://static.wixstatic.com/media/${m[1]}/v1/${mode || 'fill'}/w_${w},h_${h},al_c,q_85,enc_auto/${name}`;
}
// Keep only simple formatting from store text (it is the shop's own content, but stay tidy and safe).
function cleanHTML(html) {
  if (!html) return '';
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html');
  const ok = new Set(['P', 'UL', 'OL', 'LI', 'STRONG', 'B', 'EM', 'I', 'U', 'BR', 'A', 'SPAN', 'H3', 'H4']);
  const walk = (el) => {
    for (const n of Array.from(el.childNodes)) {
      if (n.nodeType !== 1) continue;
      walk(n);
      if (!ok.has(n.tagName)) { n.replaceWith(...n.childNodes); continue; }
      if (n.tagName === 'SPAN' && /font-weight:\s*(700|bold)/i.test(n.getAttribute('style') || '')) {
        const b = doc.createElement('strong'); b.append(...n.childNodes); n.replaceWith(b); continue;
      }
      if (n.tagName === 'SPAN') { n.replaceWith(...n.childNodes); continue; }
      const href = n.tagName === 'A' ? n.getAttribute('href') : null;
      for (const a of Array.from(n.attributes)) n.removeAttribute(a.name);
      if (href && /^(https?:|\/)/i.test(href)) n.setAttribute('href', href);
    }
  };
  const root = doc.body.firstChild; walk(root);
  // drop empty paragraphs the store editor leaves behind
  $$(root, 'p').forEach((p) => { if (!p.textContent.replace(/ |​/g, '').trim() && !p.querySelector('br,a')) p.remove(); });
  return root.innerHTML;
}

// ---------- reviews (Fera, the site's reviews app; public read-only key, same one the Fera widget uses) ----------
const FERA_KEY = 'pk_bde2d8b64068b6f1ccceb589b50b6da98035f70481104f6ccce3bed28956c94a';
const FERA = 'https://cdn.fera.ai/api/v3/public/products/';
async function loadReviews(productId, offset = 0) {
  const url = `${FERA}${encodeURIComponent(productId)}/reviews.json?api_key=${FERA_KEY}&sort_by=quality%3Adesc&include_aggregate_rating=true&limit=50&page_size=50&offset=${offset}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('reviews ' + res.status);
  const j = await res.json();
  const list = (j.data || []).filter((r) => !r.is_test);
  return { rating: j.rating || null, total: (j.meta && j.meta.total_count) || list.length, list };
}
const withTimeout = (pr, ms) => Promise.race([pr, new Promise((res) => setTimeout(() => res(null), ms))]);
const STAR = '<path d="M12 2.6l2.85 6.05 6.6.83-4.86 4.57 1.25 6.55L12 17.36 6.16 20.6l1.25-6.55L2.55 9.48l6.6-.83z"/>';
function stars(rating, size = 18) {
  const row = Array.from({ length: 5 }, () => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${STAR}</svg>`).join('');
  const r = Math.max(0, Math.min(5, Number(rating) || 0));
  return `<span class="kkp-stars" role="img" aria-label="${r.toFixed(1).replace(/\.0$/, '')} out of 5 stars"><span class="bg">${row}</span><span class="fg" style="width:${(r / 5) * 100}%">${row}</span></span>`;
}
const revDate = (iso) => { try { return new Date(iso).toLocaleDateString('en-AU', { month: 'short', year: 'numeric' }); } catch (e) { return ''; } };

// ---------- icons ----------
const ICON = {
  cube: '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12"/><path d="M21 7l-9 5-9-5"/>',
  left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  verified: '<path d="M12 2l2.4 1.8 3-.2.9 2.9 2.5 1.7-1 2.8 1 2.8-2.5 1.7-.9 2.9-3-.2L12 22l-2.4-1.8-3 .2-.9-2.9-2.5-1.7 1-2.8-1-2.8 2.5-1.7.9-2.9 3 .2z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  truck: '<rect x="2" y="7" width="12" height="10" rx="1"/><path d="M14 10h4l3 3v4h-7"/><circle cx="6" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>',
  box: '<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-5M12 8h.01"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 2a10 10 0 0 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A5.6 5.6 0 0 0 22 9.8C22 5.5 17.5 2 12 2z"/>',
  star: '<path fill="currentColor" stroke="none" d="M12 2.6l2.85 6.05 6.6.83-4.86 4.57 1.25 6.55L12 17.36 6.16 20.6l1.25-6.55L2.55 9.48l6.6-.83z"/>',
  bases: '<rect x="3" y="15" width="18" height="5" rx="2"/><path d="M8 15V6a4 4 0 0 1 8 0v9"/>',
};
// a pointing hand for the touch hints (original drawing)
const FINGER = '<svg class="kkp-finger" width="40" height="48" viewBox="0 0 42 48" aria-hidden="true"><circle class="kkp-tap" cx="15" cy="7.5" r="7" fill="rgba(255,255,255,.45)"/><path d="M11.5 26V7.5a3.5 3.5 0 0 1 7 0V18a3.2 3.2 0 0 1 6.4 0v1.5a3.2 3.2 0 0 1 6.4 0V21a3.2 3.2 0 0 1 6.4 0v9c0 8-5 14-13 14h-3c-4.5 0-7.5-2-10-6l-6-9a3.4 3.4 0 0 1 5.6-3.8z" fill="#fff" stroke="#150A33" stroke-width="1.8" stroke-linejoin="round"/><path d="M18.5 18v6M24.9 19.5v5M31.3 21v4" stroke="#150A33" stroke-width="1.6" stroke-linecap="round"/></svg>';
const icon = (k, size = 20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;
// Amber warning triangle, for safety notices (section "warn": true, feature "warn": true in a page file).
const WARN_ICON = '<svg class="kkp-warn-ico" aria-hidden="true" width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="#FFC64D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4.5L29 27.5H3z" fill="rgba(255,198,77,.14)"/><path d="M16 13v7"/><circle cx="16" cy="23.6" r="1.1" fill="#FFC64D" stroke="none"/></svg>';
const FEATURE_ICON = {
  tentacle: '<svg aria-hidden="true" width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="#C9B4FF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 30L13.6 27.7L13.4 25.6L13.4 23.6L13.6 21.9L14 20.3L14.7 18.8L15.8 17.4L17.3 15.9L18.9 14.4L20.3 13L21.5 11.6L22.5 10.2L23.3 8.7L23.6 7L23.5 5.2L22.8 3.5L21.7 2.3L20.3 1.8L18.9 1.7L17.6 2.2L16.6 3.3L16.2 4.7L16.5 6L17 6.7L17.8 7.1L18.5 7.2L19.2 7L19.7 6.6L20 6L20 5.3L19.5 5.5L19.4 5.9L19.1 6.1L18.8 6.1L18.5 6L18.2 5.9L18.1 5.6L18 5.3L18.1 4.7L18.4 4.3L18.8 4.1L19.2 4.1L19.7 4.3L20.1 4.6L20.3 5.1L20.4 5.9L20.3 6.8L19.9 7.5L19.3 8.3L18.4 9.2L17.2 10.3L15.6 11.5L13.9 12.9L12 14.6L10.3 16.6L9.1 18.8L8.3 21.2L7.8 23.7L7.7 26.2L7.7 28.9L7.9 30.9Z"/><circle cx="10.3" cy="27.3" r="1.5"/><circle cx="10.8" cy="21.2" r="1.4"/><circle cx="13.5" cy="16" r="1.2"/><circle cx="18.1" cy="12" r="1.1"/><circle cx="21" cy="8.8" r="0.9"/><circle cx="21.8" cy="5.5" r="0.8"/></svg>',
  hexagon: '<svg aria-hidden="true" width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="#C9B4FF" stroke-width="1.6" stroke-linejoin="round"><polygon points="9.2,4.3 22.7,4.3 29.5,16 22.7,27.6 9.2,27.6 2.5,16"/><path d="M16 16L9.2 4.3M16 16L22.7 4.3M16 16L29.5 16M16 16L22.7 27.6M16 16L9.2 27.6M16 16L2.5 16" stroke-width="0.9" opacity="0.6"/><polygon points="12.6,10.1 19.3,10.1 22.7,16 19.3,21.8 12.6,21.8 9.2,16" stroke-width="0.9" opacity="0.6"/><polygon points="9.2,4.3 19,10.7 25.7,16 17.8,19.2 11.4,23.9 11.6,16" fill="#FF7AB6" fill-opacity="0.5" stroke="#FF7AB6"/></svg>',
  bases: `<svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#C9B4FF" stroke-width="2" stroke-linecap="round">${ICON.bases}</svg>`,
  scales: '<svg aria-hidden="true" width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="#C9B4FF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a6 6 0 0 1 12 0a6 6 0 0 1 12 0"/><path d="M4 20a6 6 0 0 1 12 0a6 6 0 0 1 12 0"/><path d="M10 16a6 6 0 0 1 12 0"/><path d="M10 24a6 6 0 0 1 12 0"/><path d="M4 28a6 6 0 0 1 12 0a6 6 0 0 1 12 0" stroke="#FF7AB6"/></svg>',
  knot: '<svg aria-hidden="true" width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="#C9B4FF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3h6v8c3.5 1 5.5 4.5 5.5 8.5S21.8 27 16 27s-8.5-3.5-8.5-7.5S9.5 12 13 11z"/><path d="M11 30h10" stroke="#FF7AB6"/><path d="M13 16c1.5-1 4.5-1 6 0" opacity=".6"/></svg>',
  flame: '<svg aria-hidden="true" width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="#C9B4FF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 30c-6 0-9.5-4-9.5-9 0-6 5-8.5 5-14 3.5 2 6 5 6.5 9 1.5-1 2.5-3 2.5-5 3 3 5 6.5 5 10.5 0 4.5-3.5 8.5-9.5 8.5z"/><path d="M16 30c-2.5 0-4-1.8-4-4 0-3 3-4 3-7 2.5 1.5 5 4 5 7 0 2.2-1.5 4-4 4z" stroke="#FF7AB6"/></svg>',
  vibe: '<svg aria-hidden="true" width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="#C9B4FF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="11" y="6" width="10" height="20" rx="5"/><path d="M5 11c-1.5 3-1.5 7 0 10M27 11c1.5 3 1.5 7 0 10" stroke="#FF7AB6"/><path d="M8 13c-.8 2-.8 4 0 6M24 13c.8 2 .8 4 0 6"/></svg>',
  foot: '<svg aria-hidden="true" width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="#C9B4FF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11 30c-4 0-5-4-4-9s1-10 4-13c2-2 6-2 7 1s-1 7 0 11 2 10-7 10z"/><circle cx="20.5" cy="5" r="2"/><circle cx="24.5" cy="8" r="1.6"/><circle cx="26.5" cy="12" r="1.4"/><circle cx="27" cy="16" r="1.2" stroke="#FF7AB6"/></svg>',
  hand: '<svg aria-hidden="true" width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="#C9B4FF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 29V15l-2.5-3.5a2 2 0 0 1 3.3-2.3L12 12V5a2 2 0 0 1 4 0v8V3.5a2 2 0 0 1 4 0V13V5a2 2 0 0 1 4 0v10c0 7-3 14-9 14z"/><circle cx="18" cy="22" r="1.3" stroke="#FF7AB6"/><circle cx="14" cy="19" r="1.1" stroke="#FF7AB6"/></svg>',
  sparkle: '<svg aria-hidden="true" width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="#C9B4FF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3l2.2 7.8L24 13l-7.8 2.2L14 23l-2.2-7.8L4 13l7.8-2.2z"/><path d="M25 20l1 3.5 3.5 1-3.5 1L25 29l-1-3.5-3.5-1 3.5-1z" stroke="#FF7AB6"/></svg>',
  suction: '<svg aria-hidden="true" width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="#C9B4FF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3v12"/><rect x="12" y="3" width="8" height="12" rx="4"/><path d="M5 27c0-6 5-10 11-10s11 4 11 10z"/><path d="M3 29h26" stroke="#FF7AB6"/></svg>',
  egg: '<svg aria-hidden="true" width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="#C9B4FF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3c6 0 10 9 10 16a10 10 0 0 1-20 0C6 12 10 3 16 3z"/><path d="M8 17l4-3 4 3 4-3 4 3M7 23l4-3 5 3 5-3 4 3" stroke="#FF7AB6"/></svg>',
  heart: '<svg aria-hidden="true" width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="#C9B4FF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 28S4 21 4 12a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 9-12 16-12 16z"/><path d="M10 12a3 3 0 0 1 3-3" stroke="#FF7AB6"/></svg>',
  ruler: '<svg aria-hidden="true" width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="#C9B4FF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="26" height="10" rx="2"/><path d="M8 11v4M13 11v6M18 11v4M23 11v6" stroke="#FF7AB6"/></svg>',
  lotus: '<svg aria-hidden="true" width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="#C9B4FF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 26c-3-3-4-8-0-16 4 8 3 13 0 16z"/><path d="M16 26c-5 0-10-4-11-11 6 1 9 5 11 11zM16 26c5 0 10-4 11-11-6 1-9 5-11 11z"/><path d="M5 29h22" stroke="#FF7AB6"/></svg>',
  chip: '<svg aria-hidden="true" width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="#C9B4FF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="14" height="14" rx="2"/><rect x="13" y="13" width="6" height="6" stroke="#FF7AB6"/><path d="M13 9V4M19 9V4M13 28v-5M19 28v-5M9 13H4M9 19H4M28 13h-5M28 19h-5"/></svg>',
  wave: '<svg aria-hidden="true" width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="#C9B4FF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12c4-4 6 4 10 0s6 4 10 0 4-2 6 0"/><path d="M3 20c4-4 6 4 10 0s6 4 10 0 4-2 6 0" stroke="#FF7AB6"/></svg>',
  warning: WARN_ICON,
  aumade: `<img src="${AU_MADE}" alt="Australian Made logo" width="52" height="47" style="object-fit:contain" loading="lazy">`,
};

const TRUST = {
  aumade: `<li><img src="${AU_MADE}" alt="" width="36" height="32">Australian Made Certified</li>`,
  silicone: `<li>${icon('shield')}Skin-safe silicone</li>`,
  ships: `<li>${icon('truck')}Ships in 2–5 business days</li>`,
  plain: `<li>${icon('box')}Plain, unmarked packaging</li>`,
};

// ---------- the colour chart (shared by every listing) ----------
const COLOURS = {
  Solid: [['Semi Translucent', 'Semi Translucent', '#C9CDD6', 'trans'], ['Black', 'Black', '#231F20'], ['White', 'White', '#FEFFFF'], ['Violet', 'Violet', '#6F21FD'], ['Purple', 'Purple', '#8A00F8'], ['Fuchsia', 'Fuchsia', '#FD12CA'], ['Red', 'Red', '#FF1F22'], ['Pink', 'Pink', '#FE4DA3'], ['Blue', 'Blue', '#201CFE'], ['Turquoise', 'Turquoise', '#1D94FC'], ['Green', 'Green', '#41BE41'], ['Brilliant Green', 'Brilliant Green', '#30FEE1'], ['Yellow', 'Yellow', '#FEFE13'], ['Orange', 'Orange', '#FCAB01'], ['Silver Grey', 'Silver Grey', '#7F8386']],
  Glitter: [['Glitter Black', 'Black', '#191723'], ['Glitter White', 'White', '#E8DBD3'], ['Glitter Silver', 'Silver', '#979296'], ['Glitter Red', 'Red', '#AB2530'], ['Glitter Blue', 'Blue', '#142F9A'], ['Glitter Aqua', 'Aqua', '#1A6372'], ['Glitter Purple', 'Purple', '#9E2F96'], ['Glitter Hot Pink', 'Hot Pink', '#941E58'], ['Glitter Bright Pink', 'Bright Pink', '#E14497'], ['Glitter Gold', 'Gold', '#C6A627'], ['Glitter Neon Pink', 'Neon Pink', '#B10C6E'], ['Glitter Neon Yellow', 'Neon Yellow', '#DFE503'], ['Glitter Neon Orange', 'Neon Orange', '#F18004'], ['Glitter Neon Green', 'Neon Green', '#89B225'], ['Glitter Neon Purple', 'Neon Purple', '#77539E']],
  Fluorescent: [['Fluorescent Pink', 'Pink', '#FF006F'], ['Fluorescent Yellow', 'Yellow', '#FFF200'], ['Fluorescent Orange', 'Orange', '#FF8800'], ['Fluorescent Green', 'Green', '#A6FF00'], ['Fluorescent Blue', 'Blue', '#00D5FF']],
  'UV · glow in the dark': [['UV Pink', 'Pink', '#FE447E'], ['UV Yellow', 'Yellow', '#D5E020'], ['UV Orange', 'Orange', '#F6941E'], ['UV Green', 'Green', '#89D600'], ['UV Blue', 'Blue', '#00AFF0']],
};
const lum = (hex) => { const v = parseInt(hex.slice(1), 16); return (0.299 * (v >> 16) + 0.587 * ((v >> 8) & 255) + 0.114 * (v & 255)) / 255; };

// ---------- styles (scoped to .kkp; overlays use .kkp-ov) ----------
const CSS = `
.kkp,.kkp-ov{--ink:#060506;--card:#0F0A1C;--card2:#160E2A;--line:rgba(159,125,232,.24);--line2:rgba(159,125,232,.45);--lav:#C9B4FF;--soft:#C8BFDB;--soft2:#B9B0CC;--text:#E4DDF3;--btn:#8858ED;--pink:#FF9CC8;
  font-family:Assistant,"Helvetica Neue",Helvetica,Arial,sans-serif;color:#fff;font-size:17px;line-height:1.55;-webkit-font-smoothing:antialiased}
.kkp *,.kkp-ov *{box-sizing:border-box}
.kkp{display:block;background:var(--ink);container:kkp/inline-size}
.kkp-in{max-width:1280px;margin:0 auto;padding:28px 40px 72px}
.kkp h1,.kkp h2,.kkp h3,.kkp-ov h2{font-family:Montserrat,"Helvetica Neue",Arial,sans-serif;margin:0;color:#fff}
.kkp p{margin:0}
.kkp a{color:var(--lav)}.kkp a:hover{color:#fff}
:where(.kkp) button{font:inherit;color:inherit;cursor:pointer}
.kkp button:focus-visible,.kkp a:focus-visible,.kkp input:focus-visible,.kkp-ov button:focus-visible{outline:3px solid #fff;outline-offset:2px}
.kkp-mont{font-family:Montserrat,"Helvetica Neue",Arial,sans-serif}
.kkp-crumbs{font-size:14px;color:var(--soft2);margin-bottom:18px}.kkp-crumbs a{color:var(--soft2);text-decoration:none}.kkp-crumbs a:hover{color:#fff}
.kkp-hero{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);grid-template-areas:"stage buy" "photos buy";gap:14px 40px;align-items:start}
.kkp-stage{grid-area:stage;position:relative;height:640px;border-radius:24px;overflow:hidden;background:radial-gradient(ellipse at 50% 38%,#4B23A1 0%,#23104A 55%,#120A22 100%);border:1px solid var(--line)}
.kkp-stage kk-toy-viewer{position:absolute;inset:0;width:100%;height:100%;min-height:0;--kk-bg:transparent;--kk-accent:#FF5FA2}
.kkp-stage>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.kkp-pill{position:absolute;top:16px;left:16px;z-index:3;font:700 12px/1 Montserrat,Arial,sans-serif;letter-spacing:1.5px;padding:10px 14px;border-radius:999px;background:rgba(6,5,6,.55);pointer-events:none}
.kkp-stage-ar{position:absolute;top:14px;right:14px;z-index:3;display:flex;align-items:center;gap:8px;font:700 13px/1 Montserrat,Arial,sans-serif;letter-spacing:.6px;padding:11px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:rgba(6,5,6,.5);color:#fff}
.kkp-stage-ar:hover{background:rgba(6,5,6,.75)}
.kkp-touch .kkp-stage-ar,.kkp-touch .kkp-arprompt{display:none!important}
.kkp-arprompt{position:absolute;left:50%;bottom:70px;transform:translateX(-50%);z-index:4;display:flex;align-items:center;gap:10px;padding:14px 20px;border-radius:999px;border:0;background:#fff;color:#0B0614;font:800 14px/1.1 Montserrat,Arial,sans-serif;letter-spacing:.8px;box-shadow:0 10px 30px rgba(0,0,0,.5);white-space:nowrap}
.kkp-photos{grid-area:photos;display:flex;flex-direction:column;gap:10px;margin-top:4px}
.kkp-rowhead{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
.kkp-rowhead h2{font-size:22px;font-weight:900;letter-spacing:.5px}
.kkp-rowhead p{font-size:14px;color:var(--soft2)}
.kkp-car{position:relative}
.kkp-car-vp{overflow:hidden;border-radius:16px}
.kkp-car-track{display:flex;gap:12px;transition:transform .35s ease}
.kkp-tile{flex:0 0 calc((100% - 36px)/4);height:200px;padding:0;border-radius:16px;overflow:hidden;border:1px solid var(--line);background:#120A22;cursor:zoom-in;position:relative}
.kkp-tile img{width:100%;height:100%;object-fit:cover;display:block}
.kkp-arrow{position:absolute;top:50%;transform:translateY(-50%);z-index:2;width:44px;height:44px;border-radius:999px;border:1px solid rgba(255,255,255,.4);background:rgba(6,5,6,.8);display:flex;align-items:center;justify-content:center;color:#fff}
.kkp-arrow[disabled]{opacity:.3;cursor:default}
.kkp-dots{display:none;justify-content:center;gap:6px;margin-top:4px}.kkp-dots i{width:6px;height:6px;border-radius:9px;background:rgba(201,180,255,.3);transition:width .2s,background .2s}.kkp-dots i.on{width:18px;background:var(--lav)}
.kkp-arrow.l{left:-14px}.kkp-arrow.r{right:-14px}
.kkp-buy{grid-area:buy;grid-row:1/span 2;position:sticky;top:24px;display:flex;flex-direction:column;gap:22px;padding:30px;border-radius:24px;background:var(--card);border:1px solid var(--line)}
.kkp-title{position:relative;display:flex;flex-direction:column;gap:6px;padding-right:110px}
.kkp-title.nochar{padding-right:0;min-height:0}
.kkp-eyebrow{font:700 12px/1.3 Montserrat,Arial,sans-serif;letter-spacing:2px;color:var(--lav)}
.kkp h1{font-size:56px;font-weight:900;line-height:1;letter-spacing:1px;text-transform:uppercase}
.kkp h1 .kkp-h1sub{display:block;margin-top:8px;font-size:20px;font-weight:600;letter-spacing:0;text-transform:none;color:#D9CFF2}
.kkp-head{position:relative;display:flex;flex-direction:column;gap:22px}
.kkp-char{position:absolute;top:0;right:0;z-index:0;width:120px;height:120px;object-fit:contain;object-position:right top;pointer-events:none;filter:drop-shadow(0 4px 14px rgba(0,0,0,.35))}
.kkp-head>*:not(.kkp-char){position:relative;z-index:1}
.kkp-price{font:800 36px/1.1 Montserrat,Arial,sans-serif}.kkp-price small{font-size:16px;font-weight:600;color:var(--soft2)}
.kkp-price s{font-size:20px;color:var(--soft2);font-weight:600;margin-left:8px}
.kkp-pay{font-size:14px;color:var(--soft2);margin-top:4px}
.kkp-ship{font-size:13px;color:var(--soft2);margin-top:6px}.kkp-ship b{color:var(--text)}
.kkp-ship button{background:none;border:0;padding:0;margin-left:4px;color:var(--lav);font:inherit;font-weight:700;text-decoration:underline;cursor:pointer}
.kkp-ship .us{display:block;color:var(--pink);font-weight:600;margin-top:2px}
.kkp-hook{color:var(--text)}
.kkp-opt{border:0;margin:0;padding:0;min-width:0}
.kkp-opt legend{display:flex;justify-content:space-between;gap:10px;width:100%;padding:0;margin-bottom:10px;font:800 13px/1.3 Montserrat,Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase}
.kkp-opt legend span+span{text-transform:none}
.kkp-opt legend span+span{font-family:Assistant,Arial,sans-serif;font-weight:600;letter-spacing:0;color:var(--lav)}
.kkp-chips{display:grid;grid-template-columns:repeat(var(--cols,4),minmax(0,1fr));gap:8px}
.kkp-chip{min-height:58px;padding:10px 8px;border-radius:12px;border:2px solid rgba(159,125,232,.35);background:transparent;color:#fff;text-align:center}
.kkp-chip.wide{text-align:left;padding:12px 14px}
.kkp-chip b{display:block;font:800 13px/1.25 Montserrat,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase}
.kkp-chip span{display:block;font-size:12.5px;opacity:.8;margin-top:2px}
.kkp-chip[aria-pressed="true"]{background:#fff;border-color:#fff;color:#0B0614}
.kkp-chip.na{opacity:.45}
.kkp-fixed{font-size:14px;color:var(--soft);margin-top:-8px}
.kkp-col{position:relative;display:flex;flex-direction:column;gap:8px}
.kkp-col-head{display:flex;justify-content:space-between;align-items:baseline}
.kkp-col-head label{font:800 13px/1.3 Montserrat,Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase}
.kkp-col-head span{font-size:13px;color:var(--lav)}
.kkp-field{position:relative}
.kkp-field input{width:100%;font:16px Assistant,Arial,sans-serif;padding:13px 44px 13px 14px;border-radius:12px;border:1px solid var(--line2);background:var(--ink);color:#fff}
.kkp-field input::placeholder{color:#8F86A6}
.kkp-field svg{position:absolute;right:14px;top:50%;transform:translateY(-50%);color:var(--lav);pointer-events:none}
.kkp-hint{font-size:13px;color:var(--soft2)}
.kkp-picker{position:absolute;left:-14px;right:-14px;top:calc(100% - 26px);z-index:30;padding:18px;border-radius:18px;background:var(--card2);border:1px solid rgba(201,180,255,.5);box-shadow:0 24px 60px rgba(0,0,0,.6);display:flex;flex-direction:column;gap:12px}
.kkp-picker[hidden]{display:none}
.kkp-pk-head{display:flex;justify-content:space-between;align-items:center;gap:10px}
.kkp-pk-head p{font:800 13px/1.2 Montserrat,Arial,sans-serif;letter-spacing:1.2px}
.kkp-count{flex:none;white-space:nowrap;font:800 12px/1 Montserrat,Arial,sans-serif;padding:6px 10px;border-radius:999px;background:rgba(159,125,232,.25)}
.kkp-pk-head>div{flex:none}.kkp-pk-head p{min-width:0}.kkp-ghost{white-space:nowrap}
.kkp-count.full{background:#fff;color:#0B0614}
.kkp-ghost{font-size:13px;padding:6px 12px;border-radius:999px;border:1px solid var(--line2);background:transparent}
.kkp-grp{font:700 11px/1.2 Montserrat,Arial,sans-serif;letter-spacing:1.5px;color:var(--soft2);text-transform:uppercase}
.kkp-sw{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:6px 4px}
.kkp-sw button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:4px 0;border:0;background:transparent;color:var(--text);font-size:10px;line-height:1.15;text-align:center}
.kkp-sw button[aria-disabled="true"]{opacity:.35}
.kkp-sw i{width:40px;height:40px;border-radius:10px;border:1px solid rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center}
.kkp-sw button[aria-pressed="true"] i{box-shadow:0 0 0 3px var(--card2),0 0 0 5px #fff}
.kkp-sw .glitter{background-image:radial-gradient(rgba(255,255,255,.75) .8px,transparent 1.4px),radial-gradient(rgba(255,255,255,.45) .8px,transparent 1.4px),radial-gradient(rgba(0,0,0,.25) 1px,transparent 1.6px);background-size:7px 7px,11px 11px,9px 9px;background-position:0 0,4px 6px,2px 3px}
.kkp-sw .trans{background-image:radial-gradient(circle at 30% 25%,rgba(255,255,255,.85) 0%,rgba(255,255,255,0) 55%),linear-gradient(160deg,rgba(255,255,255,.7) 0%,rgba(236,238,244,.45) 45%,rgba(200,205,216,.55) 100%),linear-gradient(45deg,rgba(60,50,90,.22) 25%,transparent 25%,transparent 75%,rgba(60,50,90,.22) 75%),linear-gradient(45deg,rgba(60,50,90,.22) 25%,transparent 25%,transparent 75%,rgba(60,50,90,.22) 75%);background-size:100% 100%,100% 100%,10px 10px,10px 10px;background-position:0 0,0 0,0 0,5px 5px}
.kkp-pk-two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.kkp-pk-two .kkp-sw{grid-template-columns:repeat(5,minmax(0,1fr))}
.kkp-pk-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-top:10px;border-top:1px solid var(--line)}
.kkp-pk-foot p{font-size:12px;color:var(--soft2)}
.kkp-pk-note{font-size:12px;color:var(--soft2);margin-top:8px}
.kkp-chartbtn{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border-radius:14px;border:1px solid var(--line2);background:rgba(136,88,237,.14);color:var(--text);font:700 14px/1 inherit;cursor:pointer}.kkp-chartbtn:hover{background:rgba(136,88,237,.28)}.kkp-chartbtn svg{width:18px;height:18px;flex:none}
.kkp-primary{height:44px;padding:0 20px;border-radius:999px;border:0;background:var(--btn);font:800 13px/1 Montserrat,Arial,sans-serif;letter-spacing:1px}
.kkp-cart{display:flex;flex-direction:column;gap:8px}
.kkp-cartrow{display:flex;gap:10px;align-items:stretch}
.kkp-qty{display:flex;align-items:center;border:1px solid var(--line2);border-radius:14px}
.kkp-qty button{width:44px;height:54px;border:0;background:transparent;font-size:20px}
.kkp-qty output{min-width:24px;text-align:center;font-weight:700}
.kkp-add{flex:1;height:56px;border-radius:14px;border:0;background:var(--btn);font:800 16px/1 Montserrat,Arial,sans-serif;letter-spacing:1px}
.kkp-add:hover{filter:brightness(1.1)}.kkp-add[disabled]{opacity:.7;cursor:progress}
.kkp-msg{font-size:14px;color:var(--pink)}.kkp-msg.ok{color:#9EF0B5}.kkp-msg:empty{display:none}
.kkp-trust{list-style:none;margin:0;padding:18px 0 0;border-top:1px solid var(--line);display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;font-size:14px;color:var(--text)}
.kkp-trust li{display:flex;gap:10px;align-items:center}.kkp-trust svg{color:var(--lav);flex:0 0 auto}.kkp-trust img{width:36px;height:32px;flex:0 0 auto;object-fit:contain}
.kkp-sec{margin-top:40px}
.kkp-sec>h2,.kkp-h2{font-size:34px;font-weight:900;letter-spacing:.5px;text-transform:uppercase;margin-bottom:24px}
.kkp-feat{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.kkp-card{padding:26px;border-radius:20px;background:var(--card);border:1px solid var(--line);display:flex;flex-direction:column;gap:10px}
.kkp-card h3{font-size:18px;font-weight:800}
.kkp-card p,.kkp-card li{color:var(--soft);font-size:15px}
.kkp-about{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
.kkp-rich{color:var(--text);min-width:0;overflow-wrap:anywhere}.kkp-rich p{margin:0 0 12px}.kkp-rich ul{margin:0 0 12px;padding-left:22px;list-style:disc}.kkp-rich ol{margin:0 0 12px;padding-left:22px;list-style:decimal}.kkp-rich li{display:list-item}.kkp-rich li{margin:4px 0}.kkp-rich li p{margin:0}.kkp-rich strong{color:#fff}
.kkp-fit{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:40px;align-items:stretch}
.kkp-lineup{display:flex;flex-direction:column;justify-content:flex-end;padding:16px 20px 12px;border-radius:24px;background:radial-gradient(ellipse at 50% 100%,#23104A 0%,#0F0A1C 70%);border:1px solid var(--line);--lh:390px}
.kkp-lu-row{position:relative;display:flex;align-items:flex-end;justify-content:space-between;padding:0 6px}
.kkp-lu-row:before{content:"";position:absolute;left:0;right:0;bottom:34px;height:1px;background:rgba(159,125,232,.35)}
.kkp-lu{display:flex;flex-direction:column;align-items:center;flex:0 0 calc(var(--lh)*var(--w))}
.kkp-lu img{display:block;height:calc(var(--lh)*var(--r));width:calc(var(--lh)*var(--w));max-width:none}
.kkp-lu .can{width:calc(var(--lh)*.17);height:calc(var(--lh)*.326);border-radius:12px;border:2px dashed rgba(200,191,219,.6)}
.kkp-lu b{height:34px;display:flex;align-items:center;font:800 13px/1 Montserrat,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase}
.kkp-lu.ref{flex:0 0 calc(var(--lh)*.185)}.kkp-lu.ref b{color:var(--soft2)}
.kkp-fit-side{display:flex;flex-direction:column;gap:18px}
.kkp-fit.nolu{grid-template-columns:minmax(0,1fr);max-width:760px}
.kkp-fit-side>h2{font-size:34px;font-weight:900;text-transform:uppercase}
.kkp-tablebox{overflow-x:auto;border-radius:16px;border:1px solid var(--line)}
.kkp table{width:100%;border-collapse:collapse;font-size:15px;text-align:left}
.kkp thead tr{background:#1A1030;font:700 12px/1.2 Montserrat,Arial,sans-serif;letter-spacing:1px}
.kkp th,.kkp td{padding:12px 14px}.kkp tbody tr{border-top:1px solid rgba(159,125,232,.18)}
.kkp tbody th{font:700 13px/1.2 Montserrat,Arial,sans-serif}
.kkp td small{display:block;color:var(--soft2);font-size:13px}
.kkp-ar{margin-top:28px;border-radius:24px;padding:36px 44px;background:radial-gradient(circle at 88% 15%,rgba(159,125,232,.55) 0%,rgba(159,125,232,0) 45%),linear-gradient(115deg,#4B23A1 0%,#23104A 58%,#120A22 100%);border:1px solid rgba(201,180,255,.45);display:flex;align-items:center;gap:40px;flex-wrap:wrap}
.kkp-phone{position:relative;width:132px;height:236px;flex:0 0 auto;border-radius:26px;border:3px solid #fff;background:linear-gradient(180deg,#3A2A55 0%,#2A1E3F 62%,#5B4A6E 62%,#4A3C5C 100%);overflow:hidden}
.kkp-phone:before{content:"";position:absolute;top:8px;left:50%;transform:translateX(-50%);width:36px;height:6px;border-radius:999px;background:#0B0614}
.kkp-phone img{position:absolute;left:50%;bottom:66px;transform:translateX(-50%);width:108px;height:124px;object-fit:contain;object-position:50% 100%;filter:drop-shadow(0 6px 8px rgba(0,0,0,.45))}
.kkp-phone i{position:absolute;left:22px;right:22px;top:150px;height:28px;border:2px dashed rgba(255,255,255,.7);border-radius:50%}
.kkp-phone b{position:absolute;left:0;right:0;bottom:14px;text-align:center;font:800 10px/1 Montserrat,Arial,sans-serif;letter-spacing:1px}
.kkp-ar-copy{flex:1 1 420px;min-width:0;display:flex;flex-direction:column;gap:12px}
.kkp-ar-copy .kkp-eyebrow{color:var(--pink)}
.kkp-ar-copy h2{font-size:34px;font-weight:900;line-height:1.1;text-transform:uppercase}
.kkp-ar-copy>p{color:var(--text);max-width:560px}
.kkp-ar-sel{display:flex;flex-direction:column;gap:10px;padding:14px 16px;border-radius:16px;background:rgba(6,5,6,.38);border:1px solid rgba(255,255,255,.22);max-width:560px}
.kkp-ar-sel p{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:baseline;font-size:13px;color:#D9CFF2}
.kkp-ar-sel strong{font:900 16px/1.2 Montserrat,Arial,sans-serif;letter-spacing:1px;color:#fff;text-transform:uppercase}
.kkp-ar-chips{display:flex;gap:6px;flex-wrap:wrap}
.kkp-ar-chips button{height:36px;padding:0 14px;border-radius:999px;border:1px solid rgba(255,255,255,.4);background:transparent;font:800 12px/1 Montserrat,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase}
.kkp-ar-chips button[aria-pressed="true"]{background:#fff;color:#0B0614;border-color:#fff}
.kkp-ar-go{align-self:flex-start;display:flex;align-items:center;gap:10px;height:52px;padding:0 22px;border-radius:999px;border:0;background:#fff;color:#0B0614!important;font:800 14px/1 Montserrat,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase}
.kkp-qrbox{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;gap:10px}
.kkp-qr{width:150px;height:150px;border-radius:16px;background:#fff;padding:10px}.kkp-qr svg{width:100%;height:100%;display:block}
.kkp-qrbox p{max-width:170px;text-align:center;font-size:13px;color:var(--text)}
.kkp-vid{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:24px;align-items:center;padding:16px}
.kkp-vid + .kkp-vid{margin-top:16px}
.kkp-vid-frame{position:relative;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#000}
.kkp-vid-frame iframe,.kkp-vid-play{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;margin:0;background:#000;cursor:pointer}
.kkp-vid-play img{width:100%;height:100%;object-fit:cover;display:block;opacity:.92;transition:opacity .2s}
.kkp-vid-play:hover img{opacity:1}
.kkp-vid-btn{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);filter:drop-shadow(0 4px 12px rgba(0,0,0,.5));transition:transform .15s}
.kkp-vid-play:hover .kkp-vid-btn{transform:translate(-50%,-50%) scale(1.08)}
.kkp-vid-play:focus-visible{outline:3px solid #FF9CC8;outline-offset:-3px}
.kkp-vid-txt h3{font-size:20px;font-weight:900;margin:4px 0 8px}.kkp-vid-txt p{color:var(--soft);margin:0 0 10px}
.kkp-vid-yt{display:inline-block;margin-top:4px;font-weight:700;color:var(--lav)}
@media (max-width:820px){.kkp-vid{grid-template-columns:minmax(0,1fr)}}
.kkp-dzslots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:2px 0 12px}
.kkp-dzslot{display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:6px 10px;border-radius:12px;border:1px dashed rgba(255,255,255,.28);background:transparent;color:var(--muted,#B9A9D6);font-family:inherit;font-weight:600;font-size:13px;line-height:1.2;text-align:center}
.kkp-dzslot.on{border:1px solid var(--pink,#FF5FA2);background:rgba(255,79,163,.12);color:#fff;cursor:pointer}
.kkp-dzslot.on:hover i{color:var(--pink,#FF5FA2)}.kkp-dzslot i{font-style:normal;font-size:16px;opacity:.8}
.kkp-dzgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:8px;max-height:300px;overflow:auto;padding:2px}
.kkp-dz{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 4px 8px;border-radius:12px;border:1px solid var(--line,rgba(255,255,255,.14));background:rgba(255,255,255,.03);color:var(--text,#fff);font-family:inherit;font-weight:600;font-size:11.5px;line-height:1.2;text-align:center;cursor:pointer}
.kkp-dz:hover{border-color:rgba(255,255,255,.4)}.kkp-dz[aria-pressed=true]{border-color:var(--pink,#FF5FA2);background:rgba(255,79,163,.1)}
.kkp-dz.full{opacity:.45}.kkp-dz img{width:100%;aspect-ratio:1;object-fit:contain;border-radius:8px;background:#120A22}
.kkp-dz b{position:absolute;top:4px;right:4px;min-width:20px;padding:2px 5px;border-radius:999px;background:var(--pink,#FF5FA2);color:#fff;font-size:11px;line-height:16px}.kkp-dz b:empty{display:none}
.kkp-dzflash{animation:kkp-dzf .6s 2}@keyframes kkp-dzf{50%{color:var(--pink,#FF5FA2)}}
.kkp-notice{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border-radius:14px;border:1px solid rgba(255,156,200,.35);background:rgba(255,79,163,.08);font-size:13px;line-height:1.45;color:var(--text);margin:4px 0 10px}.kkp-notice svg{flex:none;margin-top:1px;color:var(--pink)}.kkp-notice p{margin:0}
.kkp-fitlink{margin-left:auto;font-size:12px;font-weight:700;color:var(--lav);text-decoration:underline;text-underline-offset:3px;letter-spacing:0;text-transform:none}
.kkp-fg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:28px;align-items:center}
.kkp-fg h2{margin-bottom:10px}.kkp-fg p{color:var(--soft);margin:0 0 10px}.kkp-fg p strong{color:var(--text)}
.kkp-fg-art{background:radial-gradient(circle at 30% 20%,rgba(255,79,163,.22),transparent 55%),radial-gradient(circle at 80% 85%,rgba(136,88,237,.35),transparent 60%),#150c26;border:1px solid var(--line);border-radius:20px;padding:10px}
.kkp-fg-art svg{display:block;width:100%;height:auto}
.kkp-fg-art .side{transition:opacity .25s}
.kkp-fg-art [data-on="standard"] .well,.kkp-fg-art [data-on="well"] .std{opacity:.38}
.kkp-fg-art [data-on="standard"] .std text.hl,.kkp-fg-art [data-on="well"] .well text.hl{fill:#FF9CC8}.kkp-fg-art [data-on="standard"] .std path.hl,.kkp-fg-art [data-on="well"] .well path.hl{stroke:#FF9CC8}
@media (max-width:820px){.kkp-fg{grid-template-columns:minmax(0,1fr)}}
.kkp-cards{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:16px}
.kkp-cards .kkp-card h2{font-size:20px;font-weight:900;text-transform:uppercase}
.kkp-card.warn{border:1.5px solid rgba(255,198,77,.6);background:linear-gradient(160deg,rgba(255,198,77,.13),rgba(255,198,77,.03) 60%),var(--card)}
.kkp-card.warn h2{display:flex;align-items:center;gap:12px;color:#FFD87A}
.kkp-card.warn h2 .kkp-warn-ico{flex:0 0 auto;width:34px;height:34px}
.kkp-card.warn .kkp-rich strong{color:#FFD87A}
.kkp-feat .kkp-card.warn{grid-column:1/-1;flex-direction:row;align-items:center;gap:16px}
.kkp-feat .kkp-card.warn h3{color:#FFD87A}
.kkp-feat .kkp-card.warn p{color:var(--text)}
.kkp-dets{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:16px}
.kkp details{padding:20px 24px;border-radius:18px;background:var(--card);border:1px solid var(--line)}
.kkp summary{cursor:pointer;font:800 14px/1.3 Montserrat,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase}
.kkp details .kkp-rich{margin-top:12px;font-size:15px}
.kkp-lane,.kkp-spin{display:none}
.kkp-touch .kkp-lane{display:block;position:absolute;right:0;top:64px;bottom:0;width:60px;z-index:3;touch-action:pan-y;border-top-left-radius:16px;background:linear-gradient(90deg,rgba(6,5,6,0),rgba(6,5,6,.32))}
.kkp-lane-track{position:absolute;right:20px;top:14px;bottom:78px;width:4px;border-radius:4px;background:repeating-linear-gradient(to bottom,rgba(255,255,255,.5) 0 5px,transparent 5px 11px)}
.kkp-lane-track:before,.kkp-lane-track:after{content:'';position:absolute;left:50%;width:9px;height:9px;border:solid rgba(255,255,255,.75);border-width:2.5px 2.5px 0 0;transform:translateX(-50%) rotate(-45deg)}
.kkp-lane-track:before{top:-6px}.kkp-lane-track:after{bottom:-6px;transform:translateX(-50%) rotate(135deg)}
.kkp-lane-lbl{position:absolute;right:15px;bottom:14px;writing-mode:vertical-rl;transform:rotate(180deg);font:800 10px/1 Montserrat,Arial,sans-serif;letter-spacing:2px;color:rgba(255,255,255,.8)}
.kkp-finger{display:block;filter:drop-shadow(0 3px 6px rgba(0,0,0,.55))}
.kkp-lane .kkp-finger{position:absolute;right:6px;top:45%;opacity:0}
.kkp-stage.hint .kkp-lane .kkp-finger{animation:kkp-up 1.9s ease-in-out 3}
.kkp-spin{position:absolute;left:50%;top:46%;z-index:3;transform:translate(-50%,-50%);pointer-events:none;flex-direction:column;align-items:center;gap:2px;transition:opacity .4s}
.kkp-touch .kkp-stage.hint .kkp-spin{display:flex}
.kkp-spin .kkp-finger{animation:kkp-side 2.2s ease-in-out 3;margin-top:-4px}
.kkp-spin-arc{filter:drop-shadow(0 2px 4px rgba(0,0,0,.6))}
.kkp-spin-lbl{margin-top:8px;padding:6px 12px;border-radius:999px;background:rgba(6,5,6,.7);font:700 11px/1.2 Montserrat,Arial,sans-serif;letter-spacing:.5px;white-space:nowrap}
.kkp-tap{animation:kkp-tap 1.9s ease-out infinite;transform-origin:15px 7.5px}
@keyframes kkp-up{0%{transform:translateY(70px);opacity:0}12%{transform:translateY(70px);opacity:1}72%{transform:translateY(-70px);opacity:1}88%,100%{transform:translateY(-80px);opacity:0}}
@keyframes kkp-side{0%,100%{transform:translateX(-34px)}50%{transform:translateX(34px)}}
@keyframes kkp-tap{0%{transform:scale(.6);opacity:.9}60%,100%{transform:scale(1.6);opacity:0}}
@media (prefers-reduced-motion:reduce){.kkp-stage.hint .kkp-lane .kkp-finger{animation:none;opacity:1}.kkp-spin .kkp-finger,.kkp-tap{animation:none}}
.kkp-touch .kkp-stage kk-toy-viewer::part(hint){display:none}
.kkp-stars{position:relative;display:inline-flex;vertical-align:middle;line-height:0;flex:0 0 auto}
.kkp-stars svg{display:block;margin-right:1px}
.kkp-stars .bg svg{fill:rgba(201,180,255,.22)}
.kkp-stars .fg{position:absolute;inset:0 auto 0 0;overflow:hidden;white-space:nowrap;display:flex}
.kkp-stars .fg svg{fill:#FFC64D;flex:0 0 auto}
.kkp-stars .bg{display:flex}
.kkp-rate{display:inline-flex;align-items:center;gap:10px;margin-top:6px;font-size:15px;color:var(--text)!important;text-decoration:none;width:max-content}
.kkp-rate b{font-weight:800;color:#fff}.kkp-rate span{border-bottom:1px solid transparent}.kkp-rate:hover span{border-bottom-color:var(--lav)}
.kkp-rev-grid{display:grid;grid-template-columns:330px minmax(0,1fr);gap:28px;align-items:start}
.kkp-rev-sum{position:sticky;top:24px;display:flex;flex-direction:column;gap:18px;padding:28px;border-radius:24px;background:linear-gradient(160deg,#21104A 0%,#0F0A1C 70%);border:1px solid var(--line2)}
.kkp-rev-score{display:flex;align-items:center;gap:16px}
.kkp-rev-score>b{font:900 64px/1 Montserrat,Arial,sans-serif;letter-spacing:-1px}
.kkp-rev-score p{font-size:15px;color:var(--soft);margin-top:6px}
.kkp-rev-ver{display:flex;align-items:center;gap:8px;font-size:14px;color:#BFF5D0}.kkp-rev-ver svg{color:#6BE39A;flex:0 0 auto}
.kkp-bars{display:flex;flex-direction:column;gap:6px}
.kkp-bars button{display:grid;grid-template-columns:38px minmax(0,1fr) 26px;align-items:center;gap:10px;padding:6px 8px;margin:0 -8px;border:0;border-radius:10px;background:transparent;font-size:14px;color:var(--text)}
.kkp-bars button span:first-child{display:flex;align-items:center;gap:4px;font-weight:700}
.kkp-bars button span:first-child svg{color:#FFC64D}
.kkp-bars button span:last-child{text-align:right;color:var(--soft2)}
.kkp-bars i{display:block;height:8px;border-radius:99px;background:rgba(201,180,255,.16);overflow:hidden}
.kkp-bars em{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#8858ED,#FF7AB6)}
.kkp-bars button:not([disabled]):hover,.kkp-bars button[aria-pressed="true"]{background:rgba(201,180,255,.12)}
.kkp-bars button[disabled]{cursor:default;opacity:.5}
.kkp .kkp-rev-write{display:flex;align-items:center;justify-content:center;gap:10px;height:50px;border-radius:14px;border:2px solid var(--lav);background:transparent;color:#fff!important;text-decoration:none;font:800 14px/1 Montserrat,Arial,sans-serif;letter-spacing:1px}
.kkp .kkp-rev-write:hover{background:var(--lav);color:#0B0614!important}
.kkp-rev-main{display:flex;flex-direction:column;gap:18px;min-width:0}
.kkp-rev-ph .kkp-grp{display:flex;align-items:center;gap:6px;margin-bottom:10px}
.kkp-rev-ph>div{display:flex;gap:10px;overflow-x:auto;padding-bottom:4px}
.kkp-rev-ph button,.kkp-rv-ph button{flex:0 0 auto;width:96px;height:96px;padding:0;border-radius:14px;overflow:hidden;border:1px solid var(--line2);background:#120A22;cursor:zoom-in}
.kkp-rev-ph img,.kkp-rv-ph img{width:100%;height:100%;object-fit:cover;display:block}
.kkp-rev-tabs{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.kkp-rev-tabs>button{padding:9px 16px;border-radius:999px;border:1px solid var(--line2);background:transparent;font-size:14px;font-weight:600}
.kkp-rev-tabs>button span{color:var(--soft2);margin-left:4px}
.kkp-rev-tabs>button[aria-pressed="true"]{background:#fff;color:#0B0614;border-color:#fff}.kkp-rev-tabs>button[aria-pressed="true"] span{color:#5A4E73}
.kkp-rev-tabs p{font-size:14px;color:var(--soft2);margin-left:auto}
.kkp-rev-tabs p button{border:0;background:none;color:var(--lav);text-decoration:underline;padding:0 0 0 6px}
.kkp-rev-list{columns:2 300px;column-gap:16px}
.kkp-rv{break-inside:avoid;display:flex;flex-direction:column;gap:10px;margin:0 0 16px;padding:22px;border-radius:20px;background:var(--card);border:1px solid var(--line)}
.kkp-rv-top{display:flex;justify-content:space-between;align-items:center;gap:10px}
.kkp-rv-top time{font-size:13px;color:var(--soft2)}
.kkp-rv h3{font-size:17px;font-weight:800;line-height:1.3}
.kkp-rv-body{font-size:15.5px;color:var(--text);white-space:pre-line}
.kkp-rv-body.clamp:not(.open){display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden}
.kkp-rv-more{align-self:flex-start;padding:0;border:0;background:none;color:var(--lav);font-size:14px;font-weight:700;text-decoration:underline}
.kkp-rv-ph{display:flex;gap:8px;flex-wrap:wrap}.kkp-rv-ph button{width:76px;height:76px;border-radius:12px}
.kkp-rv-reply{padding:12px 14px;border-radius:12px;background:rgba(136,88,237,.14);border-left:3px solid var(--btn);font-size:14.5px;color:var(--text)}
.kkp-rv-reply b{font-size:13px;color:var(--lav)}
.kkp-rv-who{display:flex;align-items:center;gap:10px;padding-top:12px;margin-top:2px;border-top:1px solid var(--line)}
.kkp-av{flex:0 0 auto;width:36px;height:36px;border-radius:999px;display:flex;align-items:center;justify-content:center;font:800 15px/1 Montserrat,Arial,sans-serif;background:linear-gradient(135deg,#8858ED,#FF7AB6)}
.kkp-rv-who b{display:block;font-size:15px;line-height:1.2}
.kkp-rv-who small{display:flex;align-items:center;gap:4px;font-size:12.5px;color:#9FE8B8}.kkp-rv-who small svg{color:#6BE39A}
.kkp .kkp-rev-more{align-self:center;height:50px;padding:0 28px;border-radius:999px;border:1px solid var(--line2);background:var(--card2);font:800 13px/1 Montserrat,Arial,sans-serif;letter-spacing:1px}
.kkp-rev-more:hover{border-color:var(--lav)}
.kkp-rev-empty{align-items:flex-start;gap:16px}.kkp-rev-empty .kkp-rev-write{padding:0 22px}
.kkp-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
/* ---- tablet / phone ---- */
@container kkp (max-width:960px){
  .kkp-in{padding:16px 16px 48px}
  .kkp-hero{grid-template-columns:minmax(0,1fr);grid-template-areas:"stage" "buy" "photos";gap:18px}
  .kkp-stage{height:440px;border-radius:18px;margin:0 -16px;border-left:0;border-right:0;border-radius:0}
  .kkp-buy{position:static;grid-row:auto;padding:0;background:none;border:0;gap:18px}
  .kkp-title{padding-right:88px;min-height:0}
  .kkp h1{font-size:44px}.kkp h1 .kkp-h1sub{font-size:17px}
  .kkp-price{font-size:30px}
  .kkp-chip{min-height:48px;padding:8px 4px}.kkp-chip b{font-size:12px;letter-spacing:.6px}.kkp-chip span{display:none}
  .kkp-chip.wide{text-align:center;padding:8px 6px}
  .kkp-picker{left:-6px;right:-6px;padding:14px}
  .kkp-sw{grid-template-columns:repeat(6,minmax(0,1fr))}
  .kkp-pk-two{grid-template-columns:1fr}
  .kkp-trust{grid-template-columns:repeat(2,minmax(0,1fr));font-size:13px;padding:14px 0;border-bottom:1px solid var(--line)}
  /* phones: swipe the photo row (native scrolling), a third photo peeks in to show there's more */
  .kkp-car-vp{margin:0 -16px;padding:0 16px;border-radius:0;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 16px;-webkit-overflow-scrolling:touch;scrollbar-width:none;overscroll-behavior-x:contain}
  .kkp-car-vp::-webkit-scrollbar{display:none}
  .kkp-car-track{gap:8px;transform:none!important;transition:none}
  .kkp-car-track:after{content:'';flex:0 0 8px}
  .kkp-tile{flex-basis:44%;height:190px;scroll-snap-align:start}
  .kkp-arrow{display:none!important}
  .kkp-dots{display:flex}
  .kkp-rowhead h2{font-size:16px}.kkp-rowhead p{font-size:12px}
  .kkp-sec{margin-top:32px}
  .kkp-sec>h2,.kkp-h2,.kkp-fit-side>h2{font-size:24px;margin-bottom:14px}
  .kkp-feat{grid-template-columns:minmax(0,1fr);gap:10px}
  .kkp-card{padding:18px}
  .kkp-feat .kkp-card{flex-direction:row;align-items:flex-start;gap:14px}
  .kkp-feat .kkp-card>svg,.kkp-feat .kkp-card>img{flex:0 0 auto;width:34px;height:auto}
  .kkp-feat .kkp-card>div{display:flex;flex-direction:column;gap:2px}
  .kkp-card h3{font-size:15px}.kkp-card p,.kkp-rich{font-size:15px}
  .kkp-pill{display:none}
  .kkp-rev-grid{grid-template-columns:minmax(0,1fr);gap:18px}
  .kkp-rev-sum{position:static;padding:20px;gap:14px;border-radius:18px}
  .kkp-rev-score>b{font-size:52px}
  .kkp-bars{gap:2px}.kkp-bars button{padding:4px 8px}
  .kkp-rev-list{columns:1}
  .kkp-rv{padding:18px;margin-bottom:12px}
  .kkp-rev-tabs p{margin-left:0;width:100%}
  .kkp-rev-ph button{width:84px;height:84px}
  .kkp-stage-ar{font-size:12px;padding:10px 14px}
  .kkp-stage-ar,.kkp-arprompt{display:none!important}
  .kkp-fit{grid-template-columns:minmax(0,1fr);gap:16px}
  .kkp-lineup{--lh:175px;padding:12px 8px 8px;order:2}
  .kkp-lu b{font-size:10px;letter-spacing:.5px;height:28px}.kkp-lu-row:before{bottom:28px}
  .kkp table{font-size:14px}.kkp th,.kkp td{padding:9px 8px}
  .kkp-ar{padding:18px;gap:14px;border-radius:18px}
  .kkp-qrbox{display:none}
  .kkp-phone{margin:2px auto 0}
  .kkp-ar-copy h2{font-size:21px}
  .kkp-ar-chips{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
  .kkp-ar-chips button{padding:0 4px}
  .kkp-ar-go{align-self:stretch;justify-content:center;font-size:13px}
  .kkp-cards{grid-template-columns:minmax(0,1fr)!important}
  .kkp-dets{grid-template-columns:minmax(0,1fr)}
}
@container kkp (max-width:400px){
  .kkp th,.kkp td{padding:8px 5px;font-size:13px}.kkp td small{font-size:11.5px}
  .kkp .kkp-up{display:none}
  .kkp-ar-chips{grid-template-columns:repeat(2,minmax(0,1fr))}
  .kkp-ar-go{font-size:12px;height:auto;min-height:52px;padding:12px 16px;line-height:1.25;white-space:normal;text-align:center}
  .kkp-ar-copy h2{font-size:19px}
  .kkp-in{font-size:14.5px;line-height:1.5}
  .kkp h1{font-size:32px}
  .kkp h1 .kkp-h1sub{font-size:16px;margin-top:6px}
  .kkp-eyebrow{font-size:10.5px;letter-spacing:1.5px}
  .kkp-title{padding-right:76px}
  .kkp-head{gap:16px}
  .kkp-price{font-size:28px}.kkp-price small{font-size:13px}.kkp-price s{font-size:16px}
  .kkp-pay{font-size:12.5px}.kkp-ship{font-size:12px}
  .kkp-hook{font-size:15px}
  .kkp-opt legend,.kkp-col-head label{font-size:12px;letter-spacing:1px}
  .kkp-opt legend span+span,.kkp-col-head span,.kkp-hint{font-size:12px}
  .kkp-chip{min-height:46px;padding:8px 6px}
  .kkp-chip b{font-size:11.5px;letter-spacing:.6px}.kkp-chip span{font-size:11px}
  .kkp-card p,.kkp-card li,.kkp-rich{font-size:14px}
  .kkp-card h2,.kkp-card h3{font-size:15px}
  .kkp-trust{font-size:13px}
  .kkp-chips{gap:6px}
  .kkp-trust{grid-template-columns:minmax(0,1fr)}
}
@media (prefers-reduced-motion:reduce){.kkp-car-track{transition:none}}
/* overlays */
.kkp-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(6,5,6,.94);display:flex;align-items:center;justify-content:center;padding:24px}
.kkp-ov button{font:inherit;color:#fff;cursor:pointer}
.kkp-ov-x{position:absolute;top:18px;right:18px;width:48px;height:48px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:transparent;display:flex;align-items:center;justify-content:center}
.kkp-lb{display:flex;align-items:center;gap:18px;max-width:100%}
.kkp-lb figure{margin:0;display:flex;flex-direction:column;align-items:center;gap:12px;min-width:0}
.kkp-lb figure img{max-width:min(1000px,calc(100vw - 180px));max-height:68vh;border-radius:16px;display:block}
.kkp-lb figcaption{font-size:14px;color:#D9CFF2}
.kkp-lb-nav[hidden]{display:none}.kkp-lb-nav{flex:0 0 auto;width:52px;height:52px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:rgba(6,5,6,.5);display:flex;align-items:center;justify-content:center}
.kkp-thumbs{display:flex;gap:8px;max-width:calc(100vw - 48px);overflow-x:auto;padding:4px}
.kkp-thumbs button{flex:0 0 60px;height:60px;padding:0;border-radius:10px;overflow:hidden;border:2px solid transparent;opacity:.55;background:#120A22}
.kkp-thumbs button[aria-current="true"]{border-color:#fff;opacity:1}
.kkp-thumbs img{width:100%;height:100%;object-fit:cover;display:block}
.kkp-qrm{max-width:420px;padding:28px;border-radius:24px;background:#160E2A;border:1px solid rgba(201,180,255,.5);text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px;position:relative}
.kkp-qrm h2{font-size:22px;font-weight:900;text-transform:uppercase}
.kkp-qrm p{color:#E4DDF3;margin:0}
.kkp-qrm .kkp-qr{width:220px;height:220px}
@media (max-width:700px){.kkp-lb{flex-direction:column}.kkp-lb figure img{max-width:calc(100vw - 32px);max-height:60vh}.kkp-lb-nav{display:none}}
`;
let cssDone = false;
function injectCSS() {
  if (cssDone) return; cssDone = true;
  const st = document.createElement('style'); st.id = 'kk-product-css'; st.textContent = CSS; document.head.appendChild(st);
  if (!document.querySelector('link[data-kkp-fonts]')) {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.dataset.kkpFonts = '1';
    l.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Assistant:wght@400;600;700&display=swap';
    document.head.appendChild(l);
  }
}
let viewerLoading;
function loadViewer() {
  if (customElements.get('kk-toy-viewer')) return Promise.resolve();
  if (!viewerLoading) viewerLoading = new Promise((ok, bad) => { const s = document.createElement('script'); s.src = VIEWER_SRC; s.onload = ok; s.onerror = bad; document.head.appendChild(s); });
  return viewerLoading;
}
const extrasCache = {};
function loadExtras(slug) {
  if (!extrasCache[slug]) extrasCache[slug] = fetch(BASE + 'pages/' + slug + '.json').then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
  return extrasCache[slug];
}
function qrSVG(text) {
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  const n = q.getModuleCount(); let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`;
  return `<svg viewBox="-1 -1 ${n + 2} ${n + 2}" role="img" aria-label="QR code to open this page on your phone" shape-rendering="crispEdges"><path d="${d}" fill="#0B0614"/></svg>`;
}

// =====================================================================================
class KKProductPage extends HTMLElement {
  static get observedAttributes() { return ['product', 'cart-status', 'us-pricing', 'listening']; }

  connectedCallback() {
    injectCSS();
    this.style.display = 'block';
    if (!this._ro) {
      this._ro = new ResizeObserver(() => this._fitWidth());
      this._ro.observe(document.documentElement);
      window.addEventListener('resize', () => this._fitWidth());
    }
    if (!this._offC) this._offC = onCountry(() => { if (this._rootEl && this._p) this._update(); if (this._ownsCountry) this._tellCountry(); });
    if (!this._offP) this._offP = onPricing(() => { if (this._rootEl && this._p) this._update(); });
    // The header's "Shipping to" button asks first-time visitors; without it, this page asks.
    if (!document.querySelector('kk-ship-to')) ensureCountry();
    if (this.getAttribute('product')) this._load();
  }
  get _ownsCountry() { return !document.querySelector('kk-ship-to'); }
  _tellCountry() {
    const c = currentCountry();
    if (c) this.dispatchEvent(new CustomEvent('kk-ship-to', { bubbles: true, detail: { country: c } }));
  }
  get _usp() {
    if (this._uspCache === undefined) { try { this._uspCache = JSON.parse(this.getAttribute('us-pricing') || 'null'); } catch (e) { this._uspCache = null; } }
    return this._uspCache;
  }
  get _isUS() { return !!this._usp && isUs(currentCountry()); }

  disconnectedCallback() {
    if (this._offP) { this._offP(); this._offP = null; } if (this._ro) this._ro.disconnect(); this._ro = null; if (this._offC) this._offC(); this._offC = null; }

  attributeChangedCallback(name, oldV, newV) {
    if (oldV === newV || !newV) return;
    if (name === 'product' && this.isConnected) this._load();
    if (name === 'cart-status') this._cartStatus(newV);
    if (name === 'us-pricing') { this._uspCache = undefined; if (this._usp) setPricing({ us: this._usp }); if (this._rootEl && this._p) this._update(); }
    if (name === 'listening' && this._ownsCountry) this._tellCountry();
  }

  // Wix places custom elements in a fixed-width column; break out to the full window width.
  _fitWidth() {
    const root = this._rootEl; if (!root) return;
    const vw = document.documentElement.clientWidth;
    root.style.width = vw + 'px'; root.style.marginLeft = '0px';
    const left = root.getBoundingClientRect().left;
    root.style.marginLeft = (-left) + 'px';
  }

  async _load() {
    let p;
    try { p = JSON.parse(this.getAttribute('product')); } catch (e) { console.warn('[kk-product-page] bad product JSON', e); return; }
    if (!p || !p.id) return;
    const [x, rev] = await Promise.all([
      loadExtras(this.getAttribute('slug') || p.slug),
      withTimeout(loadReviews(p.id).catch((e) => { console.warn('[kk-product-page] reviews unavailable', e); return null; }), 5000),
    ]);
    this._p = p; this._x = x || {}; this._rev = rev;
    this._prepare();
    this._render();
  }

  // ---------- data ----------
  _prepare() {
    const p = this._p, x = this._x;
    this._opts = (p.options || []).map((o) => ({ ...o, choices: (o.choices || []).filter((c) => c.visible !== false) }));
    this._variants = (p.variants || []).filter((v) => v.visible !== false);
    this._sizeOpt = this._opts.find((o) => o.name === x.sizeOption) || null;
    this._baseOpt = this._opts.find((o) => o.name === x.baseOption) || null;
    // starting choice: ?ar=<size>|<base> link, else the listing's default, else the cheapest in-stock variant
    const sel = {};
    const params = new URLSearchParams(location.search);
    const ar = params.get('ar');
    const byName = (o, name) => o && o.choices.find((c) => c.name.toLowerCase() === String(name || '').toLowerCase());
    if (ar) {
      const [sz, bs] = ar.split('|');
      const cs = byName(this._sizeOpt, sz), cb = byName(this._baseOpt, bs);
      if (cs) sel[this._sizeOpt.id] = cs.id; if (cb) sel[this._baseOpt.id] = cb.id;
      this._arLanding = !!cs;
    }
    for (const o of this._opts) {
      if (sel[o.id]) continue;
      const d = byName(o, (x.default || {})[o.name]);
      if (d) sel[o.id] = d.id;
    }
    const start = this._match(sel) || this._variants.find((v) => v.inStock !== false) || this._variants[0];
    if (start) for (const o of this._opts) if (!sel[o.id] && start.choices[o.id]) sel[o.id] = start.choices[o.id];
    for (const o of this._opts) if (!sel[o.id] && o.choices[0]) sel[o.id] = o.choices[0].id;
    this._sel = sel; this._qty = 1; this._g = 0; this._colourText = '';
    // Design packs (e.g. underwear 3-pack): the shopper picks a printed design for each item; written to that text field
    const dz = x.designs;
    this._designMod = dz ? ((p.modifiers || []).find((m) => m.type === 'FREE_TEXT' && (!dz.modifier || (m.title || m.name || '').toLowerCase().includes(dz.modifier.toLowerCase()))) || null) : null;
    this._designs = this._designMod ? Array(dz.count || 3).fill(null) : [];
    this._colourMod = this._designMod || x.colours === false ? null : (p.modifiers || []).find((m) => m.type === 'FREE_TEXT' && (!x.colours || !x.colours.modifier || (m.title || m.name || '').toLowerCase().includes(x.colours.modifier.toLowerCase())));
    this._colourMax = (x.colours && x.colours.max) || 2;
    this._otherMods = (p.modifiers || []).filter((m) => m !== this._colourMod && m !== this._designMod && m.type === 'FREE_TEXT');
    // choice modifiers (e.g. DENSITY on single-variant listings): not part of the variant, sent to the cart by key
    this._choiceMods = (p.modifiers || []).filter((m) => m.type === 'TEXT_CHOICES' && (m.choices || []).length);
    this._modSel = {};
    for (const m of this._choiceMods) {
      const d = m.choices.find((c) => c.name.toLowerCase() === String((x.default || {})[m.name] || '').toLowerCase());
      this._modSel[m.key] = (d || m.choices[0]).key;
    }
    // The colour chart is shown from a button in the colour picker, not in the photo gallery
    const isChart = (m) => CHART_IDS.some((id) => m.url.includes(id)) || /glitter[ _-]*board|colou?r[ _-]*(chart|picker|board)/i.test(m.file || '') || /^select colou?r$/i.test((m.alt || '').trim());
    const all = (p.media || []).filter((m) => m.url);
    this._chart = all.find(isChart) || { url: CHART_DEFAULT };
    this._media = all.filter((m) => !isChart(m));
  }
  _match(sel) {
    return this._variants.find((v) => this._opts.every((o) => !sel[o.id] || v.choices[o.id] === sel[o.id]));
  }
  get _variant() {
    const v = this._match(this._sel);
    if (v && !v.formatted && isFinite(v.price)) v.formatted = '$' + Number(v.price).toFixed(2);
    return v;
  }
  _choice(o) { return o && o.choices.find((c) => c.id === this._sel[o.id]); }
  _chip(o, c) { const m = ((this._x.chips || {})[o.name] || {})[c.name] || {}; return { label: m.label || c.name, sub: m.sub || '' }; }
  _optLabel(o) { return ((this._x.optionLabels || {})[o.name]) || o.name.replace(/^(pick|choose|select)\s+/i, ''); }
  get _has3D() { return !!this._x.model; }
  get _viewerSize() { const v = this._x.viewer || {}, c = this._choice(this._sizeOpt); return (c && (v.sizes || {})[c.name]) || v.size || null; }
  get _viewerBase() { const v = this._x.viewer || {}, c = this._choice(this._baseOpt); return (c && (v.bases || {})[c.name]) || v.base || null; }

  // ---------- render ----------
  _render() {
    const p = this._p, x = this._x;
    const [main, ...rest] = String(p.name || '').split(/\s+[-–—]\s+/);
    const sub = rest.join(' – ');
    // copy kept in the page file (x.description / x.sections) wins over the listing's, so new text can be staged before it goes into Wix
    const desc = x.description != null ? x.description : p.description;
    const own = x.sections || [];
    const ownT = own.map((s) => s.title.toLowerCase());
    // the listing's own sections still show (shipping, refunds) unless the page file replaces them; its old "Product Info" goes once the file has its own
    const keep = (s) => !ownT.includes(s.title.toLowerCase()) && !(own.length && /^product info$/i.test(s.title));
    const sections = own.concat((p.infoSections || []).filter(keep)).filter((s) => !(x.hideSections || []).includes(s.title));
    const cardNames = x.cardSections || [];
    const cards = sections.filter((s) => cardNames.includes(s.title));
    const dets = sections.filter((s) => !cardNames.includes(s.title));
    const sizes = x.sizes || [];
    const COLS = { lengthCm: 'Length', widestCm: 'Widest', upperCm: 'Upper', tipCm: 'Tip', knotCm: 'Knot', usableCm: 'Usable', heightCm: 'Height', openingCm: 'Opening' };
    const cols = (x.sizeColumns || Object.keys(COLS).filter((k) => sizes.some((s) => s[k])).map((k) => ({ key: k })))
      .map((c) => ({ key: c.key, label: c.label || COLS[c.key] || c.key }));
    const lineup = x.lineupImage && sizes.length > 1 && sizes.every((s) => s.lengthCm && s.widestCm);
    const html = `
<div class="kkp-in">
  <nav class="kkp-crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/shop-kinky-kreatures">Shop</a> / <span aria-current="page">${esc(main)}</span></nav>
  <section class="kkp-hero" aria-label="Product">
    <div class="kkp-stage">
      ${this._has3D ? `<p class="kkp-pill" aria-hidden="true">INTERACTIVE 3D</p>
      <kk-toy-viewer model="${esc(x.model)}" assets="${esc(x.assets || MODELS)}" controls="external"${this._viewerSize ? ` size="${esc(this._viewerSize)}"` : ''}${this._viewerBase ? ` base="${esc(this._viewerBase)}"` : ''}></kk-toy-viewer>
      <button class="kkp-stage-ar" data-ar>${icon('cube', 18)}<span data-arlabel></span></button>
      <div class="kkp-lane" aria-hidden="true"><i class="kkp-lane-track"></i>${FINGER}<span class="kkp-lane-lbl">SCROLL</span></div>
      <div class="kkp-spin" aria-hidden="true"><svg class="kkp-spin-arc" width="120" height="32" viewBox="0 0 120 32" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 24Q60 -2 108 24" stroke-dasharray="2 7"/><path d="M12 24l1-9M12 24l9-1M108 24l-1-9M108 24l-9-1"/></svg>${FINGER}<span class="kkp-spin-lbl">Drag to spin · pinch to zoom</span></div>
      ${this._arLanding && isPhone() ? `<button class="kkp-arprompt" data-ar data-arprompt>${icon('cube', 18)}<span>View <span data-arsize></span> in your room</span></button>` : ''}`
      : (this._media[0] ? `<img src="${esc(wixImg(this._media[0].url, 1200, 1100))}" alt="${esc(this._media[0].alt || p.name)}">` : '')}
    </div>
    ${this._media.length ? `<div class="kkp-photos">
      <div class="kkp-rowhead"><h2>PHOTOS</h2><p data-galpos></p></div>
      <div class="kkp-car">
        <div class="kkp-car-vp"><div class="kkp-car-track">${this._media.map((m, i) => `<button class="kkp-tile" data-open="${i}" aria-label="Enlarge photo ${i + 1} of ${this._media.length}${m.alt ? ': ' + esc(m.alt) : ''}"><img src="${esc(wixImg(m.url, 420, 420))}" alt="" loading="lazy" decoding="async"></button>`).join('')}</div></div>
        <button class="kkp-arrow l" data-gal="-1" aria-label="Previous photos">${icon('left')}</button>
        <button class="kkp-arrow r" data-gal="1" aria-label="Next photos">${icon('right')}</button>
      </div>
      <div class="kkp-dots" aria-hidden="true">${this._media.map(() => '<i></i>').join('')}</div>
    </div>` : ''}
    <div class="kkp-buy">
      <div class="kkp-head">
      ${x.character ? `<img class="kkp-char" src="${esc(BASE + x.character)}" alt="" aria-hidden="true" data-char>` : ''}
      <div class="kkp-title${x.character ? '' : ' nochar'}">
        ${x.eyebrow ? `<p class="kkp-eyebrow">${esc(x.eyebrow)}</p>` : ''}
        <h1>${esc(main)}${sub ? `<span class="kkp-sr"> – </span><span class="kkp-h1sub">${esc(sub)}</span>` : ''}</h1>
        ${this._revCount ? `<a class="kkp-rate" href="#kkp-reviews" data-torev>${stars(this._revAvg, 17)}<span><b>${this._revAvg.toFixed(1)}</b> · ${this._revCount} review${this._revCount === 1 ? '' : 's'}</span></a>` : ''}
      </div>
      <div><p class="kkp-price" data-price></p><p class="kkp-pay" data-pay></p><p class="kkp-ship" data-ship></p></div>
      </div>
      ${x.hook ? `<p class="kkp-hook">${esc(x.hook)}</p>` : ''}
      ${this._opts.map((o) => this._optHTML(o)).join('')}
      ${this._choiceMods.map((m) => this._modHTML(m)).join('')}
      ${this._colourMod ? this._colourHTML() : ''}
      ${this._designMod ? this._designHTML() : ''}
      ${this._otherMods.map((m, i) => `<div class="kkp-col"><div class="kkp-col-head"><label for="kkp-mod${i}">${esc(m.title || m.name)}</label></div><div class="kkp-field"><input id="kkp-mod${i}" data-mod="${esc(m.key)}" maxlength="${m.max || 500}" autocomplete="off"></div></div>`).join('')}
      <div class="kkp-cart">
        ${x.notice ? `<div class="kkp-notice" role="note">${icon('info', 18)}<div>${cleanHTML(x.notice)}</div></div>` : ''}
        <p class="kkp-hint" data-summary></p>
        <div class="kkp-cartrow">
          <div class="kkp-qty"><button data-qty="-1" aria-label="Decrease quantity">−</button><output aria-live="polite" data-qtyv>1</output><button data-qty="1" aria-label="Increase quantity">+</button></div>
          <button class="kkp-add" data-add>ADD TO CART</button>
        </div>
        <p class="kkp-msg" role="status" data-msg></p>
      </div>
      <ul class="kkp-trust">${(x.trust || ['aumade', 'silicone', 'ships', 'plain']).map((k) => TRUST[k] || '').join('')}</ul>
    </div>
  </section>

  ${(x.features || []).length ? `<section class="kkp-sec" aria-labelledby="kkp-love"><h2 id="kkp-love">Why you'll love ${esc(x.shortName || main)}</h2>
    <div class="kkp-feat">${x.features.map((f) => `<div class="kkp-card${f.warn ? ' warn' : ''}"${f.warn ? ' role="note"' : ''}>${f.warn ? WARN_ICON : FEATURE_ICON[f.icon] || ''}<div><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div></div>`).join('')}</div></section>` : ''}

  ${desc ? `<section class="kkp-sec" aria-labelledby="kkp-about"><h2 id="kkp-about">About ${esc(x.shortName || main)}</h2><div class="kkp-card kkp-rich">${cleanHTML(desc)}</div></section>` : ''}
  ${(x.videos || []).length ? videoSection(x.videos) : ''}

  ${sizes.length ? `<section class="kkp-sec kkp-fit${lineup ? '' : ' nolu'}" aria-labelledby="kkp-fit">
    ${lineup ? `<div class="kkp-lineup" aria-hidden="true"><div class="kkp-lu-row">
      <div class="kkp-lu ref"><div class="can"></div><b>Can</b></div>
      ${sizes.map((s) => `<div class="kkp-lu" style="--r:${(s.lengthCm / sizes.reduce((a, b) => Math.max(a, b.lengthCm), 0)).toFixed(3)};--w:${((x.lineupAspect || 0.4) * (s.lengthCm / sizes.reduce((a, b) => Math.max(a, b.lengthCm), 0)) * ((s.widestCm / s.lengthCm) / (sizes[sizes.length - 1].widestCm / sizes[sizes.length - 1].lengthCm))).toFixed(3)}"><img src="${esc(BASE + x.lineupImage)}" alt="" loading="lazy"><b>${esc(s.label)}</b></div>`).join('')}
    </div></div>` : ''}
    <div class="kkp-fit-side">
      <h2 id="kkp-fit">Find your size</h2>
      ${x.sizeNote ? `<p style="color:var(--soft)">${esc(x.sizeNote)}</p>` : ''}
      <div class="kkp-tablebox"><table>
        <thead><tr><th scope="col">${esc(x.sizeTableLabel || 'Size')}</th>${cols.map((c) => `<th scope="col"${c.key === 'upperCm' ? ' class="kkp-up"' : ''}>${esc(c.label)}</th>`).join('')}</tr></thead>
        <tbody>${sizes.map((s) => `<tr><th scope="row">${esc(s.label)}</th>${cols.map((c) => `<td${c.key === 'upperCm' ? ' class="kkp-up"' : ''}>${s[c.key] ? `${s[c.key].toFixed(1)} cm<small>${(s[c.key] / 2.54).toFixed(1)}″</small>` : '–'}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div>
    </div>
  </section>` : ''}
  ${x.fitGuide ? fitGuide(x.fitGuide) : ''}

  ${this._has3D ? `<section class="kkp-ar" aria-labelledby="kkp-ar">
    <div class="kkp-phone" aria-hidden="true"><img data-arimg alt="" hidden><i></i><b data-arlen></b></div>
    <div class="kkp-ar-copy">
      <p class="kkp-eyebrow">AUGMENTED REALITY</p>
      <h2 id="kkp-ar">See it at real size, in your room</h2>
      <p>Numbers only tell you so much. Open this page on your phone, tap View in your room, and ${esc(x.shortName || main)} appears through your camera at its true size — on your bed, your floor or next to your hand.</p>
      <div class="kkp-ar-sel"><p>You'll see in AR: <strong data-arwhat></strong><span data-ardims></span></p>
        ${this._sizeOpt ? `<div class="kkp-ar-chips" role="group" aria-label="Size to view in AR">${this._sizeOpt.choices.map((c) => `<button data-o="${esc(this._sizeOpt.id)}" data-c="${esc(c.id)}">${esc(this._chip(this._sizeOpt, c).label)}</button>`).join('')}</div>` : ''}
      </div>
      <button class="kkp-ar-go" data-ar>${icon('cube')}<span data-arlabel></span></button>
    </div>
    <div class="kkp-qrbox"><div class="kkp-qr" data-qr></div><p>On a computer? Scan to open it on your phone.</p></div>
  </section>` : ''}

  ${cards.length ? `<section class="kkp-sec kkp-cards" style="--n:${Math.min(cards.length, 3)}">${cards.map((s) => `<div class="kkp-card${s.warn ? ' warn' : ''}"${s.warn ? ' role="note"' : ''}><h2>${s.warn ? WARN_ICON : ''}${esc(s.title)}</h2><div class="kkp-rich">${cleanHTML(s.html)}</div></div>`).join('')}</section>` : ''}
  ${dets.length ? `<section class="kkp-dets" aria-label="More information">${dets.map((s) => `<details><summary>${esc(s.title)}</summary><div class="kkp-rich">${cleanHTML(s.html)}</div></details>`).join('')}</section>` : ''}
  ${this._rev ? this._reviewsHTML(main) : ''}
</div>`;
    let root = this._rootEl;
    if (!root) { root = document.createElement('div'); root.className = 'kkp'; this.appendChild(root); this._rootEl = root; }
    root.innerHTML = html;
    root.classList.toggle('kkp-touch', isPhone());
    this._fitWidth();
    this._bind();
    // phones: no AR buttons over the 3D model (William, 29 Nov) - a ?ar= link (QR code) scrolls to the AR section instead
    if (this._arLanding && isPhone() && !this._arScrolled) { this._arScrolled = true; setTimeout(() => { const a = root.querySelector('.kkp-ar'); if (a) a.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 900); }
    if (this._designMod) this._designUpdate(); else this._update();
    if ($(this._rootEl, '[data-char]')) {
      const fit = () => this._fitChar();
      $(this._rootEl, '[data-char]').addEventListener('load', fit);
      new ResizeObserver(fit).observe($(this._rootEl, '.kkp-head'));
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
      fit();
    }
    if (this._rev) this._revRender(false);
    if (this._has3D) loadViewer().catch((e) => console.warn('[kk-product-page] viewer failed', e));
  }

  // ---------- reviews ----------
  get _revCount() { const r = this._rev; return r ? ((r.rating && r.rating.count) || r.total || 0) : 0; }
  get _revAvg() { const r = this._rev; if (!r) return 0; if (r.rating && r.rating.average) return Number(r.rating.average); const l = r.list; return l.length ? l.reduce((a, b) => a + b.rating, 0) / l.length : 0; }
  _revPhotos() {
    const out = [];
    (this._rev.list || []).forEach((rv) => (rv.media || []).forEach((m) => {
      if (m.type && m.type !== 'photo') return;
      if (!m.url) return;
      const who = (rv.customer && rv.customer.display_name) || 'a customer';
      out.push({ url: m.url, thumb: m.thumbnail_url || m.url, alt: m.alt_text || `Photo from ${who}'s review`, cap: `From ${who}'s review`, review: rv.id });
    }));
    return out;
  }
  _reviewsHTML(main) {
    const r = this._rev, n = this._revCount, avg = this._revAvg;
    const counts = (r.rating && r.rating.counts) || [1, 2, 3, 4, 5].map((k) => r.list.filter((x) => x.rating === k).length);
    const verified = (r.rating && r.rating.verified_count) || r.list.filter((x) => x.is_verified).length;
    this._revPh = this._revPhotos();
    this._revFilter = 'all'; this._revShown = 0;
    const write = `<button type="button" class="kkp-rev-write" data-revwrite>${icon('pen', 18)}WRITE A REVIEW</button>`;
    if (!n) return `<section class="kkp-sec kkp-rev" id="kkp-reviews" aria-labelledby="kkp-revh"><h2 id="kkp-revh">Reviews</h2>
      <div class="kkp-card kkp-rev-empty"><p>No reviews for ${esc(this._x.shortName || main)} yet. Bought one? Tell everyone what you think.</p>${write}</div></section>`;
    const max = Math.max(1, ...counts);
    return `<section class="kkp-sec kkp-rev" id="kkp-reviews" aria-labelledby="kkp-revh">
    <h2 id="kkp-revh">Reviews</h2>
    <div class="kkp-rev-grid">
      <aside class="kkp-rev-sum" aria-label="Rating summary">
        <div class="kkp-rev-score"><b>${avg.toFixed(1)}</b><div>${stars(avg, 22)}<p>${n} review${n === 1 ? '' : 's'}</p></div></div>
        ${verified ? `<p class="kkp-rev-ver">${icon('verified', 18)}${verified === n ? 'Every review is from a verified buyer' : `${verified} from verified buyers`}</p>` : ''}
        <div class="kkp-bars" role="group" aria-label="Show reviews by star rating">${[5, 4, 3, 2, 1].map((k) => { const c = counts[k - 1] || 0; return `<button data-rf="${k}" aria-pressed="false"${c ? '' : ' disabled'}><span>${k} ${icon('star', 13)}</span><i><em style="width:${(c / max) * 100}%"></em></i><span>${c}</span></button>`; }).join('')}</div>
        ${write}
      </aside>
      <div class="kkp-rev-main">
        ${this._revPh.length ? `<div class="kkp-rev-ph"><p class="kkp-grp">${icon('camera', 15)} Customer photos</p><div>${this._revPh.map((m, i) => `<button data-rph="${i}" aria-label="Enlarge customer photo ${i + 1} of ${this._revPh.length}"><img src="${esc(m.thumb)}" alt="" loading="lazy" decoding="async"></button>`).join('')}</div></div>` : ''}
        <div class="kkp-rev-tabs" role="group" aria-label="Filter reviews">
          <button data-rtab="all" aria-pressed="true">All <span>${n}</span></button>
          ${this._revPh.length ? `<button data-rtab="photos" aria-pressed="false">With photos <span>${new Set(this._revPh.map((m) => m.review)).size}</span></button>` : ''}
          <button data-rtab="text" aria-pressed="false">Written reviews <span>${r.list.filter((x) => (x.body || '').trim() || (x.heading || '').trim()).length}</span></button>
          <p data-revstate aria-live="polite"></p>
        </div>
        <div class="kkp-rev-list" data-revlist></div>
        <button class="kkp-rev-more" data-revmore hidden></button>
      </div>
    </div>
  </section>`;
  }
  _revItems() {
    const f = this._revFilter, list = this._rev.list.slice();
    // reviews with words or photos first, star-only ratings after (keeps the store's quality order otherwise)
    const weight = (x) => ((x.body || x.heading) ? 0 : 1) + ((x.media || []).length ? -0.5 : 0);
    list.sort((a, b) => weight(a) - weight(b));
    if (f === 'photos') return list.filter((x) => (x.media || []).some((m) => m.url));
    if (f === 'text') return list.filter((x) => (x.body || '').trim() || (x.heading || '').trim());
    if (/^[1-5]$/.test(f)) return list.filter((x) => x.rating === Number(f));
    return list;
  }
  _revCard(x) {
    const who = (x.customer && x.customer.display_name) || 'Anonymous';
    const body = (x.body || '').trim(), long = body.length > 280;
    const ph = (x.media || []).filter((m) => m.url).map((m) => this._revPh.findIndex((p) => p.url === m.url)).filter((i) => i >= 0);
    const reply = x.store_reply && x.store_reply.body ? x.store_reply : null;
    return `<article class="kkp-rv">
      <div class="kkp-rv-top">${stars(x.rating, 16)}<time datetime="${esc((x.created_at || '').slice(0, 10))}">${esc(revDate(x.created_at))}</time></div>
      ${x.heading ? `<h3>${esc(x.heading)}</h3>` : ''}
      ${body ? `<p class="kkp-rv-body${long ? ' clamp' : ''}">${esc(body)}</p>${long ? '<button class="kkp-rv-more" data-rvmore aria-expanded="false">Read more</button>' : ''}` : ''}
      ${ph.length ? `<div class="kkp-rv-ph">${ph.map((i) => `<button data-rph="${i}" aria-label="Enlarge photo from ${esc(who)}'s review"><img src="${esc(this._revPh[i].thumb)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
      ${reply ? `<div class="kkp-rv-reply"><p><b>Reply from ${esc(reply.name || 'Kinky Kreatures')}</b></p><p>${esc(reply.body)}</p></div>` : ''}
      <div class="kkp-rv-who"><span class="kkp-av" aria-hidden="true">${esc(who.trim().charAt(0).toUpperCase() || '?')}</span><span><b>${esc(who)}</b>${x.is_verified ? `<small>${icon('verified', 14)}Verified buyer</small>` : ''}</span></div>
    </article>`;
  }
  _revRender(more) {
    const r = this._rootEl, box = $(r, '[data-revlist]'); if (!box) return;
    const items = this._revItems();
    const step = r.getBoundingClientRect().width <= 960 ? 4 : 6;
    this._revShown = more ? this._revShown + step : Math.min(step, items.length);
    const shown = items.slice(0, this._revShown);
    box.innerHTML = shown.map((x) => this._revCard(x)).join('');
    const left = items.length - shown.length, fetchable = this._rev.total - this._rev.list.length;
    const btn = $(r, '[data-revmore]');
    btn.hidden = left <= 0 && !(this._revFilter === 'all' && fetchable > 0);
    btn.textContent = left > 0 ? `SHOW ${Math.min(left, step)} MORE REVIEW${Math.min(left, step) === 1 ? '' : 'S'}` : 'LOAD MORE REVIEWS';
    const f = this._revFilter;
    $$(r, '[data-rtab]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.rtab === f)));
    $$(r, '[data-rf]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.rf === f)));
    const st = $(r, '[data-revstate]');
    if (st) st.innerHTML = /^[1-5]$/.test(f) ? `Showing ${items.length} ${f}-star review${items.length === 1 ? '' : 's'} <button data-rtab="all">Clear</button>` : '';
  }
  async _revMore() {
    const left = this._revItems().length - this._revShown;
    if (left > 0) return this._revRender(true);
    const btn = $(this._rootEl, '[data-revmore]'); btn.disabled = true; btn.textContent = 'LOADING…';
    try {
      const next = await loadReviews(this._p.id, this._rev.list.length);
      const seen = new Set(this._rev.list.map((x) => x.id));
      this._rev.list.push(...next.list.filter((x) => !seen.has(x.id)));
      if (!next.list.length) this._rev.total = this._rev.list.length;
      this._revPh = this._revPhotos();
    } catch (e) { this._rev.total = this._rev.list.length; }
    btn.disabled = false; this._revRender(true);
  }
  _writeReview() {
    // open the reviews app's own form (Fera, loaded site-wide); if it isn't on the page, use its review link
    const f = window.fera;
    if (f && typeof f.showContentSubmitter === 'function') { try { f.showContentSubmitter({ productId: this._p.id }); return; } catch (e) { /* fall through to the link */ } }
    const u = new URL(location.href); u.searchParams.set('fera', 'review'); u.hash = '';
    location.href = u.toString();
  }

  _modHTML(m) {
    const o = { name: m.name };
    if (m.choices.length < 2) return `<p class="kkp-fixed">${esc(this._optLabel(o))}: ${esc(m.choices[0].name)}</p>`;
    const wide = m.choices.some((c) => (this._chip(o, c).label || '').length > 9) || m.choices.length > 4;
    const cols = wide ? 2 : Math.min(m.choices.length, 4);
    return `<fieldset class="kkp-opt"><legend><span>${esc(this._optLabel(o))}</span></legend>
      <div class="kkp-chips" style="--cols:${cols}">${m.choices.map((c) => { const ch = this._chip(o, c); return `<button class="kkp-chip${wide ? ' wide' : ''}" data-m="${esc(m.key)}" data-mk="${esc(c.key)}" aria-pressed="${this._modSel[m.key] === c.key}"><b>${esc(ch.label)}</b>${ch.sub ? `<span>${esc(ch.sub)}</span>` : ''}</button>`; }).join('')}</div></fieldset>`;
  }

  _optHTML(o) {
    if (o.choices.length < 2) return o.choices[0] ? `<p class="kkp-fixed">${esc(this._optLabel(o))}: ${esc(o.choices[0].name)}</p>` : '';
    const wide = o.choices.some((c) => (this._chip(o, c).label || '').length > 9) || o.choices.length > 4;
    const cols = wide ? 2 : Math.min(o.choices.length, 4);
    return `<fieldset class="kkp-opt"><legend><span>${esc(this._optLabel(o))}</span>${o === this._sizeOpt ? '<span data-dims></span>' : ''}${o === this._baseOpt && this._x.fitGuide ? '<a href="#kkp-fitguide" class="kkp-fitlink" data-tofit>Which fit?</a>' : ''}</legend>
      <div class="kkp-chips" style="--cols:${cols}">${o.choices.map((c) => { const ch = this._chip(o, c); return `<button class="kkp-chip${wide ? ' wide' : ''}" data-o="${esc(o.id)}" data-c="${esc(c.id)}" aria-pressed="false"><b>${esc(ch.label)}</b>${ch.sub ? `<span>${esc(ch.sub)}</span>` : ''}</button>`; }).join('')}</div></fieldset>`;
  }

  _colourHTML() {
    const groups = Object.entries(COLOURS);
    const sw = (list, glit) => list.map(([name, label, hex, cls]) => `<button type="button" data-col="${esc(name)}" aria-pressed="false" title="${esc(name)}" aria-label="${esc(name)}"><i class="${cls || (glit ? 'glitter' : '')}" style="background-color:${hex}" data-tick="${lum(hex) > 0.6 ? '#0B0614' : '#FFFFFF'}"></i>${esc(label)}</button>`).join('');
    const grp = (name, list) => `<p class="kkp-grp">${esc(name)}</p><div class="kkp-sw">${sw(list, name === 'Glitter')}</div>`;
    const [solid, glitter, fluo, uv] = groups;
    return `<div class="kkp-col" data-colours>
      <div class="kkp-col-head"><label for="kkp-colours">Colours</label><span data-colcount></span></div>
      <div class="kkp-field"><input id="kkp-colours" data-coltext autocomplete="off" maxlength="${(this._colourMod && this._colourMod.max) || 500}" placeholder="Pick from the chart or type, e.g. Purple + Glitter Gold" aria-describedby="kkp-colhint" aria-haspopup="dialog">${icon('palette')}</div>
      <p class="kkp-hint" id="kkp-colhint">Pick up to ${this._colourMax} colours or glitters from our chart, or type your own.${(this._x.colours || {}).hint ? ' ' + esc(this._x.colours.hint) : ''} Leave it blank and we'll choose a stunning combo for you.</p>
      <div class="kkp-picker" role="dialog" aria-label="Colour picker" hidden>
        <div class="kkp-pk-head"><p>PICK UP TO ${this._colourMax} COLOURS</p><div style="display:flex;gap:8px;align-items:center"><span class="kkp-count" data-colpill></span><button type="button" class="kkp-ghost" data-colclear>Clear</button></div></div>
        ${grp(solid[0], solid[1])}${grp(glitter[0], glitter[1])}
        <div class="kkp-pk-two"><div style="display:flex;flex-direction:column;gap:8px">${grp(fluo[0], fluo[1])}</div><div style="display:flex;flex-direction:column;gap:8px">${grp(uv[0], uv[1])}</div></div>
        <div class="kkp-pk-foot"><button type="button" class="kkp-chartbtn" data-colchart>${icon('palette')}View full colour chart</button><button type="button" class="kkp-primary" data-coldone>DONE</button></div>
        <p class="kkp-pk-note">Colours shift once mixed into silicone, so the chart is a guide only.</p>
      </div>
    </div>`;
  }

  // ---------- behaviour ----------
  _bind() {
    const r = this._rootEl;
    r.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      const yt = e.target.closest('[data-yt]');
      if (yt && r.contains(yt)) {
        const f = document.createElement('iframe');
        f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(yt.dataset.yt)}?autoplay=1&rel=0&playsinline=1`;
        f.title = yt.getAttribute('aria-label') || 'Video'; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
        f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        yt.replaceWith(f); return;
      }
      if (a && a.hasAttribute('data-tofit')) { e.preventDefault(); const sec = $(r, '#kkp-fitguide'); if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      if (a && a.hasAttribute('data-torev')) { e.preventDefault(); const sec = $(r, '#kkp-reviews'); if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      const t = e.target.closest('button'); if (!t || !r.contains(t)) return;
      if (t.dataset.o && t.dataset.c) return this._pick(t.dataset.o, t.dataset.c);
      if (t.dataset.m && t.dataset.mk) { this._modSel[t.dataset.m] = t.dataset.mk; $$(r, '[data-m]').forEach((b) => b.setAttribute('aria-pressed', String(this._modSel[b.dataset.m] === b.dataset.mk))); return this._update(); }
      if (t.dataset.qty) { this._qty = Math.max(1, Math.min(20, this._qty + Number(t.dataset.qty))); $(r, '[data-qtyv]').textContent = this._qty; return; }
      if (t.hasAttribute('data-add')) return this._add();
      if (t.dataset.open) return this._lightbox(Number(t.dataset.open));
      if (t.dataset.rph) return this._lightbox(Number(t.dataset.rph), this._revPh, 'Customer photo');
      if (t.dataset.rtab || t.dataset.rf) { this._revFilter = t.dataset.rtab || (t.getAttribute('aria-pressed') === 'true' ? 'all' : t.dataset.rf); return this._revRender(false); }
      if (t.hasAttribute('data-revmore')) return this._revMore();
      if (t.hasAttribute('data-revwrite')) return this._writeReview();
      if (t.hasAttribute('data-rvmore')) { const b = t.previousElementSibling; const open = b.classList.toggle('open'); t.textContent = open ? 'Show less' : 'Read more'; t.setAttribute('aria-expanded', String(open)); return; }
      if (t.dataset.gal) { this._g += Number(t.dataset.gal); return this._galUpdate(); }
      if (t.hasAttribute('data-ar')) return this._ar();
      if (t.dataset.col) return this._toggleColour(t.dataset.col);
      if (t.dataset.design) return this._pickDesign(t.dataset.design);
      if (t.dataset.dslot) { this._designs[Number(t.dataset.dslot)] = null; return this._designUpdate(); }
      if (t.hasAttribute('data-colclear')) { this._setColourText(''); return; }
      if (t.hasAttribute('data-colchart')) { this._reopenPicker = true; this._lightbox(0, [{ url: this._chart.url, alt: 'Kinky Kreatures colour chart', cap: 'Colour chart' }], 'Colour chart'); return; }
      if (t.hasAttribute('data-coldone')) { this._picker(false); return; }
    });
    const colBox = $(r, '[data-colours]');
    if (colBox) {
      const input = $(colBox, '[data-coltext]');
      input.addEventListener('input', () => { this._colourText = input.value; this._colUpdate(); });
      if (isPhone()) {
        // phones: the first tap opens the colour picker without the keyboard; tapping the box again (picker open) lets you type
        input.readOnly = true; input.setAttribute('inputmode', 'none');
        input.addEventListener('click', () => {
          if (!this._pickerOpen) { this._picker(true); input.blur(); return; }
          if (input.readOnly) { input.readOnly = false; input.removeAttribute('inputmode'); input.blur(); input.focus(); }
        });
      } else {
        input.addEventListener('focus', () => this._picker(true));
        input.addEventListener('click', () => this._picker(true));
      }
      if (!isPhone()) {
        colBox.addEventListener('mouseenter', () => this._picker(true));
        colBox.addEventListener('mouseleave', () => { if (document.activeElement !== input) this._picker(false); });
      }
      document.addEventListener('pointerdown', (e) => { if (this._pickerOpen && !colBox.contains(e.target)) this._picker(false); });
      colBox.addEventListener('keydown', (e) => { if (e.key === 'Escape') { this._picker(false); input.focus(); } });
    }
    const viewer = $(r, 'kk-toy-viewer'); this._viewer = viewer;
    // AR phone mock-up: a picture of the toy now in the viewer, so it always matches the chosen design and size
    if (viewer) {
      const shot = () => {
        const img = $(r, '[data-arimg]'); if (!img || !viewer.snapshot || !viewer._current) return false;
        const url = viewer.snapshot(); if (!url) return false;
        img.src = url; img.hidden = false; return true;
      };
      viewer.addEventListener('kk-size', () => { clearTimeout(this._snapT); this._snapT = setTimeout(shot, 120); });
      // the first model can finish loading before this page is listening: keep trying until there's a picture
      let tries = 0; clearInterval(this._snapI);
      this._snapI = setInterval(() => { if (shot() || ++tries > 40) clearInterval(this._snapI); }, 750);
    }
    this._touchHints();
    this._galUpdate();
    window.addEventListener('resize', () => this._galUpdate());
    const vp = $(r, '.kkp-car-vp');
    if (vp) { let raf = 0; vp.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => this._galDots()); }, { passive: true }); }
  }

  // phones: show the scroll lane and spin hints once the 3D comes into view, until the first touch
  _touchHints() {
    const r = this._rootEl, stage = $(r, '.kkp-stage');
    if (!stage || !$(r, '.kkp-lane') || !r.classList.contains('kkp-touch')) return;
    let done = false, timer = null;
    const stop = () => { done = true; stage.classList.remove('hint'); clearTimeout(timer); if (io) io.disconnect(); };
    const start = () => { if (done) return; stage.classList.add('hint'); timer = setTimeout(stop, 6800); };
    stage.addEventListener('pointerdown', (e) => { if (!e.target.closest('.kkp-lane')) stop(); }, { capture: true });
    const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { io.disconnect(); start(); } }, { threshold: 0.6 }) : null;
    if (io) io.observe(stage); else start();
  }

  _pick(optId, choiceId) {
    const sel = { ...this._sel, [optId]: choiceId };
    if (!this._match(sel)) {
      // that combination doesn't exist: keep the new choice and move the other options to the closest one that does
      const v = this._variants.find((x) => x.choices[optId] === choiceId);
      if (v) for (const o of this._opts) sel[o.id] = v.choices[o.id] || sel[o.id];
    }
    this._sel = sel;
    this._update();
  }

  _update() {
    const r = this._rootEl, v = this._variant;
    // chips
    $$(r, '[data-o][data-c]').forEach((b) => {
      b.setAttribute('aria-pressed', String(this._sel[b.dataset.o] === b.dataset.c));
      const test = { ...this._sel, [b.dataset.o]: b.dataset.c };
      const mv = this._match(test);
      b.classList.toggle('na', !mv || mv.inStock === false);
    });
    // price
    const price = $(r, '[data-price]'), pay = $(r, '[data-pay]');
    if (v) {
      // US visitors: one price with US import duty included (the cart charges the same price)
      // Shown in the shipping country's currency (US: import duty included first); the card is charged in AUD.
      if (this._usp && !getPricing().us) setPricing({ us: this._usp });
      const lp = localPrice(v.price), lw = v.compareAt && v.compareAt > v.price ? localPrice(v.compareAt) : null;
      const now = formatMoney(lp.value, lp.cur), was = lw ? formatMoney(lw.value, lw.cur) : '';
      this._nowLabel = now;
      price.innerHTML = `${esc(now)}${was ? `<s>${esc(was)}</s>` : ''} <small>${esc(lp.cur)}</small>`;
      const audNow = formatMoney(lp.aud, SITE_CURRENCY);
      pay.innerHTML = lp.converted
        ? `Charged in AUD at checkout: <b>A${esc(audNow)}</b> · or 4 interest-free payments of A${esc(formatMoney(lp.aud / 4, SITE_CURRENCY))} with Afterpay or PayPal`
        : `or 4 interest-free payments of ${esc(formatMoney(lp.aud / 4, SITE_CURRENCY))} with Afterpay or PayPal`;
    } else { price.textContent = 'Unavailable'; pay.textContent = ''; }
    const ship = $(r, '[data-ship]');
    if (ship) {
      const c = currentCountry();
      ship.innerHTML = c ? `Prices for <b>${esc(countryName(c))}</b><button type="button" data-shipchange>Change</button>${this._isUS ? '<span class="us">US import duty included · nothing extra to pay on delivery</span>' : ''}` : '';
      const b = $(ship, '[data-shipchange]'); if (b) b.onclick = () => openPicker();
    }
    // size details + summary + add button
    const sc = this._choice(this._sizeOpt), bc = this._choice(this._baseOpt);
    const allSz = this._x.sizes || [];
    const sz = (sc && allSz.find((s) => s.choice === sc.name)) || (!sc && allSz.length === 1 ? allSz[0] : null);
    const dimsTxt = sz && sz.lengthCm ? [`${sz.lengthCm.toFixed(1)} cm long`, sz.widestCm ? `${sz.widestCm.toFixed(1)} cm widest` : ''].filter(Boolean).join(' · ') : '';
    $$(r, '[data-dims],[data-ardims]').forEach((el) => { el.textContent = dimsTxt; });
    const parts = this._opts.filter((o) => o.choices.length > 1).map((o) => this._chip(o, this._choice(o) || {}).label).filter(Boolean);
    for (const m of this._choiceMods) { const c = m.choices.find((k) => k.key === this._modSel[m.key]); if (c && m.choices.length > 1) parts.push(c.name); }
    if (this._designMod) { const ch = this._designs.filter(Boolean); if (ch.length) parts.push(ch.join(', ')); }
    this._fitChar();
    const sum = $(r, '[data-summary]'); if (sum) sum.textContent = [this._x.shortName || '', ...parts].filter(Boolean).join(' · ');
    const add = $(r, '[data-add]');
    if (add && !this._adding) { add.textContent = v ? `ADD TO CART · ${this._nowLabel || money(v.formatted)}` : 'UNAVAILABLE'; add.disabled = !v || v.inStock === false; if (v && v.inStock === false) add.textContent = 'OUT OF STOCK'; }
    // fit diagram: light up the chosen fit
    const fg = $(r, '[data-fitsvg]');
    if (fg && this._baseOpt) { const c = this._choice(this._baseOpt), vb = c && ((this._x.viewer || {}).bases || {})[c.name]; fg.setAttribute('data-on', vb || ''); }
    // AR labels + viewer
    if (this._has3D) {
      const sl = sc ? this._chip(this._sizeOpt, sc).label : '', bl = bc ? this._chip(this._baseOpt, bc).label : '';
      $$(r, '[data-arlabel]').forEach((el) => { el.textContent = `VIEW ${sl ? sl.toUpperCase() + ' ' : ''}IN YOUR ROOM`; });
      $$(r, '[data-arsize]').forEach((el) => { el.textContent = [sl, bl].filter(Boolean).join(' · '); });
      $$(r, '[data-arwhat]').forEach((el) => { el.textContent = [sl, bl].filter(Boolean).join(' · '); });
      const len = $(r, '[data-arlen]'); if (len) len.textContent = sz ? `${Math.round(sz.lengthCm)} cm · TRUE SIZE` : 'TRUE SIZE';
      const img = $(r, '[data-arimg]');
      if (img && sz) { const max = (this._x.sizes || []).reduce((a, b) => Math.max(a, b.lengthCm), 0); img.style.height = Math.round(130 * sz.lengthCm / max) + 'px'; }
      const qr = $(r, '[data-qr]'); if (qr) qr.innerHTML = qrSVG(this._arURL());
      if (this._viewer && this._viewerSize) {
        const vs = this._viewerSize, vb = this._viewerBase;
        if (this._viewer.select) this._viewer.select(vs, vb); else { this._viewer.setAttribute('size', vs); if (vb) this._viewer.setAttribute('base', vb); }
      }
    }
    this._colUpdate();
  }

  _arURL() {
    const u = new URL(location.href);
    const sc = this._choice(this._sizeOpt), bc = this._choice(this._baseOpt);
    u.searchParams.set('ar', [sc && sc.name, bc && bc.name].filter(Boolean).join('|'));
    u.hash = '';
    return u.toString();
  }

  _ar() {
    const v = this._viewer;
    if (isPhone() && v) {
      const pr = $(this._rootEl, '[data-arprompt]'); if (pr) pr.remove();
      if (v.openAR) { v.scrollIntoView({ block: 'center', behavior: 'smooth' }); v.openAR(); }
      return;
    }
    // computer: show a QR code that opens this exact size and base on a phone
    const sc = this._choice(this._sizeOpt), bc = this._choice(this._baseOpt);
    const what = [sc && this._chip(this._sizeOpt, sc).label, bc && this._chip(this._baseOpt, bc).label].filter(Boolean).join(' · ');
    this._overlay(`<div class="kkp-qrm"><h2 id="kkp-qrt">View it in your room</h2><div class="kkp-qr">${qrSVG(this._arURL())}</div>
      <p>Scan this with your phone's camera to see <strong>${esc(what || this._p.name)}</strong> at real size through your camera.</p></div>`, 'kkp-qrt');
  }

  // photos
  _galUpdate() {
    const r = this._rootEl, track = $(r, '.kkp-car-track'); if (!track) return;
    const n = this._media.length;
    if (r.getBoundingClientRect().width <= 960) {
      // phones: the row scrolls natively by swiping
      const pos = $(r, '[data-galpos]'); if (pos) pos.textContent = `${n} photos · swipe for more, tap to enlarge`;
      $$(r, '.kkp-tile').forEach((t) => { t.tabIndex = 0; });
      this._galDots();
      return;
    }
    const vpEl = $(r, '.kkp-car-vp'); if (vpEl && vpEl.scrollLeft) vpEl.scrollLeft = 0;
    const vis = 4, max = Math.max(0, n - vis);
    this._g = Math.max(0, Math.min(max, this._g));
    const gap = vis === 2 ? 8 : 12;
    track.style.transform = `translateX(calc(${-this._g} * ((100% - ${gap * (vis - 1)}px) / ${vis} + ${gap}px)))`;
    $(r, '[data-gal="-1"]').disabled = this._g === 0; $(r, '[data-gal="1"]').disabled = this._g >= max;
    $$(r, '[data-gal]').forEach((b) => { b.hidden = n <= vis; });
    const pos = $(r, '[data-galpos]'); if (pos) pos.textContent = `${n} photos · click any photo to enlarge`;
    $$(r, '.kkp-tile').forEach((t, i) => { t.tabIndex = i >= this._g && i < this._g + vis ? 0 : -1; });
  }

  _galDots() {
    const r = this._rootEl, vp = $(r, '.kkp-car-vp'), tiles = $$(r, '.kkp-tile'); if (!vp || !tiles.length) return;
    const w = tiles[0].getBoundingClientRect().width + 8;
    const first = Math.round(vp.scrollLeft / w), vis = Math.max(1, Math.floor((vp.clientWidth - 16) / w + 0.3));
    $$(r, '.kkp-dots i').forEach((d, i) => d.classList.toggle('on', i >= first && i < first + vis));
  }

  _lightbox(i, list, kind) {
    const m = list || this._media, n = m.length, what = kind || 'Photo';
    const show = (k) => {
      i = (k + n) % n;
      const ov = this._ov; if (!ov) return;
      $(ov, 'figure img').src = wixImg(m[i].url, 1600, 1600, 'fit');
      $(ov, 'figure img').alt = m[i].alt || this._p.name;
      $(ov, 'figcaption').textContent = [m[i].cap, `${i + 1} of ${n}`].filter(Boolean).join(' · ');
      $$(ov, '[data-th]').forEach((b) => b.setAttribute('aria-current', String(Number(b.dataset.th) === i)));
    };
    this._overlay(`<div class="kkp-lb"><button class="kkp-lb-nav" data-lb="-1" aria-label="Previous photo"${n > 1 ? '' : ' hidden'}>${icon('left', 26)}</button>
      <figure><img alt=""><figcaption></figcaption>
      ${n > 1 ? `<div class="kkp-thumbs">${m.map((x, k) => `<button data-th="${k}" aria-label="${what} ${k + 1}"><img src="${esc(wixImg(x.thumb || x.url, 120, 120))}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}</figure>
      <button class="kkp-lb-nav" data-lb="1" aria-label="Next photo"${n > 1 ? '' : ' hidden'}>${icon('right', 26)}</button></div>`, null, (ov) => {
      ov.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.lb) show(i + Number(b.dataset.lb));
        if (b.dataset.th) show(Number(b.dataset.th));
      });
      ov.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
      let sx = null;
      ov.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
      ov.addEventListener('touchend', (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); sx = null; });
      show(i);
    });
  }

  _overlay(inner, labelId, setup) {
    this._closeOverlay();
    const back = document.activeElement;
    const ov = document.createElement('div'); ov.className = 'kkp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    if (labelId) ov.setAttribute('aria-labelledby', labelId); else ov.setAttribute('aria-label', 'Photo viewer');
    ov.innerHTML = `<button class="kkp-ov-x" data-x aria-label="Close">${icon('close', 24)}</button>${inner}`;
    document.body.appendChild(ov); this._ov = ov; this._ovBack = back;
    const prevOverflow = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden'; this._ovOverflow = prevOverflow;
    ov.addEventListener('click', (e) => { if (e.target === ov || e.target.closest('[data-x]')) this._closeOverlay(); });
    ov.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this._closeOverlay();
      if (e.key === 'Tab') { const f = $$(ov, 'button'); const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    });
    if (setup) setup(ov);
    $(ov, '[data-x]').focus();
  }
  _closeOverlay() {
    if (!this._ov) return;
    this._ov.remove(); this._ov = null; document.documentElement.style.overflow = this._ovOverflow || '';
    if (this._ovBack && this._ovBack.focus) this._ovBack.focus();
    if (this._reopenPicker) { this._reopenPicker = false; this._picker(true); }
  }

  // colours
  // the Kreature character takes the biggest square that fits top-right of the name and price without touching any text
  _fitChar() {
    const head = $(this._rootEl, '.kkp-head'), img = head && $(head, '[data-char]'); if (!img) return;
    const hb = head.getBoundingClientRect(); if (!hb.width) return;
    const rects = [];
    $$(head, '.kkp-eyebrow,h1,.kkp-rate,.kkp-price,.kkp-pay,.kkp-ship,.kkp-hook').forEach((el) => {
      const rg = document.createRange(); rg.selectNodeContents(el);
      for (const r of rg.getClientRects()) if (r.width > 1 && r.height > 1) rects.push({ t: r.top - hb.top, b: r.bottom - hb.top, r: r.right - hb.left });
    });
    const small = hb.width < 420, o = small ? 6 : 14;                    // may reach into the panel's corner padding
    const W = hb.width + o, gap = small ? 10 : 18, ar = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1;
    const maxH = small ? 180 : 270, maxW = W * 0.55;
    // try the top corner, and just under the eyebrow line; keep whichever gives the bigger character
    const eb = $(head, '.kkp-eyebrow'), tops = [-o];
    if (eb) tops.push(eb.getBoundingClientRect().bottom - hb.top + 4);
    let best = { a: 0, w: 56, h: 56, t: -o };
    for (const T of tops) {
      for (let h = maxH; h > 56; h -= 4) {
        const w = Math.min(h * ar, maxW), hh = w / ar;
        if (rects.every((r) => r.b <= T || r.t >= T + hh || r.r + gap <= W - w)) { if (w * hh > best.a) best = { a: w * hh, w, h: hh, t: T }; break; }
      }
    }
    img.style.top = best.t + 'px'; img.style.right = -o + 'px';
    img.style.width = Math.round(best.w) + 'px'; img.style.height = Math.round(best.h) + 'px';
  }
  _designHTML() {
    const d = this._x.designs, n = this._designs.length;
    const tiles = (d.list || []).map((it) => {
      const m = this._media[it.photo];
      return `<button type="button" class="kkp-dz" data-design="${esc(it.name)}" aria-pressed="false">${m ? `<img src="${esc(wixImg(m.url, 240, 240, 'fit'))}" alt="" loading="lazy">` : ''}<span>${esc(it.name)}</span><b data-dzn></b></button>`;
    }).join('');
    return `<div class="kkp-col kkp-dzbox" data-designs>
      <div class="kkp-col-head"><label>${esc(d.title || `Your ${n} designs`)}</label><span data-dzcount></span></div>
      <div class="kkp-dzslots">${this._designs.map((_, i) => `<button type="button" class="kkp-dzslot" data-dslot="${i}" disabled></button>`).join('')}</div>
      <div class="kkp-dzgrid" role="group" aria-label="Designs">${tiles}</div>
      <p class="kkp-hint">${esc(d.hint || `Tap a design to add it to your pack. Pick the same one more than once if you like. Tap a pair above to remove it. Any you leave empty, we'll choose for you.`)}</p>
    </div>`;
  }
  _pickDesign(name) {
    const i = this._designs.indexOf(null); if (i < 0) { const h = $(this._rootEl, '[data-dzcount]'); if (h) { h.classList.remove('kkp-dzflash'); void h.offsetWidth; h.classList.add('kkp-dzflash'); } return; }
    this._designs[i] = name; this._designUpdate();
    // show that design in the main photo
    const it = (this._x.designs.list || []).find((d) => d.name === name), m = it && this._media[it.photo];
    const img = $(this._rootEl, '.kkp-stage>img'); if (img && m) { img.src = wixImg(m.url, 1200, 1100); img.alt = name; }
  }
  _designText() {
    const ch = this._designs.filter(Boolean), left = this._designs.length - ch.length;
    if (!ch.length) return 'No preference – Kinky Kreatures to choose';
    return ch.join(', ') + (left ? ` + ${left} chosen by Kinky Kreatures` : '');
  }
  _designUpdate() {
    const box = $(this._rootEl, '[data-designs]'); if (!box) return;
    const n = this._designs.length, ch = this._designs.filter(Boolean);
    $(box, '[data-dzcount]').textContent = `${ch.length} of ${n} chosen`;
    $$(box, '[data-dslot]').forEach((b, i) => { const v = this._designs[i]; b.disabled = !v; b.classList.toggle('on', !!v); b.innerHTML = v ? `<span>${esc(v)}</span><i aria-hidden="true">×</i>` : `<span>Pair ${i + 1}</span>`; b.setAttribute('aria-label', v ? `Pair ${i + 1}: ${v}. Remove` : `Pair ${i + 1}: not chosen yet`); });
    $$(box, '[data-design]').forEach((b) => { const k = this._designs.filter((v) => v === b.dataset.design).length; b.setAttribute('aria-pressed', String(k > 0)); $(b, '[data-dzn]').textContent = k > 1 ? `×${k}` : (k ? '✓' : ''); b.classList.toggle('full', ch.length >= n && !k); });
    this._update && this._update();
  }
  _parts() { return (this._colourText || '').split('+').map((s) => s.trim()).filter(Boolean); }
  _setColourText(t) { this._colourText = t; const i = $(this._rootEl, '[data-coltext]'); if (i) i.value = t; this._colUpdate(); }
  _toggleColour(name) {
    const parts = this._parts(); const k = parts.findIndex((p) => p.toLowerCase() === name.toLowerCase());
    if (k >= 0) parts.splice(k, 1); else if (parts.length < this._colourMax) parts.push(name); else return;
    this._setColourText(parts.join(' + '));
  }
  _colUpdate() {
    const box = $(this._rootEl, '[data-colours]'); if (!box) return;
    const parts = this._parts().map((p) => p.toLowerCase()); const full = parts.length >= this._colourMax;
    $$(box, '[data-col]').forEach((b) => {
      const on = parts.includes(b.dataset.col.toLowerCase());
      b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-disabled', String(full && !on));
      const i = $(b, 'i'); i.innerHTML = on ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${i.dataset.tick}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON.check}</svg>` : '';
    });
    const n = Math.min(parts.length, this._colourMax);
    const pill = $(box, '[data-colpill]'); pill.textContent = `${n} / ${this._colourMax}`; pill.classList.toggle('full', full);
    $(box, '[data-colcount]').textContent = `${n} of ${this._colourMax} chosen`;
  }
  _picker(open) {
    const pk = $(this._rootEl, '.kkp-picker'); if (!pk) return;
    this._pickerOpen = open; pk.hidden = !open;
    const inp = $(this._rootEl, '[data-coltext]'); inp.setAttribute('aria-expanded', String(open));
    if (!open && isPhone()) { inp.readOnly = true; inp.setAttribute('inputmode', 'none'); }
  }

  // cart
  _add() {
    const v = this._variant; if (!v || this._adding) return;
    const custom = {};
    if (this._colourMod) {
      const t = (this._colourText || '').trim();
      custom[this._colourMod.key] = t || (this._colourMod.mandatory ? 'No preference – Kinky Kreatures to choose' : '');
      if (!custom[this._colourMod.key]) delete custom[this._colourMod.key];
    }
    if (this._designMod) custom[this._designMod.key] = this._designText().slice(0, this._designMod.max || 500);
    $$(this._rootEl, '[data-mod]').forEach((i) => { if (i.value.trim()) custom[i.dataset.mod] = i.value.trim(); });
    const missing = this._otherMods.find((m) => m.mandatory && !custom[m.key]);
    const msg = $(this._rootEl, '[data-msg]');
    if (missing) { msg.className = 'kkp-msg'; msg.textContent = `Please fill in “${missing.title || missing.name}”.`; return; }
    this._adding = true; this._reqId = String(Date.now());
    const add = $(this._rootEl, '[data-add]'); add.disabled = true; add.textContent = 'ADDING…'; msg.textContent = '';
    this._addTimer = setTimeout(() => this._cartStatus(JSON.stringify({ id: this._reqId, ok: false, message: 'That took too long. Please try again.' })), 20000);
    this.dispatchEvent(new CustomEvent('kk-add-to-cart', { bubbles: true, detail: { id: this._reqId, productId: this._p.id, variantId: v.id, quantity: this._qty, customTextFields: custom, modifierChoices: { ...this._modSel }, country: currentCountry() || 'AU' } }));
  }
  _cartStatus(json) {
    let s; try { s = JSON.parse(json); } catch (e) { return; }
    if (!this._adding || (s.id && s.id !== this._reqId)) return;
    clearTimeout(this._addTimer); this._adding = false;
    const msg = $(this._rootEl, '[data-msg]');
    msg.className = 'kkp-msg' + (s.ok ? ' ok' : '');
    msg.textContent = s.ok ? 'Added to your cart.' : (s.message || 'Sorry, that didn’t work. Please try again.');
    this._update();
  }
}

if (!customElements.get('kk-product-page')) customElements.define('kk-product-page', KKProductPage);
