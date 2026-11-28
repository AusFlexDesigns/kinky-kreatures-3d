// The code in this file will load on every page of your site
import wixEcomFrontend from 'wix-ecom-frontend';
import { syncCartCountry } from 'backend/kkUsPricing.web';

$w.onReady(function () {
    // "Shipping to" button in the header (custom element #kkShipTo).
    // When the visitor's country is known or changes, re-price their cart:
    // US prices include US import duty, everyone else pays the normal price.
    const el = $w('#kkShipTo');
    if (!el || typeof el.on !== 'function') return;
    let queue = Promise.resolve();
    el.on('kk-ship-to', (event) => {
        const country = (event.detail || {}).country;
        queue = queue.then(async () => {
            try {
                const r = await syncCartCountry(country);
                if (r && r.changed) await wixEcomFrontend.refreshCart();
            } catch (err) {
                console.error('[kk] cart re-price failed', err);
            }
        });
    });
    el.setAttribute('listening', '1');
});
