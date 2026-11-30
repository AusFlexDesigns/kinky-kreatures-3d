// Member account pages (/account/...) and the referral pages, restyled to the new site design.
// These pages are drawn by Wix apps (Members Area, Stores, Referrals). Wix-app content that lives in iframes
// (My Orders, My Addresses, My Wallet, My Subscriptions) can't be styled from here – only its frame is.
// The element ids below are the Wix components on this site (Members Area header and menu, referral widgets).
import { addStyle } from './info-pages.js';

const LINE = 'rgba(159,125,232,.42)';
const H = 'Montserrat,"Helvetica Neue",Arial,sans-serif';
const B = 'Assistant,"Helvetica Neue",Helvetica,Arial,sans-serif';

const ACCOUNT_CSS = `
/* profile header */
[data-hook="ProfileCard-wrapper"] [data-hook="ProfileCard-horizontalWidget"]{border-radius:26px!important;overflow:hidden!important;border:1.5px solid ${LINE}!important;background:#0F0A1C!important}
[data-hook="ProfileCard-wrapper"] [data-hook="ProfileCard-coverWrapper"]{background:radial-gradient(60% 120% at 85% 0%,rgba(136,88,237,.55),transparent 70%),radial-gradient(45% 100% at 0% 100%,rgba(255,122,182,.22),transparent 70%),linear-gradient(180deg,#1a0f33,#0F0A1C)!important}
[data-hook="ProfileCard-wrapper"] [data-hook="ProfileCard-coverHighQuality"]{opacity:0!important}
[data-hook="ProfileCard-wrapper"] [data-hook="ProfileCard-changeCoverCTA"]{display:none!important}
[data-hook="ProfileCard-wrapper"] [data-hook="ProfileCard-memberName"] :is(h1,h2,span,p,div){font-family:${H}!important;font-weight:900!important;text-transform:uppercase;letter-spacing:-.01em!important;color:#fff!important}
[data-hook="ProfileCard-wrapper"] [data-hook="ProfileCard-profilePhoto"]{box-shadow:0 0 0 3px #C9B4FF,0 10px 30px rgba(136,88,237,.45);border-radius:50%}
[data-hook="ProfileCard-wrapper"] [data-hook="ProfileCard-moreActionsCTA"] svg{color:#C9B4FF!important;fill:currentColor}
/* phones: Wix draws a stacked profile card and a page dropdown */
[data-hook="ProfileCard-wrapper"] [data-hook="ProfileCard-mobileWidget"]{border-radius:22px!important;overflow:hidden!important;border:1.5px solid ${LINE}!important;background:#0F0A1C!important;padding-bottom:14px}
[data-hook="ProfileCard-wrapper"] button[aria-label="Add cover photo"]{display:none!important}
#comp-kv9j2e7q .wixui-dropdown__input{background:#0F0A1C!important;border:1.5px solid rgba(159,125,232,.55)!important;border-radius:999px!important;color:#fff!important;font:800 13px/1 ${H}!important;letter-spacing:.08em!important;text-transform:uppercase!important;padding-left:18px!important}
#comp-kv9j2e7q .wixui-dropdown svg{color:#C9B4FF!important;fill:currentColor}
/* account menu: Wix's menu is replaced by pill links (built in JS below, same links) */
#comp-kv9j2e7q>nav:not(.kk-acct-nav){visibility:hidden!important}
.kk-acct-nav{position:absolute;inset:0;display:flex;align-items:center;gap:6px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:0 2px;z-index:2}
.kk-acct-nav::-webkit-scrollbar{display:none}
.kk-acct-nav a{flex:none;display:inline-flex;align-items:center;height:36px;padding:0 15px;border-radius:999px;border:1.5px solid rgba(159,125,232,.45);font:800 11.5px/1 ${H};letter-spacing:.08em;text-transform:uppercase;color:#E4DDF3;text-decoration:none;white-space:nowrap;transition:background .15s,border-color .15s}
.kk-acct-nav a:hover{border-color:#C9B4FF;background:rgba(136,88,237,.14)}
.kk-acct-nav a[aria-current="page"]{background:#8858ED;border-color:#8858ED;color:#fff}
.kk-acct-nav a:focus-visible{outline:3px solid #fff;outline-offset:2px}
/* page content drawn by the Members Area apps (My Account, My Rewards, Settings, Notifications) */
html.kk-acct #SITE_PAGES [data-hook="tpa-components-provider"] *:not(h1):not(h2):not(h3):not(svg):not(path){font-family:${B}!important}
html.kk-acct #SITE_PAGES [data-hook="tpa-components-provider"] :is(h1,h2){font-family:${H}!important;font-weight:900!important;text-transform:uppercase;letter-spacing:-.01em!important;color:#fff!important}
html.kk-acct #SITE_PAGES [data-hook="tpa-components-provider"] h3{font-family:${H}!important;font-weight:800!important;font-size:14px!important;letter-spacing:.12em!important;text-transform:uppercase;color:#C9B4FF!important}
html.kk-acct #SITE_PAGES [data-hook="tpa-components-provider"] div:has(>input:not([type=file]):not([type=checkbox]):not([type=radio])){background:#0B0716!important;border:1.5px solid rgba(159,125,232,.45)!important;border-radius:12px!important}
html.kk-acct #SITE_PAGES [data-hook="tpa-components-provider"] div:has(>input:focus){border-color:#C9B4FF!important;box-shadow:0 0 0 3px rgba(201,180,255,.25)}
html.kk-acct #SITE_PAGES [data-hook="tpa-components-provider"] button:is([data-hook*="Button"],[data-hook*="button"]):not([data-hook="closeButton"]){border-radius:999px!important;padding-inline:22px!important;min-height:44px}
html.kk-acct #SITE_PAGES [data-hook="tpa-components-provider"] button:is([data-hook*="Button"],[data-hook*="button"]):not([data-hook="closeButton"]) *{font-family:${H}!important;font-weight:800!important;font-size:13px!important;letter-spacing:.06em!important;text-transform:uppercase}
html.kk-acct #SITE_PAGES [data-hook="empty-state"]{padding:34px 20px!important;border-radius:22px;border:1px dashed rgba(159,125,232,.45);background:rgba(136,88,237,.06)}
`;

// Refer Friends (comp-m7zqpqi6) and the Referral Landing Page (comp-m7zqpq96): Wix Referrals widgets.
const REF_CSS = `
#comp-m7zqpqi6 [id$="comp-lfl58ndk"]>.inner-box{background:radial-gradient(60% 90% at 85% 0%,rgba(136,88,237,.34),transparent 70%),radial-gradient(40% 70% at 0% 100%,rgba(255,122,182,.14),transparent 70%),#060506!important}
:is(#comp-m7zqpqi6 [id$="comp-lfuwqotk"],#comp-m7zqpq96 [id$="comp-lepht53u"])>.inner-box{background:linear-gradient(180deg,#160E2A,#0F0A1C)!important;border:1.5px solid ${LINE}!important;border-radius:28px!important;box-shadow:0 30px 80px rgba(136,88,237,.25)!important}
#comp-m7zqpq96 [id$="comp-lepht53u"]{border-radius:28px;overflow:hidden}
#comp-m7zqpq96 [id$="comp-lepit8hs"] img{opacity:0!important}
#comp-m7zqpq96 [id$="comp-lepit8hs"]{background:radial-gradient(70% 70% at 50% 45%,rgba(136,88,237,.55),transparent 70%),radial-gradient(50% 60% at 90% 100%,rgba(255,122,182,.25),transparent 70%),#130C24!important}
#comp-m7zqpq96 [id$="comp-lepit8hs"]::after{content:"";position:absolute;inset:8% 10%;background:url(https://static.wixstatic.com/media/50feb9_6d5d2afb943d4b8298ba8e9cfc0963ce~mv2.png/v1/fit/w_700,h_600,q_90/dragon.png) center/contain no-repeat}
:is(#comp-m7zqpqi6 [id$="comp-lftnt7qz"],#comp-m7zqpq96 [id$="comp-lftk51q6"]) :is(h1,h2,h3,p,span){font-family:${H}!important;font-weight:900!important;text-transform:uppercase;letter-spacing:-.01em!important;line-height:1.05!important;color:#fff!important}
:is(#comp-m7zqpqi6,#comp-m7zqpq96) .wixui-rich-text__text:not(h1):not(h2):not(h1 *):not(h2 *){font-family:${B}!important}
#comp-m7zqpqi6 [id$="comp-lftnvt5w"] :is(p,span){color:#C9B4FF!important;font-weight:700!important}
:is(#comp-m7zqpqi6,#comp-m7zqpq96) .wixui-text-input input{background:#0B0716!important;border:1.5px solid rgba(159,125,232,.45)!important;border-radius:12px!important;color:#fff!important}
:is(#comp-m7zqpqi6,#comp-m7zqpq96) button{border-radius:999px!important;font-family:${H}!important}
:is(#comp-m7zqpqi6,#comp-m7zqpq96) button :is(span,p){font-family:${H}!important;font-weight:800!important;letter-spacing:.06em!important;text-transform:uppercase!important}
`;

addStyle('kk-account-style', ACCOUNT_CSS);
addStyle('kk-referral-style', REF_CSS);

// The account menu as pill links. Wix moves between account pages without reloading, so keep it in sync.
function accountNav() {
  const on = /^\/account\//.test(location.pathname);
  document.documentElement.classList.toggle('kk-acct', on);
  const menu = document.getElementById('comp-kv9j2e7q');
  if (!menu) return;
  const seen = new Set();
  const items = [...menu.querySelectorAll('a[href*="/account/"]')].map((a) => [a.textContent.trim(), a.href])
    .filter(([t, h]) => t && !seen.has(h) && seen.add(h));
  if (!items.length) return;
  let nav = menu.querySelector('.kk-acct-nav');
  if (!nav) { nav = document.createElement('nav'); nav.className = 'kk-acct-nav'; nav.setAttribute('aria-label', 'My account'); menu.style.position = 'relative'; menu.appendChild(nav); }
  const here = location.pathname.replace(/\/$/, '');
  const html = items.map(([t, h]) => { const p = new URL(h).pathname.replace(/\/$/, ''); return `<a href="${h}"${p === here ? ' aria-current="page"' : ''}>${t.replace(/^My /, '')}</a>`; }).join('');
  if (nav.innerHTML !== html) {
    nav.innerHTML = html;
    const cur = nav.querySelector('[aria-current]');
    if (cur && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = cur.offsetLeft - nav.clientWidth / 2 + cur.offsetWidth / 2;
  }
}
if (window.self === window.top) {
  let t; const run = () => { clearTimeout(t); t = setTimeout(accountNav, 80); };
  const start = () => { accountNav(); new MutationObserver(run).observe(document.body, { childList: true, subtree: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.addEventListener('popstate', run);
}
