// US pricing — shared backend logic (Velo backend file: backend/kkUsPricingCore.js).
// US customers see one price with US import duty built in. The duty is charged as part of each
// cart line's price (Wix keeps the real product on the line, so stock still updates).
//
// ===== Settings: change these when the tariff or your fees change =====
export const US_PRICING = {
    dutyRate: 0.125,   // US tariff on Australian goods (12.5% from 24 July 2026)
    extraRate: 0,      // extra % to cover Australia Post / Zonos / DHL fees, e.g. 0.02 for 2%
    perItemAud: 0,     // extra flat dollars added to each item, e.g. 3 for $3
    roundTo: 0.01      // round the US price up to this step: 0.01 = cents, 1 = whole dollars
};
export const SITE_CURRENCY = 'AUD';
// ======================================================================

import { productsV3 } from '@wix/stores';

// The US and its territories all charge the US tariff.
export const US_ZONE = ['US', 'PR', 'GU', 'VI', 'AS', 'MP', 'UM'];
export const isUs = (country) => US_ZONE.includes(String(country || '').toUpperCase());

export const STORES_APP_ID = '215238eb-22a5-4c36-9e7b-e7c08025e04e';

// The US price for an Australian price.
export function usPrice(aud) {
    const c = US_PRICING;
    const raw = Number(aud) * (1 + c.dutyRate + c.extraRate) + c.perItemAud;
    const step = c.roundTo > 0 ? c.roundTo : 0.01;
    return Math.round(Math.ceil(raw / step - 1e-9) * step * 100) / 100;
}

// Normal (Australian) price of a variant, straight from the store, so a visitor can't send their own price.
// Returns { price, fullPrice } where fullPrice is the crossed-out "was" price if there is one.
export async function basePrices(productId, variantId, cache) {
    const key = productId;
    let product = cache && cache[key];
    if (!product) {
        const res = await productsV3.getProduct(productId);
        product = res.product || res;
        if (cache) cache[key] = product;
    }
    const variants = (product.variantsInfo && product.variantsInfo.variants) || [];
    const v = variants.find((x) => (x._id || x.id) === variantId) || (variants.length === 1 ? variants[0] : null);
    if (!v || !v.price || !v.price.actualPrice) return null;
    const price = Number(v.price.actualPrice.amount);
    const full = v.price.compareAtPrice ? Number(v.price.compareAtPrice.amount) : price;
    return { price, fullPrice: Math.max(full, price) };
}

// Price override for a US cart line.
export async function usOverride(productId, variantId, cache) {
    const b = await basePrices(productId, variantId, cache);
    if (!b) return null;
    return { price: usPrice(b.price).toFixed(2), fullPrice: usPrice(b.fullPrice).toFixed(2) };
}

export const isStoresLine = (li) => li && li.catalogReference && li.catalogReference.appId === STORES_APP_ID;
export const lineVariant = (li) => (li.catalogReference.options || {}).variantId;
