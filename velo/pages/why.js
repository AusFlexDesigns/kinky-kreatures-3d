// Why Kinky Kreatures page (Velo page code).
// Search engines: the page design is drawn by a custom element (JavaScript). #seoText holds the same content as plain
// text in the server-rendered page (in its own section, #seoSection, at the bottom) for crawlers that don't run
// JavaScript; in visitors' browsers that section is collapsed.
import wixWindowFrontend from 'wix-window-frontend';

$w.onReady(function () {
    if (wixWindowFrontend.rendering.env === 'browser') { try { $w('#seoSection').collapse(); } catch (e) { /* no text block */ } }
});
