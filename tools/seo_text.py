# Server-rendered text for pages whose design is drawn by a custom element (JavaScript).
# Search engines and AI crawlers that don't run JavaScript read this text instead. The page code (Velo)
# collapses it in visitors' browsers, so people only ever see the designed page. Same facts as the design.
# Output: tools/seo_text.json -> {page: html} for Wix rich text elements (nickname seoText).
import json, re, html as H, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from faq import FAQ

def esc(t): return H.escape(t, quote=False)
def plain(t): return re.sub(r'<[^>]+>', '', t)
def h1(t): return f'<h1 class="font_0">{esc(t)}</h1>'
def h2(t): return f'<h2 class="font_2">{esc(t)}</h2>'
def h3(t): return f'<h3 class="font_4">{esc(t)}</h3>'
def p(t): return f'<p class="font_8">{esc(t)}</p>'
def ul(items): return '<ul class="font_8">' + ''.join(f'<li><p class="font_8">{esc(i)}</p></li>' for i in items) + '</ul>'
SITE = 'https://www.kinkykreatures.au'
def a(t, href): return f'<a href="{SITE}{href}">{esc(t)}</a>'
# list of (link text, path, rest of the line)
def ula(items): return '<ul class="font_8">' + ''.join(f'<li><p class="font_8">{a(t, h)}{esc(r)}</p></li>' for t, h, r in items) + '</ul>'

home = [
 h1('Kinky Kreatures – hand-poured fantasy adult toys, made in Brisbane, Australia'),
 p('Meet your next Kreature. Dragons, tentacles, wolves and unicorns – sculpted in-house, poured in body-safe platinum silicone and made to order in the colours you choose. Platinum-cured silicone, vegan, ships in 2–5 business days, with 3D and AR on every toy.'),
 h2('Shop by type'),
 ula([('Fantasy dildos', '/fantasy-dildos', ' – dragons, tentacles, wolves and unicorns'),
      ('Fantasy masturbators', '/fantasy-masturbators', ''),
      ('Wearable cock knots', '/fantasy-cock-knots', ''),
      ('Wearable sheaths', '/sheaths', ''),
      ('Grinding mats and pads', '/fantasy-grinding-matts', ''),
      ('Grinder gloves', '/fantasy-grinder-gloves', ''),
      ('Fantasy butt plugs', '/fantasy-butt-plugs', ''),
      ('Household objects', '/objects', ' – soda and Monster can toys'),
      ('Shop every Kreature', '/shop-kinky-kreatures', '')]),
 h2("This month's favourites"),
 ula([('Cock Knots', '/fantasy-cock-knots', ' – slip it on for a thrilling, canine-style knot. Six designs, two fits.'),
      ('Cyber Tech', '/product-page/cybertech-syndicatecollection', ' – three cyberpunk pieces in the Syndicate Collection.'),
      ('Tiamat', '/product-page/tiamat-dragon-goddess-masturbator', ' – the five-headed dragon queen, as a hand-held masturbator.'),
      ('Sole and Duo Sole', '/product-page/foot-fetish-sole', ' – for the love of feet, toes, heels and arches.'),
      ('Soda Toys', '/product-page/coke-monster-soda-can', ' – soda or Monster can, in silicone.')]),
 h2('Every Kreature, to scale'),
 p('Every Kreature is shown at the same scale next to a 375 ml soda can, using real outlines from our 3D files. Each product page has the exact length, width and diameters for every size.'),
 h2('Pour it your way'),
 p("Pick up to two colours or glitters for every toy – or leave it blank and we'll choose a stunning combo for you. Then choose your density: soft, or ultra soft."),
 h2('See it in your room first'),
 p('Fantasy toys are hard to judge from photos, so every Kreature opens in your room at its real size with augmented reality – on the bed, the desk, in your hand.'),
 h2('Sculpted, poured and finished in Brisbane'),
 p("Kinky Kreatures is an indie fantasy toy maker in Brisbane, Queensland, and Australia's only Australian Made Certified adult toy company. Every Kreature is designed in-house and hand-poured to order – a safe, inclusive space for our LGBTQ+ and kinky community to explore."),
 ul(['Australian Made and Owned – certified. Prices in AUD, no import fees.',
     'Platinum silicone – 100% platinum-cured, body-safe and vegan.',
     'Fast pours – made to order and shipped in 2–5 business days.',
     'Discreet – plain, unmarked packaging with a discreet sender name.']),
 p('Loved by 97 Kreature keepers – rated 4.9 out of 5.'),
 h2('Questions, answered'),
]
for _k, label, qs in FAQ:
    home.append(h3(label))
    for q, a_ in qs:
        home.append(p(q)); home.append(p(plain(a_)))
home.append(p('Still stuck? Email contact@kinkykreatures.au and a real human in Brisbane will get back to you.'))
home.append(h2('More from Kinky Kreatures'))
home.append(ula([('Silicone toy care', '/silicone-toy-care', ' – cleaning, storage and lube'),
                 ('Body safe certified silicone', '/body-safe-certified', ''),
                 ('Why Kinky Kreatures', '/why-kinky-kreatures', ''),
                 ('Gift cards', '/gift-card', ''),
                 ('Fantasy sex blog', '/blog', ' – new drops, news and guides'),
                 ('Shipping policy', '/shipping-policy', ''),
                 ('Contact us', '/contact-us', '')]))

CARE = [
 ('Cleaning', 'Wash your Kreature before and after every use with warm water and a mild soap. Skip harsh chemicals like alcohol or bleach – they can damage the surface of the silicone.'),
 ('Drying', 'Dry it thoroughly with a soft, clean towel, or let it air-dry. Make sure all the moisture is gone so bacteria can’t grow.'),
 ('Disinfecting', 'Sharing with a partner? Disinfect before and after. Wash it with mild soap and water, then submerge it in boiling water for 3 minutes. Our platinum silicone handles the heat.'),
 ('Lubricants', 'Always use a water-based lube. Silicone-based lubes can damage silicone toys and make them break down over time.'),
 ('Storage', 'Keep your Kreatures somewhere cool and dry – not in a plastic bag or airtight box, which traps moisture and can grow mould. They’re UV stable, so sunlight won’t discolour them, and they can be stored touching each other without bonding. Keep them away from other brands’ toys – lower-quality silicone can melt onto them.'),
 ('Inspect', 'Check your Kreatures regularly for wear. If you find a crack or tear, stop using that toy, as damaged silicone can cause discomfort or injury.'),
]
care = [h1('Silicone toy care'),
 p('Every Kreature is hand-poured in body-safe platinum silicone. Look after it properly and it will stay in excellent condition for years. Here’s everything you need to know: warm water and mild soap, boil for 3 minutes to disinfect, and use water-based lube only.')]
for t, d in CARE: care += [h2(t), p(d)]
care += [h2('Do'), ul(['Warm water and mild soap, before and after use', 'Dry thoroughly with a clean towel', 'Boil for 3 minutes to disinfect', 'Water-based lube only', 'Store somewhere cool and dry']),
         h2('Don’t'), ul(['Alcohol, bleach or other harsh chemicals', 'Silicone-based lube', 'Plastic bags or airtight boxes', 'Storing them touching other brands’ toys', 'Using a toy that’s cracked or torn'])]

WHY = [
 ('Make it yours', 'Choose the colour, size, density and base. Our toys are some of the most customisable you’ll find, so you get the Kreature that’s right for you.'),
 ('See it in 3D and AR', 'Spin every Kreature in 3D and see it in your own room with augmented reality before you buy.'),
 ('Certified body safe', 'Every Kreature is 100% platinum-cured silicone, certified skin safe and vegan.'),
 ('Detail you can feel', 'Premium quality and some of the most detailed adult toys on the market – sculpted in-house and hand-poured to order.'),
 ('Made by people who get it', 'Kinky Kreatures is run by people who understand and enjoy fantasy kink. Every Kreature is made for our community, by our community.'),
 ('You choose what’s next', 'Vote on our website or tell us on social media which Kreatures you want to see next.'),
 ('Discreet, reliable shipping', 'Plain, unmarked packaging, sent with Australia Post and DHL. Eco-friendly packaging wherever we can, with strict hygiene standards.'),
 ('Australian Made and Owned', 'Approved Australian Made, and made in Brisbane, Queensland. Prices are in AUD with no import fees for Aussies – and we ship worldwide.'),
 ('Real help, fast', 'Quick replies, honest advice and a smooth checkout, so you can buy with confidence.'),
]
why = [h1('Why Kinky Kreatures?'),
 p('We’re an indie fantasy toy maker in Brisbane, Queensland, and Australia’s only Australian Made Certified adult toy company. Every Kreature is designed in-house and hand-poured to order – cute, fun and playful enough to sit on any bedroom shelf, and only recognisable to those already in the community.'),
 p('4.9 stars from 97 reviews. Made to order and shipped in 2–5 days. 100% platinum silicone, body safe. Discreet shipping worldwide.'),
 h2('Nine reasons our community chooses us')]
for t, d in WHY: why += [h3(t), p(d)]

blog = [h1('Fantasy sex blog'),
 p('New Kreature drops, collection launches and everything you need to know about fantasy silicone toys – straight from our Brisbane workshop.')]

out = {k: ''.join(v) for k, v in {'home': home, 'care': care, 'why': why, 'blog': blog}.items()}
json.dump(out, open(os.path.join(os.path.dirname(__file__), 'seo_text.json'), 'w'), ensure_ascii=False)
# The home page code sets this HTML itself (server-side), so links come through exactly; the editor copy is only a fallback.
hp = os.path.join(os.path.dirname(__file__), '..', 'velo', 'pages', 'home.js')
src = open(hp).read()
line = 'const SEO_HTML = ' + json.dumps(out['home'], ensure_ascii=False) + ';'
src = re.sub(r'^const SEO_HTML = .*;$', lambda m: line, src, flags=re.M)
open(hp, 'w').write(src)
print({k: len(v) for k, v in out.items()})
