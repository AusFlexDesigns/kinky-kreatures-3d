// "Still deciding?" — a one-off 10% offer, shown only to shoppers who look like they're weighing it up.
// Never on arrival, never to someone who adds to cart and checks out straight away, never to a cart that already
// has a code, at most once a fortnight, and never for a month after an order.
//
// When it shows (any one of these):
//   1. Cart sitting: something has been in the cart for 4+ minutes and they're still browsing, and they go quiet
//      (no scroll/tap for 20 s), move to leave the page (desktop), or come back to the tab after 20 s away (phones),
//      or they've been on the cart page for 45 s without checking out.
//   2. Came back to a cart: a new visit, with a cart they filled 30+ minutes before — 20 s after they arrive.
//   3. Comparing toys, nothing in the cart yet: on a product page they've looked at on an earlier visit, or after
//      3+ minutes on product pages this visit (2+ toys) — when they go quiet or move to leave.
//
// The page code (Velo, masterPage.js) talks to it through the "Shipping to" button (<kk-ship-to>):
//   offer-cart="{items,aud,name,coupon,ours}"   cart state         → window event kk:offer-cart
//   offer-result="{ok,code,expires,applied,…}" answer to a claim  → window event kk:offer-result
//   it sends "kk-offer" events {action:'claim'|'apply'|'refresh', code} from that element.
// Testing: add ?kkoffer=show to any page to see it now (nothing is saved), ?kkoffer=reset to forget everything.
import { currentCountry, currencyOf, getPricing, formatMoney, SITE_CURRENCY } from './ship-to.js';

const KEY = 'kk.offer';
const SKEY = 'kk.offer.session';
const MIN = 60 * 1000, HOUR = 60 * MIN, DAY = 24 * HOUR;
const RULES = {
  cartAge: 4 * MIN,         // 1. cart has been sitting this long…
  idle: 20 * 1000,          //    …and they've gone quiet this long
  away: 20 * 1000,          //    …or come back to the tab after this long away (phones)
  cartPage: 45 * 1000,      //    …or been on the cart page this long
  returnGap: 30 * MIN,      // 2. a cart filled at least this long before this visit
  returnDelay: 20 * 1000,   //    shown this long into the visit
  browseMs: 3 * MIN,        // 3. this long on product pages this visit…
  browseToys: 2,            //    …across this many toys
  browseIdle: 25 * 1000,    //    and quiet this long
  pageMin: 30 * 1000,       //    and at least this long on the current product page
  siteMin: 40 * 1000,       // never sooner than this into a visit
  again: 14 * DAY,          // at most once a fortnight
  afterOrder: 30 * DAY,     // not for a month after an order
};

const now = () => Date.now();
const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } };
const write = (s) => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* private mode */ } };
const sread = () => { try { return JSON.parse(sessionStorage.getItem(SKEY) || 'null'); } catch (e) { return null; } };
const swrite = (s) => { try { sessionStorage.setItem(SKEY, JSON.stringify(s)); } catch (e) { /* ok */ } };
const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const CSS = `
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
.kko-trust span:before{content:"✓ ";color:#FF9CC8;font-weight:800}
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
`;

function addStyle() {
  if (document.getElementById('kko-style')) return;
  const s = document.createElement('style'); s.id = 'kko-style'; s.textContent = CSS; document.head.appendChild(s);
}

// Money: the cart is in AUD; show the saving in the visitor's own currency too.
function money(aud) {
  const cur = currencyOf(currentCountry());
  const rate = (getPricing().rates || {})[cur];
  const a = formatMoney(aud, SITE_CURRENCY);
  if (cur !== SITE_CURRENCY && rate > 0) return `${formatMoney(aud * rate, cur)} ${cur} <span style="opacity:.75;font-weight:600">(A${a})</span>`;
  return 'A' + a;
}
const hoursLeft = (exp) => Math.max(1, Math.round((exp - now()) / HOUR));
const pageType = () => {
  const p = location.pathname;
  if (/^\/product-page\//.test(p)) return 'product';
  if (/^\/cart-page/.test(p)) return 'cart';
  if (/^\/thank-you-page/.test(p)) return 'thanks';
  if (/checkout/.test(p)) return 'checkout';
  return 'other';
};
const titleCase = (t) => t.toLowerCase().replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toUpperCase());
const toyName = () => {
  const t = String(document.title || '').split('|')[0].trim();
  const main = t.split(/\s+[-–—]\s+/)[0].trim();
  return main && main.length < 40 ? titleCase(main) : '';
};
const niceName = (n) => {
  const main = String(n || '').split(/\s+[-–—]\s+/)[0].trim();
  if (!main || main.length > 40) return '';
  return main === main.toUpperCase() ? titleCase(main) : main;
};

class Offer {
  constructor() {
    this.s = read();
    this.cart = null;           // from the page code
    this.lastInput = now();
    this.exit = false;          // moved to leave / came back to the tab
    this.hiddenAt = 0;
    this.pageStart = now();
    this.open = false;
    this.test = /[?&]kkoffer=show\b/.test(location.search);
    if (/[?&]kkoffer=reset\b/.test(location.search)) { this.s = {}; write(this.s); try { sessionStorage.removeItem(SKEY); } catch (e) { /* ok */ } }

    // visit (session) bookkeeping
    let ss = sread();
    if (!ss) { ss = { id: Math.random().toString(36).slice(2), start: now(), pages: 0, toys: {}, productMs: 0, shown: false }; this.s.sessions = (this.s.sessions || 0) + 1; }
    ss.pages++; this.ss = ss; swrite(ss);
    if (!this.s.first) this.s.first = now();

    const type = pageType();
    if (type === 'thanks') { this.s.bought = now(); this.s.claimed = null; this.s.cartSince = null; }
    if (type === 'product') {
      const slug = location.pathname.split('/').pop();
      const v = (this.s.views = this.s.views || {})[slug] || { n: 0, visits: 0, sid: '' };
      v.n++; if (v.sid !== ss.id) { v.visits++; v.sid = ss.id; }
      this.s.views[slug] = v; ss.toys[slug] = 1; this.slug = slug;
      // keep the list small
      const keys = Object.keys(this.s.views); if (keys.length > 60) delete this.s.views[keys[0]];
    }
    write(this.s); swrite(ss);

    window.addEventListener('kk:offer-cart', (e) => this.onCart(e.detail));
    window.addEventListener('kk:offer-result', (e) => this.onResult(e.detail));
    const input = () => { this.lastInput = now(); };
    ['scroll', 'pointermove', 'pointerdown', 'keydown', 'touchstart', 'wheel'].forEach((t) => window.addEventListener(t, input, { passive: true }));
    document.addEventListener('mouseout', (e) => { if (!e.relatedTarget && e.clientY <= 4) { this.exit = true; this.check('exit'); } });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { this.hiddenAt = now(); this.flushTime(); }
      else if (this.hiddenAt && now() - this.hiddenAt >= RULES.away) { this.exit = true; this.lastInput = now(); setTimeout(() => this.check('back'), 1500); }
    });
    window.addEventListener('pagehide', () => this.flushTime());
    if (window.__kkOfferCart) setTimeout(() => this.onCart(window.__kkOfferCart), 0);
    this.timer = setInterval(() => { this.flushTime(); this.check('tick'); }, 5000);
    if (this.test) setTimeout(() => this.show(this.cart && this.cart.items ? 'cart' : 'browse'), 1500);
    this.pill();
  }

  flushTime() {
    if (pageType() !== 'product' || document.hidden) { this.pageStart = now(); return; }
    const ss = sread() || this.ss; ss.productMs = (ss.productMs || 0) + (now() - this.pageStart); this.pageStart = now();
    this.ss = ss; swrite(ss);
  }

  ask(action, extra) {
    const el = document.querySelector('kk-ship-to');
    if (el) el.dispatchEvent(new CustomEvent('kk-offer', { bubbles: true, detail: { action, ...(extra || {}) } }));
    return !!el;
  }

  onCart(c) {
    if (!c) return;
    this.cart = c;
    const s = this.s;
    if (c.items > 0) { if (!s.cartSince) s.cartSince = now(); } else s.cartSince = null;
    if (c.ours) s.claimed = { ...(s.claimed || {}), code: c.coupon, applied: true, exp: (s.claimed && s.claimed.exp) || now() + 48 * HOUR };
    write(s);
    // they unlocked a code before adding anything: put it on now
    const cl = s.claimed;
    if (cl && cl.code && !cl.applied && cl.exp > now() && c.items > 0 && !c.coupon && !this.applying) { this.applying = true; this.ask('apply', { code: cl.code }); }
    this.pill();
    this.check('cart');
  }

  onResult(r) {
    if (!r) return;
    this.applying = false;
    if (r.cart) this.cart = r.cart;
    if (r.ok && r.code) this.s.claimed = { code: r.code, exp: r.expires || (this.s.claimed && this.s.claimed.exp) || now() + 48 * HOUR, applied: !!r.applied };
    else if (r.action === 'apply' && r.reason === 'invalid' && this.s.claimed) this.s.claimed = null; // used or expired
    write(this.s);
    if (this.open) this.renderDone(r);
    this.pill();
  }

  allowed() {
    if (this.test) return false; // test mode shows it once on its own
    if (window.self !== window.top || navigator.webdriver) return false;
    const s = this.s, ss = sread() || this.ss, t = now(), type = pageType();
    if (this.open || ss.shown) return false;
    if (type === 'thanks' || type === 'checkout') return false;
    if (s.bought && t - s.bought < RULES.afterOrder) return false;
    if (s.shown && t - s.shown < RULES.again) return false;
    if (s.claimed && s.claimed.exp > t) return false;
    if (!this.cart || this.cart.coupon) return false;           // wait for the cart; never on top of another code
    if (t - ss.start < RULES.siteMin) return false;
    if (window.__kkShipToOpen) return false;                    // country picker is open
    const w = document.getElementById('popups-wrapper');        // age check (18+) still up
    if (w && [...w.children].some((c) => /18 years/.test(c.textContent || '') && c.offsetParent !== null && getComputedStyle(c).display !== 'none')) return false;
    return true;
  }

  check() {
    if (!this.allowed()) return;
    const s = this.s, ss = sread() || this.ss, c = this.cart, t = now(), type = pageType();
    const quiet = t - this.lastInput;
    // 1. cart sitting
    if (c.items > 0 && s.cartSince && t - s.cartSince >= RULES.cartAge) {
      if (quiet >= RULES.idle || this.exit || (type === 'cart' && t - this.pageStart >= RULES.cartPage && ss.pages > 0)) return this.show('cart');
    }
    // 2. came back to a cart
    if (c.items > 0 && s.cartSince && ss.start - s.cartSince >= RULES.returnGap && t - ss.start >= RULES.returnDelay) return this.show('cart');
    // 3. comparing toys, nothing in the cart yet
    if (!c.items && type === 'product' && this.slug && t - this.pageStart >= RULES.pageMin) {
      const v = (s.views || {})[this.slug] || {};
      const keen = v.visits >= 2 || ((ss.productMs || 0) >= RULES.browseMs && Object.keys(ss.toys || {}).length >= RULES.browseToys);
      if (keen && (quiet >= RULES.browseIdle || this.exit)) return this.show('browse');
    }
    this.exit = false;
  }

  show(kind) {
    if (this.open) return;
    this.open = true; this.kind = kind;
    if (!this.test) {
      this.s.shown = now(); write(this.s);
      const ss = sread() || this.ss; ss.shown = true; swrite(ss);
    }
    addStyle();
    const back = document.createElement('div'); back.className = 'kko-back';
    back.innerHTML = '<div class="kko" role="dialog" aria-modal="true" aria-labelledby="kko-h"></div>';
    document.body.appendChild(back); this.back = back; this.box = back.firstChild;
    back.addEventListener('click', (e) => { if (e.target === back) this.close(); });
    this.onKey = (e) => { if (e.key === 'Escape') this.close(); };
    document.addEventListener('keydown', this.onKey);
    this.renderAsk();
    requestAnimationFrame(() => back.classList.add('on'));
  }

  renderAsk() {
    const c = this.cart || {}, cartKind = this.kind === 'cart' && c.items > 0;
    const name = cartKind ? niceName(c.name) : toyName();
    const trust = '<div class="kko-trust"><span>Body-safe platinum silicone</span><span>Plain, unmarked packaging</span><span>Poured to order in Brisbane</span></div>';
    const x = '<button class="kko-x" type="button" aria-label="Close">×</button>';
    if (cartKind) {
      const save = c.aud > 0 ? `<span class="save">You save ${money(c.aud * 0.1)}</span>` : '';
      this.box.innerHTML = `${x}<p class="kko-eye">STILL DECIDING?</p>
        <h2 id="kko-h">Take <em>10% off</em>${name && c.items === 1 ? ` ${esc(name)}` : ' your Kreatures'}</h2>
        <p>Every Kreature is poured to order, just for you. If you're ready to make it yours, here's 10% off your whole cart – good for the next 48 hours.</p>
        ${save}
        <button class="kko-cta" type="button" data-go>Apply my 10% off</button>
        <button class="kko-no" type="button">No thanks</button>
        <p class="kko-fine">One-time offer, just for you. Can't be combined with other codes.</p>${trust}`;
    } else {
      this.box.innerHTML = `${x}<p class="kko-eye">CAN'T DECIDE?</p>
        <h2 id="kko-h">Here's <em>10% off</em>${name ? ` ${esc(name)}` : ' your Kreature'}</h2>
        <p>Still weighing it up? Unlock 10% off and we'll take it off automatically when you add it to your cart. Good for the next 48 hours, on any Kreature.</p>
        <button class="kko-cta" type="button" data-go>Unlock my 10% off</button>
        <button class="kko-no" type="button">No thanks</button>
        <p class="kko-fine">One-time offer, just for you. Can't be combined with other codes.</p>${trust}`;
    }
    this.box.querySelector('.kko-x').addEventListener('click', () => this.close());
    this.box.querySelector('.kko-no').addEventListener('click', () => this.close());
    const go = this.box.querySelector('[data-go]');
    go.addEventListener('click', () => {
      if (this.test) { this.renderDone({ ok: true, code: 'KREATURE-TEST01', expires: now() + 48 * HOUR, applied: cartKind, cart: c, preview: true }); return; }
      go.disabled = true; go.textContent = 'One moment…';
      if (!this.ask('claim')) { go.disabled = false; go.textContent = 'Try again'; }
      clearTimeout(this.slow); this.slow = setTimeout(() => { if (this.open && go.disabled) { go.disabled = false; go.textContent = 'Try again'; } }, 12000);
    });
    setTimeout(() => go.focus(), 50);
  }

  renderDone(r) {
    if (!this.box) return;
    const x = '<button class="kko-x" type="button" aria-label="Close">×</button>';
    if (!r.ok) {
      const msg = r.reason === 'has-coupon' || r.reason === 'already'
        ? 'Your cart already has a code on it, so this offer can\'t be added – only one code per order.'
        : 'Sorry, something went wrong on our side. Please try again in a moment.';
      this.box.innerHTML = `${x}<p class="kko-eye">HMM</p><h2 id="kko-h">That didn't work</h2><p>${msg}</p><button class="kko-cta" type="button" data-close>OK</button>`;
    } else if (r.applied) {
      const c = r.cart || this.cart || {};
      this.box.innerHTML = `${x}<p class="kko-eye">DONE</p>
        <h2 id="kko-h"><em>10% off</em> is on your cart</h2>
        <div class="kko-code"><span>${esc(r.code)}</span></div>
        <p>${c.aud > 0 ? `That's ${money(c.aud * 0.1)} off – your cart is now ${money(c.aud * 0.9)}. ` : ''}The code is yours for the next ${hoursLeft(r.expires)} hours.</p>
        <a class="kko-cta" href="/cart-page">View cart &amp; check out</a>
        <button class="kko-no" type="button" data-close>Keep browsing</button>`;
    } else {
      this.box.innerHTML = `${x}<p class="kko-eye">UNLOCKED</p>
        <h2 id="kko-h">Your <em>10% off</em> is saved</h2>
        <div class="kko-code"><span>${esc(r.code)}</span><button type="button" data-copy>Copy</button></div>
        <p>Add any Kreature to your cart in the next ${hoursLeft(r.expires)} hours and we'll take the 10% off automatically. You can also enter the code at checkout.</p>
        <button class="kko-cta" type="button" data-close>Got it</button>`;
      const cp = this.box.querySelector('[data-copy]');
      if (cp) cp.addEventListener('click', () => { try { navigator.clipboard.writeText(r.code); cp.textContent = 'Copied'; } catch (e) { /* ok */ } });
    }
    this.box.querySelector('.kko-x').addEventListener('click', () => this.close());
    this.box.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => this.close()));
    if (r.preview) this.box.insertAdjacentHTML('beforeend', '<p class="kko-fine">Preview only – no code was made.</p>');
  }

  close() {
    if (!this.back) return;
    const b = this.back; b.classList.remove('on'); setTimeout(() => b.remove(), 250);
    document.removeEventListener('keydown', this.onKey);
    this.back = this.box = null; this.open = false;
    this.pill();
  }

  // Small reminder while an unlocked code is waiting (only once there's something in the cart, or on a toy page).
  pill() {
    const cl = this.s.claimed, t = now(), type = pageType();
    let el = document.querySelector('.kko-pill');
    const want = cl && cl.code && cl.exp > t && !this.open && type !== 'thanks' && type !== 'cart' && window.self === window.top
      && ((this.cart && this.cart.items > 0) || type === 'product');
    if (!want) { if (el) el.remove(); return; }
    addStyle();
    if (!el) { el = document.createElement('a'); el.className = 'kko-pill'; el.href = '/cart-page'; document.body.appendChild(el); }
    el.innerHTML = `<b>10% off</b> ${cl.applied ? 'on your cart' : 'saved'} <i>· ${hoursLeft(cl.exp)}h left</i>`;
    el.setAttribute('aria-label', `Your 10% off code ${cl.code} is ${cl.applied ? 'on your cart' : 'saved'}, ${hoursLeft(cl.exp)} hours left. View cart.`);
  }
}

export function startOffer() {
  if (window.__kkOffer || typeof window === 'undefined') return;
  if (window.self !== window.top) return; // Wix editor sandbox
  window.__kkOffer = new Offer();
}
