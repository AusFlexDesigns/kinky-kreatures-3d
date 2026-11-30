// The code in this file will load on every page of your site
import wixEcomFrontend from 'wix-ecom-frontend';
import { currencies } from 'wix-pay-frontend';
import { syncCartCountry, getUsPricing, offerCart, claimOffer, applyOffer } from 'backend/kkUsPricing.web';

$w.onReady(function () {
    // "Shipping to" button in the header (custom element #kkShipTo).
    // 1. Tell the button the exchange rate for the visitor's currency (Wix's own rates) and the US pricing settings,
    //    so every price on the site shows in that currency (checkout stays in AUD).
    // 2. Re-price the cart when the country changes: US prices include US import duty.
    // 3. "Still deciding?" 10% offer (kk-offer.js in the element's script): tell it about the cart, and make / apply
    //    the one-off code when the visitor asks for it (backend/kkUsPricing.web.js).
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

    const sendCart = async () => {
        try { const c = await offerCart(); el.setAttribute('offer-cart', JSON.stringify({ ...c, t: Date.now() })); }
        catch (err) { console.error('[kk] offer cart', err); }
    };
    el.on('kk-offer', async (event) => {
        const d = (event && event.detail) || {};
        if (d.action === 'refresh') return sendCart();
        let r;
        try {
            r = d.action === 'apply' ? await applyOffer(d.code) : await claimOffer();
        } catch (err) {
            console.error('[kk] offer', err);
            r = { ok: false, reason: 'error' };
        }
        el.setAttribute('offer-result', JSON.stringify({ ...r, action: d.action, t: Date.now() }));
        if (r && r.cart) el.setAttribute('offer-cart', JSON.stringify({ ...r.cart, t: Date.now() }));
        if (r && r.ok && r.applied) { try { await wixEcomFrontend.refreshCart(); } catch (err) { /* ok */ } }
    });
    wixEcomFrontend.onCartChange(() => sendCart());
    sendCart();

    el.setAttribute('listening', '1');
});
