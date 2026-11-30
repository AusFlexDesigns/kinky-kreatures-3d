// "Share your Kreature" page (/share-your-kreature). The page is drawn by the custom element #kkShare (kk-share in
// src/info-pages.js). It sends "kk-share" events; this code passes them to the backend and answers with "share-result".
import { submitShareClaim, checkShareClaim } from 'backend/kkShare.web';

$w.onReady(function () {
    const el = $w('#kkShare');
    if (!el || typeof el.on !== 'function') return;
    el.on('kk-share', async (event) => {
        const d = (event && event.detail) || {};
        let r;
        try {
            r = d.action === 'check' ? await checkShareClaim(d) : await submitShareClaim(d);
        } catch (err) {
            console.error('[kk] share', err);
            r = { ok: false, reason: 'error' };
        }
        el.setAttribute('share-result', JSON.stringify({ ...r, t: Date.now() }));
    });
});
