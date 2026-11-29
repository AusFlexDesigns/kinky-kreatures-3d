// Toy Care page (Velo page code).
// Search engines: the page design is drawn by a custom element (JavaScript). #seoText holds the same content as plain
// text in the server-rendered page (in its own section, #seoSection, at the bottom) for crawlers that don't run
// JavaScript; in visitors' browsers that section is collapsed.
import wixWindowFrontend from 'wix-window-frontend';
import wixSeoFrontend from 'wix-seo-frontend';

const howtoLD = {"@context": "https://schema.org", "@type": "HowTo", "name": "How to care for a silicone toy", "description": "Cleaning, drying, disinfecting, lube and storage guide for Kinky Kreatures platinum silicone toys.", "step": [{"@type": "HowToStep", "name": "Cleaning", "text": "Wash your Kreature before and after every use with warm water and a mild soap. Skip harsh chemicals like alcohol or bleach – they can damage the surface of the silicone."}, {"@type": "HowToStep", "name": "Drying", "text": "Dry it thoroughly with a soft, clean towel, or let it air-dry. Make sure all the moisture is gone so bacteria can’t grow."}, {"@type": "HowToStep", "name": "Disinfecting", "text": "Sharing with a partner? Disinfect before and after. Wash it with mild soap and water, then submerge it in boiling water for 3 minutes. Our platinum silicone handles the heat."}, {"@type": "HowToStep", "name": "Lubricants", "text": "Always use a water-based lube. Silicone-based lubes can damage silicone toys and make them break down over time."}, {"@type": "HowToStep", "name": "Storage", "text": "Keep your Kreatures somewhere cool and dry – not in a plastic bag or airtight box, which traps moisture and can grow mould. They’re UV stable, so sunlight won’t discolour them, and they can be stored touching each other without bonding."}, {"@type": "HowToStep", "name": "Inspect", "text": "Check your Kreatures regularly for wear. If you find a crack or tear, stop using that toy, as damaged silicone can cause discomfort or injury."}]};

$w.onReady(function () {
    if (wixWindowFrontend.rendering.env === 'browser') { try { $w('#seoSection').collapse(); } catch (e) { /* no text block */ } }
    // Structured data in the server-rendered page (added to what Wix already provides).
    const sd = (wixSeoFrontend.structuredData || []).filter((x) => !(x && x['@type'] === "HowTo"));
    return wixSeoFrontend.setStructuredData(sd.concat([howtoLD])).catch((e) => console.warn('[kk] structured data', e));
});
