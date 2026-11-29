// Kinky Kreatures product page.
// Products listed in pages/index.json (AusFlexDesigns/kinky-kreatures-3d on GitHub) get the new layout:
// the custom element #kkProduct draws the whole page, and the standard Wix product widget is collapsed.
// Every other product keeps the standard Wix product page.
import wixLocationFrontend from 'wix-location-frontend';
import wixWindowFrontend from 'wix-window-frontend';
import wixEcomFrontend from 'wix-ecom-frontend';
import { productsV3 } from '@wix/stores';
import { getUsPricing, addToCartFor, syncCartCountry } from 'backend/kkUsPricing.web';

const KK = 'https://cdn.jsdelivr.net/gh/AusFlexDesigns/kinky-kreatures-3d@v14/';
/** @type {any} */
const FIELDS = ['MEDIA_ITEMS_INFO', 'PLAIN_DESCRIPTION', 'INFO_SECTION', 'INFO_SECTION_PLAIN_DESCRIPTION', 'VARIANT_OPTION_CHOICE_NAMES', 'CURRENCY', 'BREADCRUMBS_INFO'];

$w.onReady(async function () {
    const el = $w('#kkProduct');
    const path = wixLocationFrontend.path;
    const slug = (path[path.length - 1] || '').toLowerCase();

    let pages = {};
    try {
        pages = await fetch(KK + 'pages/index.json').then((r) => r.json());
    } catch (err) {
        pages = {};
    }
    if (!(pages.pages && pages.pages[slug])) {
        el.collapse();
        $w('#productPage1').expand();
        return;
    }

    // New layout for this product.
    $w('#productPage1').collapse();
    if (wixWindowFrontend.rendering.env !== 'browser') return;
    // Handlers first, so nothing the element says is missed.
    el.on('kk-add-to-cart', async (event) => {
        const d = event.detail || {};
        try {
            await addToCartFor({
                productId: d.productId, variantId: d.variantId, quantity: d.quantity || 1,
                customTextFields: d.customTextFields, modifierChoices: d.modifierChoices, country: d.country
            });
            el.setAttribute('cart-status', JSON.stringify({ id: d.id, ok: true }));
            try { await wixEcomFrontend.refreshCart(); } catch (e) { /* cart icon refresh is best-effort */ }
            try { wixEcomFrontend.openSideCart(); } catch (e) { /* side cart may be turned off */ }
        } catch (err) {
            console.error('[kk] add to cart failed', err);
            el.setAttribute('cart-status', JSON.stringify({ id: d.id, ok: false, message: 'Sorry, we couldn’t add that to your cart. Please try again.' }));
        }
    });
    // Only sent when the site header has no "Shipping to" button (the header's own code handles it otherwise).
    el.on('kk-ship-to', async (event) => {
        try {
            const r = await syncCartCountry((event.detail || {}).country);
            if (r && r.changed) await wixEcomFrontend.refreshCart();
        } catch (err) { console.error('[kk] cart re-price failed', err); }
    });

    try {
        const [res, usp] = await Promise.all([
            productsV3.getProductBySlug(slug, { fields: FIELDS }),
            getUsPricing().catch(() => null)
        ]);
        const product = res.product || res;
        el.setAttribute('slug', slug);
        if (usp) el.setAttribute('us-pricing', JSON.stringify(usp));
        el.setAttribute('product', JSON.stringify(slim(product)));
        el.setAttribute('listening', '1');
        el.expand();
    } catch (err) {
        console.error('[kk] could not load product', err);
        el.collapse();
        $w('#productPage1').expand();
        return;
    }
});

// The store product, reduced to what the page element needs.
function slim(p) {
    const id = (o) => o._id || o.id;
    const items = (p.media && p.media.itemsInfo && p.media.itemsInfo.items) || [];
    return {
        id: id(p),
        name: p.name,
        slug: p.slug,
        currency: p.currency,
        description: p.plainDescription || '',
        media: items.map(photo).filter((m) => m.url),
        options: (p.options || []).map((o) => ({
            id: id(o),
            name: o.name,
            choices: ((o.choicesSettings && o.choicesSettings.choices) || []).map((c) => ({ id: c.choiceId, name: c.name, visible: c.visible !== false, inStock: c.inStock !== false }))
        })),
        variants: ((p.variantsInfo && p.variantsInfo.variants) || []).map((v) => {
            const choices = {};
            (v.choices || []).forEach((c) => { choices[c.optionChoiceIds.optionId] = c.optionChoiceIds.choiceId; });
            const pr = v.price || {};
            return {
                id: id(v),
                choices,
                visible: v.visible !== false,
                inStock: !(v.inventoryStatus && v.inventoryStatus.inStock === false),
                price: Number(pr.actualPrice && pr.actualPrice.amount),
                formatted: pr.actualPrice && pr.actualPrice.formattedAmount,
                compareAt: pr.compareAtPrice ? Number(pr.compareAtPrice.amount) : null,
                compareAtFormatted: pr.compareAtPrice ? pr.compareAtPrice.formattedAmount : null
            };
        }),
        modifiers: (p.modifiers || []).map((m) => ({
            key: m.modifierRenderType === 'FREE_TEXT' ? m.freeTextSettings.key : m.key,
            title: m.freeTextSettings ? m.freeTextSettings.title : m.name,
            name: m.name,
            type: m.modifierRenderType,
            mandatory: !!m.mandatory,
            max: m.freeTextSettings ? m.freeTextSettings.maxCharCount : null,
            choices: ((m.choicesSettings && m.choicesSettings.choices) || []).map((c) => ({ key: c.key, name: c.name }))
        })),
        infoSections: (p.infoSections || []).map((s) => ({ title: s.title, html: s.plainDescription || '' })),
        breadcrumbs: ((p.breadcrumbsInfo && p.breadcrumbsInfo.breadcrumbs) || []).map((b) => ({ name: b.categoryName, slug: b.categorySlug }))
    };
}

// A product photo as {url, w, h, alt}. On the live page the image can arrive as a
// "wix:image://v1/<id>/<name>#originWidth=..&originHeight=.." string or as an object.
function photo(m) {
    const img = m.image || {};
    const alt = m.altText || img.altText || '';
    let src = typeof img === 'string' ? img : (img.url || img.id || '');
    let w = img.width, h = img.height, file = img.filename || '';
    if (src.startsWith('wix:image://v1/')) {
        const rest = src.slice('wix:image://v1/'.length);
        const q = /originWidth=(\d+)&originHeight=(\d+)/.exec(rest);
        if (q) { w = w || Number(q[1]); h = h || Number(q[2]); }
        try { file = file || decodeURIComponent((rest.split('#')[0].split('/')[1]) || ''); } catch (e) { /* odd file name: not needed */ }
        src = rest.split('/')[0];
    }
    if (src && !/^https?:/.test(src)) src = 'https://static.wixstatic.com/media/' + src;
    return { url: src, w, h, alt, file };
}
