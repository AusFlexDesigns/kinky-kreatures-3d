// "Share your Kreature" claim form (page /share-your-kreature). See backend/kkShareCore.js for the whole flow.
import { Permissions, webMethod } from 'wix-web-module';
import wixData from 'wix-data';
import { auth } from '@wix/essentials';
import { orders } from '@wix/ecom';
import { REWARD, COLLECTION, DATA_OPTS, notifyOwner, fmtDate } from 'backend/kkShareCore';

const searchOrdersAdmin = auth.elevate(orders.searchOrders);

// A post (or share link) on r/KinkyKreaturesAU (or r/KinkyKreatures, if Reddit hands that name back).
const REDDIT_RE = /^https?:\/\/(?:(?:www|old|new|np|m|sh)\.)?reddit\.com\/r\/kinkykreatures(?:au)?\/(?:comments|s)\/[a-z0-9]+/i;

const clean = (s, max) => String(s == null ? '' : s).trim().slice(0, max || 300);
const orderNo = (s) => clean(s, 40).replace(/^#/, '').replace(/\s+/g, '');
const emailOf = (s) => clean(s, 200).toLowerCase();

async function findOrder(number) {
    if (!/^\d{3,12}$/.test(number)) return null;
    const r = await searchOrdersAdmin({ filter: { number: { $eq: number } }, cursorPaging: { limit: 1 } });
    return (r && r.orders && r.orders[0]) || null;
}

const isPaid = (o) => o && o.status !== 'CANCELED' && /^(PAID|PARTIALLY_REFUNDED)$/.test(String(o.paymentStatus));

// All orders placed with this email, newest first (tries the email as typed and in lower case).
async function ordersByEmail(typed, email) {
    const tries = [...new Set([String(typed || '').trim(), email].filter(Boolean))];
    const seen = new Map();
    for (const e of tries) {
        const r = await searchOrdersAdmin({ filter: { 'buyerInfo.email': { $eq: e } }, sort: [{ fieldName: 'createdDate', order: 'DESC' }], cursorPaging: { limit: 50 } });
        for (const o of (r && r.orders) || []) seen.set(o._id || o.id || o.number, o);
    }
    return [...seen.values()].sort((a, b) => Number(b.number) - Number(a.number));
}

async function claimFor(number) {
    const r = await wixData.query(COLLECTION).eq('orderNumber', number).limit(1).find(DATA_OPTS);
    return r.items[0] || null;
}

async function claimsByEmail(email) {
    const r = await wixData.query(COLLECTION).eq('email', email).descending('_createdDate').limit(20).find(DATA_OPTS);
    return r.items;
}

function publicStatus(c, withCode) {
    const status = String(c.status || 'Pending').trim();
    const out = { ok: true, status: /^approved$/i.test(status) ? 'approved' : /^rejected$/i.test(status) ? 'rejected' : 'pending' };
    if (withCode && out.status === 'approved' && c.rewardCode) {
        out.code = c.rewardCode;
        out.expires = c.rewardExpires ? fmtDate(c.rewardExpires) : '';
    }
    return out;
}

// Submit a claim: { order, email, link }. The order number is optional: without it we use the newest paid
// order on that email that hasn't been claimed yet.
export const submitShareClaim = webMethod(Permissions.Anyone, async (d) => {
    d = d || {};
    let number = orderNo(d.order);
    const email = emailOf(d.email);
    const link = clean(d.link, 500).split('?')[0].split('#')[0];
    if (!email || !link) return { ok: false, reason: 'missing' };
    if (!REDDIT_RE.test(link)) return { ok: false, reason: 'link' };

    let order;
    try {
        if (number) {
            order = await findOrder(number);
            const buyer = order && order.buyerInfo && String(order.buyerInfo.email || '').toLowerCase();
            if (!order || buyer !== email) return { ok: false, reason: 'order' };
            if (!isPaid(order)) return { ok: false, reason: 'unpaid' };
        } else {
            const paid = (await ordersByEmail(d.email, email)).filter(isPaid);
            if (!paid.length) return { ok: false, reason: 'noemail' };
            for (const o of paid) { if (!(await claimFor(String(o.number)))) { order = o; break; } }
            if (!order) return { ...publicStatus(await claimFor(String(paid[0].number)), true), reason: 'already' };
            number = String(order.number);
        }
    } catch (e) {
        console.error('[kk] share order lookup', e);
        return { ok: false, reason: 'error' };
    }

    const existing = await claimFor(number);
    if (existing) return { ...publicStatus(existing, true), reason: 'already' };

    const contact = (order.billingInfo && order.billingInfo.contactDetails) || {};
    const toys = (order.lineItems || []).map((li) => (li.productName && (li.productName.translated || li.productName.original)) || '').filter(Boolean).join(', ');
    const claim = {
        orderNumber: number,
        email,
        firstName: clean(contact.firstName, 80),
        redditUrl: link,
        toys: toys.slice(0, 500),
        status: 'Pending',
        emailSent: false,
    };
    await wixData.insert(COLLECTION, claim, DATA_OPTS);
    await notifyOwner(claim);
    return { ok: true, status: 'pending', percent: REWARD.percent, order: number };
});

// Check a claim: { order, email }. Order number optional (then the newest claim on that email). Shows the code once approved.
export const checkShareClaim = webMethod(Permissions.Anyone, async (d) => {
    d = d || {};
    const number = orderNo(d.order);
    const email = emailOf(d.email);
    if (!email) return { ok: false, reason: 'missing' };
    const c = number ? await claimFor(number) : (await claimsByEmail(email))[0];
    if (!c || String(c.email || '').toLowerCase() !== email) return { ok: false, reason: 'none' };
    return { ...publicStatus(c, true), order: c.orderNumber };
});
