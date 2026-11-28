// Safety net: an order going to a US address whose items still carry Australian prices
// (the visitor didn't pick USA on the site) gets the missing US import duty added at checkout.
// US-priced carts never see this line.
import { SITE_CURRENCY, isUs, usPrice, basePrices, isStoresLine, lineVariant } from 'backend/kkUsPricingCore';

export const calculateAdditionalFees = async (options) => {
    const none = { additionalFees: [], currency: SITE_CURRENCY };
    const country = options && options.shippingAddress && options.shippingAddress.country;
    if (!isUs(country)) return none;
    const cache = {};
    let missing = 0;
    const ids = [];
    for (const li of options.lineItems || []) {
        if (!isStoresLine(li)) continue;
        try {
            const b = await basePrices(li.catalogReference.catalogItemId, lineVariant(li), cache);
            if (!b) continue;
            const gap = usPrice(b.price) - Number(li.price);
            if (gap > 0.005) { missing += gap * (li.quantity || 1); ids.push(li._id); }
        } catch (e) {
            console.error('[kkUsDuty] price lookup failed', e);
        }
    }
    if (missing < 0.01) return none;
    return {
        additionalFees: [{
            code: 'us-import-duty',
            name: 'US import duty',
            price: missing.toFixed(2),
            taxDetails: { taxable: false },
            lineItemIds: ids
        }],
        currency: SITE_CURRENCY
    };
};
