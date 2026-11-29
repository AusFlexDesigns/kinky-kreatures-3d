// The code in this file will load on every page of your site
import wixEcomFrontend from 'wix-ecom-frontend';
import { currencies } from 'wix-pay-frontend';
import { syncCartCountry, getUsPricing } from 'backend/kkUsPricing.web';

$w.onReady(function () {
    // "Shipping to" button in the header (custom element #kkShipTo).
    // 1. Tell the button the exchange rate for the visitor's currency (Wix's own rates) and the US pricing settings,
    //    so every price on the site shows in that currency (checkout stays in AUD).
    // 2. Re-price the cart when the country changes: US prices include US import duty.
    const el = $w('#kkShipTo');
    if (!el || typeof el.on !== 'function') return;
    let queue = Promise.resolve();
    let us = null;
    const rateFor = async (cur) => {
        if (!cur || cur === 'AUD') return null;
        try { const r = await currencies.currencyConverter.getConversionRate('AUD', cur); return r && r.rate ? r.rate : null; }
        catch (err) { console.error('[kk] exchange rate failed', err); return null; }
    };
    el.on('kk-ship-to', (event) => {
        const { country, currency } = event.detail || {};
        rateFor(currency).then(async (rate) => {
            if (!us) { try { us = await getUsPricing(); } catch (err) { us = null; } }
            const pricing = { us };
            if (rate) pricing.rates = { [currency]: rate };
            el.setAttribute('pricing', JSON.stringify(pricing));
        });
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
