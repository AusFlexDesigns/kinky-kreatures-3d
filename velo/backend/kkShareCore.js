// "Share your Kreature" – the reward for an honest review posted on r/KinkyKreatures.
// Shared by the claim web methods (backend/kkShare.web.js) and the approval hook (backend/data.js).
//
// How it works
// 1. A customer posts an honest review (good or bad) on r/KinkyKreatures, then fills in the form on /share-your-kreature
//    with their order number, order email and the link to their post.
// 2. The claim is checked (real, paid order; email matches; link is a post on r/KinkyKreatures; one claim per order)
//    and saved to the CMS collection "Share your Kreature claims" (ShareClaims) with status Pending. William is emailed.
// 3. William opens the claim in the CMS, checks the post, and changes Status to Approved (or Rejected).
// 4. On Approved, a one-off code (25% off one item) is made, saved on the claim and emailed to the customer.
//    The customer can also see their code on /share-your-kreature by entering their order number and email.
import { auth } from '@wix/essentials';
import { coupons } from '@wix/marketing';
import { contacts, triggeredEmails } from 'wix-crm-backend';

// ==== Settings ====
export const REWARD = {
    percent: 25,        // % off one item
    days: 90,           // how long the code lasts
    prefix: 'SHARE',    // codes look like SHARE-7KQ2MX
    // Triggered emails (Dashboard > Developer Tools > Triggered Emails). Leave blank to skip that email.
    rewardEmailId: 'share_reward',   // to the customer, variables: firstName, code, percent, expires
    ownerEmailId: 'share_claim_new', // to William, variables: orderNumber, firstName, redditUrl, toys
    ownerEmail: 'contact@kinkykreatures.au',
};
// ==================

export const COLLECTION = 'ShareClaims';
export const DATA_OPTS = { suppressAuth: true, suppressHooks: false };

const createCouponAdmin = auth.elevate(coupons.createCoupon);
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O or 1/I

function randomCode() {
    let s = '';
    for (let i = 0; i < 6; i++) s += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
    return REWARD.prefix + '-' + s;
}

export function fmtDate(d) {
    try {
        return new Date(d).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Australia/Brisbane' });
    } catch (e) {
        return String(d);
    }
}

async function contactIdFor(email, firstName) {
    const r = await contacts.appendOrCreateContact({ name: { first: firstName || '' }, emails: [email] });
    return r.contactId;
}

async function sendEmail(emailId, to, firstName, variables) {
    if (!emailId || !to) return false;
    const contactId = await contactIdFor(to, firstName);
    await triggeredEmails.emailContact(emailId, contactId, { variables });
    return true;
}

// Tell William there's a new claim to check.
export async function notifyOwner(claim) {
    try {
        return await sendEmail(REWARD.ownerEmailId, REWARD.ownerEmail, 'William', {
            orderNumber: String(claim.orderNumber || ''),
            firstName: String(claim.firstName || ''),
            redditUrl: String(claim.redditUrl || ''),
            toys: String(claim.toys || ''),
        });
    } catch (e) {
        console.error('[kk] share owner email', e);
        return false;
    }
}

// Make the one-off code for an approved claim and email it. Returns the claim with the code on it.
export async function issueReward(claim) {
    const now = Date.now();
    const expires = now + REWARD.days * 24 * 3600 * 1000;
    let code = '';
    for (let tries = 0; tries < 3 && !code; tries++) {
        const attempt = randomCode();
        try {
            await createCouponAdmin({
                name: `Reddit review ${REWARD.percent}% – order ${claim.orderNumber}`,
                code: attempt,
                startTime: `${now - 60 * 1000}`,
                expirationTime: `${expires}`,
                usageLimit: 1,
                limitPerCustomer: 1,
                limitedToOneItem: true, // one item only (Wix takes it off the lowest-priced item)
                appliesToSubscriptions: false,
                active: true,
                scope: { namespace: 'stores' },
                percentOffRate: REWARD.percent,
            });
            code = attempt;
        } catch (err) {
            console.error('[kk] share coupon', err);
        }
    }
    if (!code) {
        claim.note = [claim.note, 'Could not create the code – set Status to Approved again to retry.'].filter(Boolean).join(' ');
        claim.status = 'Pending';
        return claim;
    }
    claim.status = 'Approved';
    claim.rewardCode = code;
    claim.rewardExpires = new Date(expires);
    try {
        claim.emailSent = await sendEmail(REWARD.rewardEmailId, claim.email, claim.firstName, {
            firstName: String(claim.firstName || 'there'),
            code,
            percent: String(REWARD.percent),
            expires: fmtDate(expires),
        });
    } catch (e) {
        console.error('[kk] share reward email', e);
        claim.emailSent = false;
    }
    if (!claim.emailSent) {
        claim.note = [claim.note, 'Code not emailed – send it to the customer yourself.'].filter(Boolean).join(' ');
    }
    return claim;
}
