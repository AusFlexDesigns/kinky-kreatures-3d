// Side Cart (lightbox code, page hiwth). The note over the side cart header (#kkSideCartNote, compact) tells visitors outside Australia that the cart is in AUD
// and shows the subtotal in their own currency. It hides itself for Australian visitors.
import wixEcomFrontend from 'wix-ecom-frontend';
import { getCartSubtotal } from 'backend/kkUsPricing.web';

$w.onReady(function () {
    const el = $w('#kkSideCartNote');
    if (!el || typeof el.on !== 'function') return;
    el.on('kk-cart-note', (event) => {
        const show = !!(event && event.detail && event.detail.show);
        if (show) el.expand(); else el.collapse();
    });
    const refresh = async () => {
        try { const r = await getCartSubtotal(); el.setAttribute('aud-total', String((r && r.aud) || 0)); }
        catch (err) { console.error('[kk] cart subtotal', err); }
    };
    refresh();
    wixEcomFrontend.onCartChange(() => refresh());
});
