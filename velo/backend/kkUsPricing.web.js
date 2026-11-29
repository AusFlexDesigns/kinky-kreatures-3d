// US pricing — called from page code (Velo backend file: backend/kkUsPricing.web.js).
import { Permissions, webMethod } from 'wix-web-module';
import { cart, currentCart } from 'wix-ecom-backend';
import { elevate } from 'wix-auth';
import { emailSubscriptions } from '@wix/email-subscriptions';
import { auth } from '@wix/essentials';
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
