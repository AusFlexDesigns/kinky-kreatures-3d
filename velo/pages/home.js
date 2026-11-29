// Home page (Velo page code, page iqoyl). The home page custom element (#kkHome) fires "kk-subscribe" when someone joins the newsletter.
import { subscribeNewsletter } from 'backend/kkUsPricing.web';

$w.onReady(function () {
    const el = $w('#kkHome');
    if (!el || typeof el.on !== 'function') return;
    el.on('kk-subscribe', async (event) => {
        const email = ((event && event.detail) || {}).email || '';
        let ok = false;
        try {
            const r = await subscribeNewsletter(email);
            ok = !!(r && r.ok);
            if (!ok) console.warn('[kk] newsletter result', JSON.stringify(r));
        } catch (err) {
            console.error('[kk] newsletter', err);
        }
        el.setAttribute('subscribe-result', (ok ? 'ok:' : 'error:') + Date.now());
    });
});
