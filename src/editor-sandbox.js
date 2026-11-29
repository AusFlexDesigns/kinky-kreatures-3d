// The Wix editor runs each custom element in its own small iframe and sizes the element to that iframe's content.
// If the iframe's page is stretched to the iframe height, the measured height can only grow, so let it shrink to the content.
export function fitEditorSandbox() {
  if (window.self === window.top || window.__kkSandboxFit) return;
  window.__kkSandboxFit = true;
  const st = document.createElement('style');
  st.textContent = 'html,body{height:auto!important;min-height:0!important;margin:0}';
  (document.head || document.documentElement).appendChild(st);
}
