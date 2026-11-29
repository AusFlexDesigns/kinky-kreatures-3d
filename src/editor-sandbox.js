// The Wix editor runs each custom element in its own small iframe and sizes the element to that iframe's content.
// If the iframe's page is stretched to the iframe height, the measured height can only grow, so let it shrink to the content.
export function fitEditorSandbox() {
  if (window.self === window.top || window.__kkSandboxFit) return;
  window.__kkSandboxFit = true;
  const st = document.createElement('style');
  // Wix's preview page wraps the element in a full-height flex box (#wix-internal-id); never let it stretch the element,
  // or switching the editor between desktop and mobile can blow the measured height up to the page's height.
  st.textContent = 'html,body{height:auto!important;min-height:0!important;margin:0}'
    + '#wix-internal-id{min-height:0!important;align-items:flex-start!important}'
    + '#wix-internal-id>*{flex:none!important;height:auto!important;min-height:0!important;align-self:flex-start!important}';
  (document.head || document.documentElement).appendChild(st);
  // The editor keeps the biggest height the preview page ever reported (switching desktop/mobile can report the whole
  // page's height). Nudge the element now and whenever the preview frame changes size, so Wix re-measures the real height.
  const nudge = () => {
    const el = document.getElementById('wix-internal-id'); const c = el && el.firstElementChild; if (!c) return;
    c.style.paddingBottom = '1px'; const n = document.createComment('kk'); c.appendChild(n);
    setTimeout(() => { c.style.removeProperty('padding-bottom'); n.remove(); }, 160);
  };
  let t; window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(nudge, 400); });
  [1500, 4000, 9000].forEach((ms) => setTimeout(nudge, ms));
}
