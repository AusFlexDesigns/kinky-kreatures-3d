// "Share your Kreature" – the reward for an honest review posted on r/KinkyKreaturesAU.
// Shared by the claim web methods (backend/kkShare.web.js) and the approval hook (backend/data.js).
//
// How it works
// 1. A customer posts an honest review (good or bad) on r/KinkyKreaturesAU, then fills in the form on /share-your-kreature
//    with their order number, order email and the link to their post.
// 2. The claim is checked (real, paid order; email matches; link is a post on r/KinkyKreaturesAU; one claim per order)
//    and saved to the CMS collection "Share your Kreature claims" (ShareClaims) with status Pending. William is emailed.
//    Emails go out with the Email Transmissions API (package @wix/email-transmissions) and use the email marketing quota.
// 3. William opens the claim in the CMS, checks the post, and changes Status to Approved (or Rejected).
// 4. On Approved, a one-off code (25% off one item) is made, saved on the claim and emailed to the customer.
//    The customer can also see their code on /share-your-kreature by entering their order number and email.
import { auth } from '@wix/essentials';
import { coupons } from '@wix/marketing';
import { emailTransmissions } from '@wix/email-transmissions';

// ==== Settings ====
export const REWARD = {
    percent: 25,        // % off one item
    days: 90,           // how long the code lasts
    prefix: 'SHARE',    // codes look like SHARE-7KQ2MX
    ownerEmail: 'contact@kinkykreatures.au', // new claims are emailed here; replies to customers go here too
    claimsUrl: 'https://manage.wix.com/dashboard/ac66f64c-c6c3-4cfa-9048-12e9ac21f1b1/database/data/ShareClaims',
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

const sendAdmin = auth.elevate(emailTransmissions.sendEmailTransmission);
const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// A plain, on-brand email.
function emailHtml(title, bodyHtml) {
    return `<!doctype html><html><body style="margin:0;background:#060506;padding:24px 12px;font-family:Helvetica,Arial,sans-serif;color:#E4DDF3">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="100%" style="max-width:560px;background:#0F0A1C;border:1px solid #3a2d5c;border-radius:18px" cellpadding="0" cellspacing="0"><tr><td style="padding:28px 26px">
<p style="margin:0 0 6px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#C9B4FF;font-weight:bold">Kinky Kreatures</p>
<h1 style="margin:0 0 16px;font-size:24px;line-height:1.2;color:#fff">${title}</h1>
${bodyHtml}
</td></tr></table>
<p style="margin:16px 0 0;font-size:12px;color:#8f86a8">Kinky Kreatures · Brisbane, Australia · 18+ only</p>
</td></tr></table></body></html>`;
}

async function sendEmail(to, subject, title, bodyHtml, text) {
    if (!to) return false;
    await sendAdmin({
        emailSubject: subject,
        emailHtmlContent: emailHtml(esc(title), bodyHtml),
        emailTextContent: text,
        senderName: 'Kinky Kreatures',
        replyTo: { emailAddress: REWARD.ownerEmail },
        toRecipients: [{ emailAddress: to }],
        type: 'TRANSACTIONAL',
    });
    return true;
}

// Tell William there's a new claim to check.
export async function notifyOwner(claim) {
    const p = 'style="margin:0 0 10px;font-size:15px;line-height:1.5"';
    try {
        return await sendEmail(REWARD.ownerEmail, `New Reddit review claim – order ${claim.orderNumber}`, 'New review reward claim',
            `<p ${p}><b>Order:</b> ${esc(claim.orderNumber)}<br><b>Name:</b> ${esc(claim.firstName)}<br><b>Toys:</b> ${esc(claim.toys)}</p>`
            + `<p ${p}><b>Post:</b> <a style="color:#C9B4FF" href="${esc(claim.redditUrl)}">${esc(claim.redditUrl)}</a></p>`
            + `<p ${p}>Check the post is a real review of the toy and has the <b>Review – got 25% off</b> flair (add it yourself if they forgot). Then open the claim and set Status to <b>Approved</b> (or Rejected). The code is made and emailed automatically.</p>`
            + `<p ${p}><a style="color:#C9B4FF" href="${REWARD.claimsUrl}">Open the claims in the CMS</a></p>`,
            `New review claim. Order ${claim.orderNumber}, ${claim.firstName}. Post: ${claim.redditUrl}. Approve it in the CMS: ${REWARD.claimsUrl}`);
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
    const p = 'style="margin:0 0 12px;font-size:16px;line-height:1.55"';
    try {
        claim.emailSent = await sendEmail(claim.email, `Your ${REWARD.percent}% off code from Kinky Kreatures`, `Thanks for sharing your Kreature!`,
            `<p ${p}>Hi ${esc(claim.firstName || 'there')},</p>`
            + `<p ${p}>Thanks for posting your review on r/KinkyKreaturesAU. Here's your code for ${REWARD.percent}% off one item on your next order:</p>`
            + `<p style="margin:6px 0 16px"><span style="display:inline-block;padding:10px 18px;border-radius:10px;border:2px solid #6BE39A;background:#060506;color:#fff;font-size:24px;font-weight:bold;letter-spacing:.08em">${code}</span></p>`
            + `<p ${p}>Enter it at checkout before ${esc(fmtDate(expires))}. It's single use, takes ${REWARD.percent}% off one item (the lowest-priced item in your cart), and can't be combined with other codes.</p>`
            + `<p ${p}><a style="color:#C9B4FF;font-weight:bold" href="https://www.kinkykreatures.au/shop-kinky-kreatures">Find your next Kreature</a></p>`,
            `Thanks for posting your review on r/KinkyKreaturesAU. Your code for ${REWARD.percent}% off one item: ${code}. Use it at checkout before ${fmtDate(expires)}.`);
    } catch (e) {
        console.error('[kk] share reward email', e);
        claim.emailSent = false;
    }
    if (!claim.emailSent) {
        claim.note = [claim.note, 'Code not emailed – send it to the customer yourself.'].filter(Boolean).join(' ');
    }
    return claim;
}
