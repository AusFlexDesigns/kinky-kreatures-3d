// US pricing — called from page code (Velo backend file: backend/kkUsPricing.web.js).
import { Permissions, webMethod } from 'wix-web-module';
import { fetch } from 'wix-fetch';
import { cart, currentCart } from 'wix-ecom-backend';
import { elevate } from 'wix-auth';
import { emailSubscriptions } from '@wix/email-subscriptions';
import { auth } from '@wix/essentials';
import { coupons } from '@wix/marketing';
import { productsV3 } from '@wix/stores';
import { US_PRICING, US_ZONE, isUs, STORES_APP_ID, usPrice, basePrices, usOverride, isStoresLine, lineVariant } from 'backend/kkUsPricingCore';

const addToCartAdmin = elevate(cart.addToCart);
const removeLinesAdmin = elevate(cart.removeLineItems);

async function myCart() {
    try { return await currentCart.getCurrentCart(); } catch (e) { return null; }
}

// Settings the product page needs to show US prices (same formula as the cart).
export const getUsPricing = webMethod(Permissions.Anyone, async () => ({ ...US_PRICING, zone: US_ZONE }));

// Add a product to the visitor's cart, priced for the country they're shipping to.
export const addToCartFor = webMethod(Permissions.Anyone, async (d) => {
    const opts = { variantId: d.variantId };
    if (d.customTextFields && Object.keys(d.customTextFields).length) opts.customTextFields = d.customTextFields;
    if (d.modifierChoices && Object.keys(d.modifierChoices).length) opts.options = d.modifierChoices;
    const line = {
        quantity: Math.max(1, Math.min(99, Number(d.quantity) || 1)),
        catalogReference: { appId: STORES_APP_ID, catalogItemId: d.productId, options: opts }
    };
    const us = isUs(d.country);
    const existing = us ? await myCart() : null;
    if (us && existing) {
        const o = await usOverride(d.productId, d.variantId);
        if (!o) throw new Error('No price for that option');
        line.catalogOverrideFields = o;
        await addToCartAdmin(existing._id, { lineItems: [line] });
        return { ok: true };
    }
    // No cart yet (or not US): add normally, which also creates the cart, then price it for the US if needed.
    await currentCart.addToCurrentCart({ lineItems: [line] });
    if (us) await reprice('US');
    return { ok: true };
});

// Re-price everything already in the cart after the visitor changes their shipping country.
export const syncCartCountry = webMethod(Permissions.Anyone, async (country) => {
    return { changed: await reprice(isUs(country) ? 'US' : 'OTHER') };
});

async function reprice(country) {
    const c = await myCart();
    if (!c || !c.lineItems || !c.lineItems.length) return 0;
    const cache = {};
    const redo = [];
    for (const li of c.lineItems) {
        if (!isStoresLine(li)) continue;
        const b = await basePrices(li.catalogReference.catalogItemId, lineVariant(li), cache);
        if (!b) continue;
        const want = country === 'US' ? usPrice(b.price) : b.price;
        const has = Number(li.price && li.price.amount);
        if (Math.abs(has - want) > 0.005) redo.push(li);
    }
    if (!redo.length) return 0;
    const lines = [];
    for (const li of redo) {
        const line = {
            quantity: li.quantity,
            catalogReference: { appId: li.catalogReference.appId, catalogItemId: li.catalogReference.catalogItemId, options: li.catalogReference.options }
        };
        if (country === 'US') {
            const o = await usOverride(li.catalogReference.catalogItemId, lineVariant(li), cache);
            if (o) line.catalogOverrideFields = o;
        }
        lines.push(line);
    }
    await removeLinesAdmin(c._id, redo.map((li) => li._id));
    await addToCartAdmin(c._id, { lineItems: lines });
    return lines.length;
}

// ---- Newsletter (home page "Stay in touch" form) ----
// Needs the npm packages @wix/email-subscriptions and @wix/essentials (installed in the editor's Packages panel).
const upsertSubscriptionAdmin = auth.elevate(emailSubscriptions.upsertEmailSubscription);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Add an email address to the site's marketing email list (Wix Email Marketing sees it as subscribed).
export const subscribeNewsletter = webMethod(Permissions.Anyone, async (email) => {
    email = String(email || '').trim().toLowerCase();
    if (!EMAIL_RE.test(email) || email.length > 320) return { ok: false, reason: 'invalid' };
    try {
        await upsertSubscriptionAdmin({ subscription: { email, subscriptionStatus: 'SUBSCRIBED' } });
        return { ok: true };
    } catch (err) {
        console.error('[kk] newsletter subscribe failed', err);
        return { ok: false, reason: 'error', detail: String((err && (err.message || err.details && JSON.stringify(err.details))) || err).slice(0, 400) };
    }
});

// Cart page: the cart subtotal in AUD, for the "your cart is in AUD" note (kk-cart-note).
export const getCartSubtotal = webMethod(Permissions.Anyone, async () => {
    const c = await myCart();
    if (!c) return { aud: 0 };
    let a = Number(c.subtotal && c.subtotal.amount);
    if (!(a >= 0)) a = (c.lineItems || []).reduce((t, li) => t + Number((li.price && li.price.amount) || 0) * (li.quantity || 1), 0);
    return { aud: a };
});

// ---- "Still deciding?" offer ----
// A one-off 10% code for shoppers who are hesitating. When it shows is decided in the browser (src/kk-offer.js);
// the code below makes the code and puts it on the visitor's cart.
// Every code is unique, single use and expires after 48 hours, so it can't be shared around or stacked:
// Wix allows one coupon per order, and the offer is never made to a cart that already has a code on it.
// Needs the npm packages @wix/marketing and @wix/essentials (editor → Packages).

// ===== Settings =====
const OFFER = {
    percent: 10,        // % off the whole cart
    hours: 48,          // how long the code lasts
    prefix: 'KREATURE', // codes look like KREATURE-7KQ2MX
};
// ====================

const createCouponAdmin = auth.elevate(coupons.createCoupon);
const CODE_RE = new RegExp('^' + OFFER.prefix + '-[A-Z0-9]{6}$');
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O or 1/I

function randomCode() {
    let s = '';
    for (let i = 0; i < 6; i++) s += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
    return OFFER.prefix + '-' + s;
}

function cartCoupon(c) {
    const d = (c && c.appliedDiscounts) || [];
    const x = d.find((a) => a && a.coupon && a.coupon.code);
    return x ? x.coupon : null;
}

// What the browser needs to know about the cart.
function summary(c) {
    const lines = (c && c.lineItems) || [];
    if (!lines.length) return { items: 0, aud: 0, coupon: null };
    const items = lines.reduce((t, li) => t + (li.quantity || 1), 0);
    let aud = Number(c.subtotal && c.subtotal.amount);
    if (!(aud >= 0)) aud = lines.reduce((t, li) => t + Number((li.price && li.price.amount) || 0) * (li.quantity || 1), 0);
    const first = lines[0];
    const name = (first.productName && (first.productName.translated || first.productName.original)) || '';
    const cp = cartCoupon(c);
    return { items, aud, name, coupon: cp ? cp.code : null, ours: !!(cp && CODE_RE.test(String(cp.code).toUpperCase())) };
}

async function applyCode(code) {
    await currentCart.updateCurrentCart({ couponCode: code });
}

export const offerCart = webMethod(Permissions.Anyone, async () => summary(await myCart()));

// Make a code for this visitor and, if they have a cart, put it straight on.
export const claimOffer = webMethod(Permissions.Anyone, async () => {
    const c = await myCart();
    const cp = cartCoupon(c);
    if (cp) return { ok: false, reason: CODE_RE.test(String(cp.code).toUpperCase()) ? 'already' : 'has-coupon', cart: summary(c) };
    const now = Date.now();
    const expires = now + OFFER.hours * 3600 * 1000;
    let code = '';
    for (let tries = 0; tries < 3 && !code; tries++) {
        const attempt = randomCode();
        try {
            await createCouponAdmin({
                name: `Still deciding ${OFFER.percent}% – ${attempt}`,
                code: attempt,
                startTime: `${now - 60 * 1000}`,
                expirationTime: `${expires}`,
                usageLimit: 1,
                limitPerCustomer: 1,
                limitedToOneItem: false, // whole cart (Wix's default is the cheapest item only)
                appliesToSubscriptions: false,
                active: true,
                scope: { namespace: 'stores' },
                percentOffRate: OFFER.percent,
            });
            code = attempt;
        } catch (err) {
            console.error('[kk] offer coupon', err);
        }
    }
    if (!code) return { ok: false, reason: 'error' };
    let applied = false;
    if (c && c.lineItems && c.lineItems.length) {
        try { await applyCode(code); applied = true; } catch (err) { console.error('[kk] offer apply', err); }
    }
    return { ok: true, code, expires, percent: OFFER.percent, applied, cart: applied ? summary(await myCart()) : summary(c) };
});

// Put a code the visitor already unlocked onto their cart (they unlocked it before adding anything).
export const applyOffer = webMethod(Permissions.Anyone, async (code) => {
    code = String(code || '').trim().toUpperCase();
    if (!CODE_RE.test(code)) return { ok: false, reason: 'invalid' };
    const c = await myCart();
    if (!c || !c.lineItems || !c.lineItems.length) return { ok: false, reason: 'empty', cart: summary(c) };
    const cp = cartCoupon(c);
    if (cp) return { ok: String(cp.code).toUpperCase() === code, reason: 'has-coupon', cart: summary(c) };
    try {
        await applyCode(code);
        return { ok: true, applied: true, code, cart: summary(await myCart()) };
    } catch (err) {
        return { ok: false, reason: 'invalid', cart: summary(c) };
    }
});

// ---- Review stars for search engines (product page structured data) ----
// Fera's public review API; the public key is the same one Fera's widget uses in the browser.
const FERA_KEY = 'pk_bde2d8b64068b6f1ccceb589b50b6da98035f70481104f6ccce3bed28956c94a';
export const productReviews = webMethod(Permissions.Anyone, async (slug) => {
    slug = String(slug || '').toLowerCase();
    if (!/^[a-z0-9-]{1,120}$/.test(slug)) return null;
    try {
        const res = await productsV3.getProductBySlug(slug, { fields: [] });
        const product = (res && (res.product || res)) || {};
        const id = product._id || product.id;
        if (!id) return null;
        const r = await fetch(`https://cdn.fera.ai/api/v3/public/products/${id}/rating.json?api_key=${FERA_KEY}`);
        if (!r.ok) return null;
        const j = await r.json();
        return j && j.count > 0 ? { average: Number(j.average), count: Number(j.count) } : null;
    } catch (err) {
        console.warn('[kk] product reviews', err);
        return null;
    }
});
