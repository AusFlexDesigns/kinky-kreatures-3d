// Policy pages and Contact Us (Velo page code, the same file on each page: Privacy t1l7n, Terms vvn90, Refund bts94,
// Shipping jndh8, Cookies edp59, Safe Use owjzy, Contact q91li).
// The page design is drawn by a custom element (kk-policy / kk-contact). #seoText holds the same wording as plain text in
// the server-rendered page, in its own bottom section (#seoSection), for crawlers, payment providers and Google;
// in visitors' browsers that section is collapsed.
import wixWindowFrontend from 'wix-window-frontend';

$w.onReady(function () {
    if (wixWindowFrontend.rendering.env === 'browser') { try { $w('#seoSection').collapse(); } catch (e) { /* no text block */ } }
});
