// Data hooks.
import { issueReward } from 'backend/kkShareCore';

// "Share your Kreature" claims: when William sets a claim's Status to Approved in the CMS,
// make the customer's one-off code and email it (see backend/kkShareCore.js).
export async function ShareClaims_beforeUpdate(item, context) {
    const approved = /^\s*approved\s*$/i.test(String(item.status || ''));
    if (approved && !item.rewardCode) return issueReward(item);
    return item;
}
