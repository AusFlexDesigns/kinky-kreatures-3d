// Safety net: a cart priced for the USA (duty included) can't be checked out to an address outside the USA.
// The visitor changes "Shipping to" on the site and the prices go back to normal.
import { isUs, usPrice, basePrices, isStoresLine, lineVariant } from 'backend/kkUsPricingCore';

export const getValidationViolations = async (options) => {
    const info = (options && options.validationInfo) || {};
    const ship = info.shippingAddress && info.shippingAddress.address;
    const country = ship && ship.country;
    if (!country || isUs(country)) return { violations: [] };
    const cache = {};
    let usPriced = false;
    for (const li of info.lineItems || []) {
        if (!isStoresLine(li)) continue;
        try {
            const b = await basePrices(li.catalogReference.catalogItemId, lineVariant(li), cache);
            const has = Number(li.price && li.price.amount);
            if (b && has > b.price + 0.005 && Math.abs(has - usPrice(b.price)) < 0.01) { usPriced = true; break; }
        } catch (e) {
            console.error('[kkUsPriceCheck] price lookup failed', e);
        }
    }
    if (!usPriced) return { violations: [] };
    const source = options.sourceInfo && options.sourceInfo.source;
    return {
        violations: [{
            severity: source === 'CART' ? 'WARNING' : 'ERROR',
            target: { other: { name: 'OTHER_DEFAULT' } },
            description: 'Your cart is priced for delivery to the USA, with US import duty included. To ship somewhere else, go back to our shop, change "Shipping to" at the top of the page to your country, and your prices will update.'
        }]
    };
};
