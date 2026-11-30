# Policy pages (Terms, Privacy, Cookies, Refunds, Shipping, Safe Use) – one source for the designed page and the
# server-rendered text.
# Output: src/policies.gen.js (drawn by <kk-policy> in src/info-pages.js) and the "policy-*" entries in
# tools/seo_text.json (the Wix rich text #seoText on each policy page, for crawlers, payment providers and Google).
# Rewritten 1 Dec 2026 for Australian Consumer Law and the Privacy Act. Plain English, Australian spelling.
# Not legal advice – William to have a lawyer look over it if the business grows.
import json, os, re, html as H

UPDATED = '1 December 2026'
EMAIL = 'contact@kinkykreatures.au'
MAIL = f'<a href="mailto:{EMAIL}">{EMAIL}</a>'
PHONE = '0466 064 803'

def a(text, path): return f'<a href="{path}">{text}</a>'
def p(*t): return ''.join(f'<p>{x}</p>' for x in t)
def ul(*items): return '<ul>' + ''.join(f'<li>{i}</li>' for i in items) + '</ul>'
def box(t): return f'<div class="note">{t}</div>'

ACL = ('Our goods come with guarantees that cannot be excluded under the Australian Consumer Law. You are entitled to a '
       'replacement or refund for a major failure and compensation for any other reasonably foreseeable loss or damage. '
       'You are also entitled to have the goods repaired or replaced if the goods fail to be of acceptable quality and '
       'the failure does not amount to a major failure.')

POLICIES = {}

# ------------------------------------------------------------------------------------------------ Returns & refunds
POLICIES['refund'] = dict(
  path='/refund-policy', title='Returns & refunds', eyebrow='Policies',
  lede='Every Kreature is hand-poured to order and is an intimate product, so we can’t take change-of-mind returns. '
       'If something is wrong with your order, we’ll make it right.',
  summary=['No change-of-mind returns on intimate products', 'Faulty, damaged or wrong item? We’ll fix it', 'Your Australian Consumer Law rights always apply'],
  sections=[
   ('Your rights', box(ACL) + p(
     'Nothing in this policy limits those rights. If your Kreature is faulty, not as described, or not fit for its purpose, '
     'you can ask us for a repair, replacement or refund, depending on the problem.')),
   ('Change of mind', p(
     'For hygiene reasons, we don’t accept returns or exchanges if you simply change your mind, chose the wrong size, '
     'colour or density, or found it cheaper somewhere else. Every Kreature is made to order in the options you picked, '
     'and adult toys can’t be resold once they’ve left us.',
     'Not sure on size? Every toy page has a size table, a 3D model you can measure, and “View in your room” on your phone. '
     'If you’re still unsure, email us before you order and we’ll help you choose.')),
   ('Faulty, damaged or wrong items', p(
     f'If your order arrives damaged, has a fault, or isn’t what you ordered, email {MAIL} with your order number and a few '
     'photos. Please tell us as soon as you can – ideally within 7 days of delivery – so we can sort it out quickly. '
     'Telling us later doesn’t take away your rights under the Australian Consumer Law.',
     'Once we’ve looked at it, we’ll offer a replacement, repair or refund in line with the law. If we ask you to send the item '
     'back, we’ll pay the return postage for a genuine fault, damage or our mistake.')),
   ('What isn’t a fault', p('Every Kreature is hand-poured, so no two are exactly alike. These are part of the handmade process and aren’t faults:') + ul(
     'Small differences in colour, marbling, glitter placement or shade from the photos and screens',
     'Small differences in size or weight (a few millimetres or grams)',
     'Tiny surface marks from the pouring process that don’t affect use or safety') + p(
     'Damage caused by misuse, accidents, silicone-based lube, harsh chemicals, pets, or not following our '
     f'{a("Safe use guide", "/safe-use")} and {a("Toy Care", "/silicone-toy-care")} instructions isn’t covered either, '
     'unless the law says otherwise.')),
   ('Lost or late parcels', p(
     'If your tracking hasn’t moved for a while or your parcel is marked as delivered but you can’t find it, email us. '
     'We’ll chase it with Australia Post or DHL and, if it’s lost, send a replacement or refund once the carrier confirms it.')),
   ('Parcels returned to sender', p(
     'We don’t refund orders that are returned to us because the delivery address was wrong or incomplete, or because '
     'the parcel wasn’t collected from the post office or parcel locker in time.',
     'We’ll contact you to fix the delivery details, then send your order again once you’ve paid the redelivery cost by '
     'PayPal invoice or payment request. For orders to the USA, this includes paying the US import duty again. '
     f'See our {a("Shipping policy", "/shipping-policy")} for details.')),
   ('Cancelling an order', p(
     f'Email {MAIL} as soon as possible. If we haven’t started making your Kreature yet, we’ll cancel it and refund you in full. '
     'Once it has been poured in your chosen options or has shipped, we can’t cancel it for a change of mind.')),
   ('How refunds work', p(
     'Refunds go back to the payment method you used (card, PayPal or Afterpay), usually within 7 days of us approving them. '
     'Your bank or provider may take a few extra days to show it.',
     f'Discount codes, gift cards and review rewards aren’t redeemable for cash. If a refunded order used a gift card, '
     'we’ll put the amount back on the gift card.')),
   ('Questions', p(f'Email {MAIL} or call {PHONE}. We’re a small team in Brisbane and we reply as quickly as we can.')),
  ])

# ------------------------------------------------------------------------------------------------ Shipping
POLICIES['shipping'] = dict(
  path='/shipping-policy', title='Shipping policy', eyebrow='Policies',
  lede='Made to order in Brisbane and shipped worldwide in plain, unmarked packaging.',
  summary=['Most orders ship in 2–5 business days', 'Plain, unmarked packaging', 'Tracked delivery worldwide'],
  sections=[
   ('Making your order', p(
     'Every Kreature is poured to order. Most orders ship within 2–5 business days. If a toy takes longer, it says so on its '
     'product page. If anything holds your order up, we’ll email you with a new shipping date.')),
   ('Shipping in Australia', ul(
     '<strong>Australia Post Standard</strong> – usually 3–5 business days after it ships',
     '<strong>Australia Post Express</strong> – usually 2–3 business days after it ships') + p(
     'Shipping is quoted live at checkout for your postcode, so you only pay what it costs us to send.')),
   ('International shipping', ul(
     '<strong>Australia Post International</strong> – usually 7–15 days. Once it reaches your country it’s handed to your '
     'local postal service (USPS in the USA), and tracking updates appear on their website.',
     '<strong>DHL Express</strong> – door-to-door, usually 2–3 days to most countries') + p(
     'Delivery times are estimates from the carriers and can be longer at busy times or if customs holds a parcel.')),
   ('Discreet packaging', p(
     'Every order ships in plain, unmarked packaging. Nothing on the outside mentions Kinky Kreatures or what’s inside. '
     'The return address shows our company name, AusFlex Designs.',
     'International parcels need a customs description. Ours always reads “silicone prop” or “silicone article” – never '
     'the product name. Customs officers in your country can still open any parcel.')),
   ('Customs, duties and taxes', p(
     '<strong>USA:</strong> US import duty is already included in the prices you see, so there’s nothing extra to pay on delivery.',
     '<strong>Other countries:</strong> your country may charge import duty, taxes or handling fees. These are set by your '
     'country, not by us, and are paid by you when the parcel arrives.',
     'You’re responsible for making sure adult products can be legally imported where you live. We don’t ship to the '
     'United Arab Emirates, Saudi Arabia, India, Malaysia or Singapore.')),
   ('Wrong address or parcels not collected', p(
     'Please check your address at checkout. If you spot a mistake, email us straight away and we’ll fix it before it ships.',
     'If a parcel is returned to us because the address was wrong or incomplete, or because it wasn’t collected from the '
     'post office or parcel locker in time, <strong>we don’t refund the order and we don’t cover the cost of sending it '
     'again</strong>.',
     'When a parcel comes back to us, we’ll contact you to sort out the delivery problem. Then we’ll send you a PayPal '
     'invoice or payment request for the new postage. For orders to the USA, this also includes the US import duty, '
     'which has to be paid again on the new shipment. Once it’s paid, we send your order back out.',
     'If a parcel comes back because of a carrier mistake and the address you gave us was correct, we’ll send it again '
     f'at no cost. Lost or damaged parcels are covered in our {a("Returns & refunds policy", "/refund-policy")}.')),
   ('Age', p('Kinky Kreatures is for adults only. By ordering, you confirm you’re 18 or older, and that the person receiving the parcel is too.')),
   ('Questions', p(f'Email {MAIL} – include your order number and we’ll get back to you quickly.')),
  ])

# ------------------------------------------------------------------------------------------------ Privacy
POLICIES['privacy'] = dict(
  path='/privacy-policy', title='Privacy policy', eyebrow='Policies',
  lede='What you buy from an adult store is personal. We collect only what we need to make and send your order, '
       'we never sell it, and we keep it private.',
  summary=['We never sell or rent your details', 'Marketing only if you sign up', 'Ask us to see, fix or delete your data'],
  sections=[
   ('Who we are', p(
     f'Kinky Kreatures (ABN 67 667 180 958) is an Australian business based in Brisbane, Queensland. In this policy, “we” and “us” mean '
     f'Kinky Kreatures. You can contact us about privacy at {MAIL}.',
     'We follow the Australian Privacy Principles in the Privacy Act 1988 (Cth) in how we handle your personal information.')),
   ('What we collect', ul(
     '<strong>Order details</strong> – your name, email, phone number, delivery and billing address, and what you ordered',
     '<strong>Account details</strong> – if you create an account: your login email, saved addresses and order history',
     '<strong>Payment details</strong> – payments are handled by our payment providers. We never see or store your full card number.',
     '<strong>Messages</strong> – anything you send us by email, our contact form or social media',
     '<strong>Reviews and rewards</strong> – reviews you leave, and for review rewards, the link to your Reddit post',
     '<strong>Website use</strong> – your device, browser, approximate location and pages visited, collected by cookies '
     f'and similar tools (see our {a("Cookies policy", "/cookies-policy")})',
     '<strong>Your choices on this device</strong> – your shipping country and your 18+ confirmation, saved in your browser')),
   ('Your order history is sensitive', p(
     'What you buy from us can say something about your sex life, which the Privacy Act treats as sensitive information. '
     'We only use it to make, send and support your order, and we never share it for advertising or marketing. Our team '
     'only looks at it when they need to.')),
   ('How we use it', ul(
     'To make, ship and track your order, and to contact you about it',
     'To answer your questions and handle returns, faults and rewards',
     'To run your account and remember your choices on the website',
     'To prevent fraud and keep the website secure',
     'To understand how the website is used so we can improve it',
     'To send you news and offers – only if you signed up, and you can unsubscribe any time',
     'To meet our legal and tax obligations')),
   ('Who we share it with', p('We never sell, rent or trade your personal information. We share only what’s needed with the services that help us run the store:') + ul(
     '<strong>Wix</strong> – our website, online store, account and email platform',
     '<strong>Payment providers</strong> – Wix Payments (Visa, Mastercard and other cards), PayPal and Afterpay',
     '<strong>Carriers</strong> – Australia Post and DHL, and the customs authorities they deal with for international parcels',
     '<strong>Fera</strong> – our product review service',
     '<strong>Google and Meta</strong> – website analytics and ad measurement (see our Cookies policy)',
     '<strong>Professional advisers</strong> – such as our accountant, when needed',
     '<strong>Authorities</strong> – only when the law requires it') + p(
     'These services have their own privacy policies and must protect your information.')),
   ('Information stored overseas', p(
     'Some of these services store information outside Australia, including in the United States, Israel and the European Union. '
     'We choose well-known providers with strong security, but overseas laws may not protect information in exactly the same way.')),
   ('Marketing', p(
     'We only send marketing emails if you’ve signed up for them. Every email has an unsubscribe link, or email us and '
     'we’ll take you off the list. We never put the name of a product you bought in a subject line.')),
   ('Keeping it safe', p(
     'Your information is stored on secure, encrypted systems, and only people who need it can see it. We keep order records '
     'for as long as Australian tax law requires (usually 5 years) and delete or de-identify information we no longer need. '
     'If a data breach is likely to cause you serious harm, we’ll tell you and take steps to fix it.')),
   ('Your rights', p(
     f'You can ask to see the personal information we hold about you, correct it, or delete your account. Email {MAIL} '
     'and we’ll reply within 30 days. You can update most details yourself in your account.')),
   ('Under 18s', p('Our website is for adults only. We don’t knowingly collect information from anyone under 18. If we find we have, we delete it.')),
   ('Complaints', p(
     f'If you’re unhappy with how we’ve handled your information, email {MAIL} and we’ll respond within 30 days. If you’re '
     'still not satisfied, you can complain to the Office of the Australian Information Commissioner at '
     '<a href="https://www.oaic.gov.au" target="_blank" rel="noopener">oaic.gov.au</a>.')),
   ('Changes', p('We may update this policy. The date at the top shows when it last changed.')),
  ])

# ------------------------------------------------------------------------------------------------ Cookies
POLICIES['cookies'] = dict(
  path='/cookies-policy', title='Cookies policy', eyebrow='Policies',
  lede='How our website uses cookies and similar tools, and how you can control them.',
  summary=['Essential cookies run the store', 'Analytics help us improve', 'You control cookies in your browser'],
  sections=[
   ('What cookies are', p(
     'Cookies are small files a website saves in your browser. Similar tools, like local storage and pixels, do much the '
     'same job. We call them all “cookies” here.')),
   ('Cookies we use', ul(
     '<strong>Essential</strong> – keep your cart, checkout and login working and keep the site secure (set by Wix). The site can’t work without them.',
     '<strong>Your preferences</strong> – remember your shipping country, currency and that you’ve confirmed you’re 18+, so we don’t ask again.',
     '<strong>Analytics</strong> – Google Analytics and Wix analytics show us which pages people visit, so we can improve the site. '
     'They don’t tell us who you are.',
     '<strong>Advertising</strong> – the Meta (Facebook and Instagram) pixel and Google tags measure whether our ads work, and may '
     'be used to show our ads to people who’ve visited us. They don’t share what you bought.',
     '<strong>Reviews and referrals</strong> – Fera (product reviews) and our referral and affiliate programs use cookies to show '
     'reviews and to credit referral codes.')),
   ('Controlling cookies', p(
     'You can block or delete cookies in your browser settings, and most browsers offer a private window that clears them when '
     'you close it. Blocking essential cookies will stop the cart and checkout from working.',
     'To opt out of ad tracking, you can use your Facebook and Google ad settings, or Google’s Analytics opt-out add-on. '
     'Our website doesn’t respond to “Do Not Track” signals.')),
   ('More information', p(
     f'Read our {a("Privacy policy", "/privacy-policy")} for how we handle your personal information, or email {MAIL}.')),
  ])

# ------------------------------------------------------------------------------------------------ Safe use (new)
POLICIES['safe'] = dict(
  path='/safe-use', title='Safe use guide', eyebrow='Policies',
  lede='Fantasy toys are meant to be fun. Read this before you play, so every Kreature stays fun and safe.',
  summary=['For adults 18+', 'Water-based lube only', 'Stop if anything hurts'],
  sections=[
   ('Before every use', ul(
     'Wash your Kreature with warm water and mild soap (see our ' + a('Toy Care guide', '/silicone-toy-care') + ')',
     'Check it for cracks, tears or loose parts. Don’t use a damaged toy.',
     'Use plenty of water-based lube. Never silicone-based lube – it damages silicone.',
     'Start with a size you’re comfortable with and go slowly. You can always size up later.')),
   ('Listen to your body', p(
     'Stop straight away if you feel sharp pain, numbness, bleeding, burning or irritation. Pain is a warning, not a challenge. '
     'If symptoms don’t settle, or you think you’re hurt, see a doctor. In an emergency, call 000 (or your local emergency number).')),
   ('Anal play', ul(
     'Only use toys with a flared base or a wide base for anal play, such as our butt plugs and dildos. Never use a toy without '
     'a base, and never let a toy go all the way in.',
     'Warm up first, use lots of lube, and never force it.',
     'Wash the toy (or change the condom on it) before moving from anal to vaginal or oral use.')),
   ('Wearables: cock knots and sheaths', ul(
     'Choose the fit that matches the size guide on the product page.',
     'Wear it for no more than 20–30 minutes at a time, and never while sleeping.',
     'Take it off straight away if you feel numbness, coldness, pain, or see discolouration.',
     'Don’t use one if you have a blood circulation or bleeding condition, or take blood-thinning medication, '
     'unless your doctor says it’s OK.')),
   ('Suction cups and grinders', ul(
     'Suction cups only stick to smooth, flat, sealed surfaces like glass or tiles. Test the grip before putting weight on it.',
     'Grinding mats and gloves are for external use. Lube makes surfaces slippery, so play on a stable surface.')),
   ('Hygiene and sharing', ul(
     'Disinfect before and after sharing a toy by boiling it for 3 minutes, or use a new condom for each person.',
     'Keep your Kreatures clean, dry and stored away from children and pets.')),
   ('Health', p(
     'Kreatures are made from certified skin-safe platinum silicone and pigments. If you have sensitive skin or allergies, try a '
     'small area first. If you’re pregnant, recovering from surgery, or have a medical condition that could be affected by sexual '
     'activity, check with your doctor first. Our toys are adult products, not medical devices.')),
   ('Play responsibly', p(
     'Our products are for adults (18+) to use as described on the product page and in this guide. Don’t use them while drunk or '
     'high enough to affect your judgement, don’t modify them, and always respect your partner’s consent and limits.')),
   ('Our responsibility', box(ACL) + p(
     'We design and make every Kreature to be safe when used as intended. To the extent the law allows, we aren’t responsible '
     'for injury, loss or damage caused by using a product in a way it isn’t designed for, ignoring these instructions or '
     'the product page, using a damaged or modified product, or using it with incompatible products such as silicone-based lube. '
     'Nothing here takes away your rights under the Australian Consumer Law.',
     f'If you’ve been hurt using one of our products, please email {MAIL}. We take every report seriously and use it to make '
     'our products safer.')),
  ])

# ------------------------------------------------------------------------------------------------ Terms
POLICIES['terms'] = dict(
  path='/terms-and-conditions', title='Terms & conditions', eyebrow='Policies',
  lede='The terms for using our website and buying from Kinky Kreatures. Written in plain English – please read them before you order.',
  summary=['Adults 18+ only', 'Prices in Australian dollars', 'Australian Consumer Law always applies'],
  sections=[
   ('About these terms', p(
     'These terms apply when you use kinkykreatures.au or buy from us. “We” and “us” mean Kinky Kreatures (ABN 67 667 180 958), based in Brisbane, '
     'Queensland, Australia. By placing an order, you agree to these terms and to our '
     f'{a("Shipping", "/shipping-policy")}, {a("Returns & refunds", "/refund-policy")}, {a("Privacy", "/privacy-policy")} and '
     f'{a("Safe use", "/safe-use")} policies.')),
   ('Adults only', p(
     'Our website and products are for adults 18 and over. By using the site or ordering, you confirm you’re at least 18 and '
     'that adult products are legal where you live. We may cancel an order if we reasonably believe it was placed by, or for, '
     'someone under 18.')),
   ('Your rights under the Australian Consumer Law', box(ACL) + p(
     'Nothing in these terms excludes, restricts or changes any right or remedy you have under the Australian Consumer Law '
     'or any other law that can’t be excluded.')),
   ('Products', p(
     'Every Kreature is sculpted in-house and hand-poured to order, so each one is unique. Colours, glitter and marbling can '
     'vary from the photos, and sizes can vary by a few millimetres. We take care to describe our products accurately, and our '
     'product pages, size tables and 3D models are there to help you choose.',
     'Our products are adult toys for personal use. Use them as described on the product page and in our '
     f'{a("Safe use guide", "/safe-use")}.')),
   ('Prices and payment', p(
     'Prices are in Australian dollars (AUD) and you’re charged in AUD. Prices shown in other currencies are a guide only – your '
     'bank converts the amount at its own rate. Prices for the USA include US import duty.',
     'We accept Visa, Mastercard and other major cards, PayPal and Afterpay, as shown at checkout. Shipping is calculated at checkout.',
     'If a price is clearly wrong because of an error, we’ll contact you before we make your order, and you can choose to pay '
     'the correct price or cancel for a full refund.')),
   ('Orders', p(
     'Your order is accepted when we send your order confirmation. We may decline or cancel an order (with a full refund) if a '
     'product isn’t available, we suspect fraud, or we can’t ship to your country.',
     f'Cancellations, returns and faults are covered in our {a("Returns & refunds policy", "/refund-policy")}, and delivery in '
     f'our {a("Shipping policy", "/shipping-policy")}.')),
   ('Discount codes, gift cards and rewards', p(
     'Discount codes, referral rewards and review rewards have their own conditions, shown where you get them. Unless they say '
     'otherwise, they’re single use, can’t be combined, and have no cash value. Gift cards don’t expire and can’t be exchanged for cash.')),
   ('Reviews and your content', p(
     'If you post a review, photo or comment about us, it must be honest, your own, and legal. You let us show it on our website '
     'and social media with your first name or username. We never edit a review to change its meaning, and we never hide a review '
     'because it’s negative.')),
   ('Our designs', p(
     'Our Kreature designs, sculpts, names, photos, 3D models and website content belong to Kinky Kreatures. Please don’t copy, '
     'cast, scan, mould or resell them, or use our content without written permission.')),
   ('Using our website', p(
     'Please don’t misuse the website – for example, by trying to break its security, scraping it, or using it for anything unlawful. '
     'We do our best to keep the site running and accurate, but it may sometimes be unavailable or contain errors.')),
   ('Liability', p(
     'To the extent the law allows, we aren’t liable for indirect or consequential loss, or for loss caused by using a product in '
     'a way it isn’t designed for, ignoring our instructions, or using a damaged or modified product. If our goods fail a consumer '
     'guarantee and they aren’t of a kind ordinarily acquired for personal, domestic or household use, our liability is limited to '
     'replacing or repairing them, or refunding the price. Nothing in these terms limits your rights under the Australian Consumer Law.')),
   ('Law and disputes', p(
     f'These terms are governed by the laws of Queensland, Australia. If something goes wrong, please email {MAIL} first – '
     'most problems are sorted quickly. You can also contact the Office of Fair Trading in your state.')),
   ('Changes to these terms', p(
     'We may update these terms from time to time. The terms in place when you ordered apply to that order.')),
   ('Contact', p(f'Email {MAIL} or call {PHONE}.')),
  ])

ORDER = ['terms', 'privacy', 'refund', 'shipping', 'safe', 'cookies']
for k in POLICIES: POLICIES[k]['updated'] = UPDATED

# ---------------------------------------------------------------- output
root = os.path.join(os.path.dirname(__file__), '..')
js = ('// Generated by tools/policies.py – edit that file, not this one.\n'
      'export const POLICY_ORDER = ' + json.dumps(ORDER) + ';\n'
      'export const POLICIES = ' + json.dumps({k: {**v, 'sections': [{'h': h, 'html': b} for h, b in v['sections']]} for k, v in POLICIES.items()}, ensure_ascii=False, indent=0) + ';\n')
open(os.path.join(root, 'src', 'policies.gen.js'), 'w').write(js)

# Server-rendered text for the Wix rich text element (#seoText): Wix rich text classes, absolute links.
SITE = 'https://www.kinkykreatures.au'
def to_rich(h):
  h = re.sub(r'<div class="note">(.*?)</div>', r'<p>\1</p>', h)
  h = re.sub(r'href="/', f'href="{SITE}/', h)
  h = h.replace('<p>', '<p class="font_8">')
  h = re.sub(r'<ul>', '<ul class="font_8">', h)
  h = re.sub(r'<li>(.*?)</li>', r'<li><p class="font_8">\1</p></li>', h)
  return h
seo_path = os.path.join(os.path.dirname(__file__), 'seo_text.json')
seo = json.load(open(seo_path))
for k, v in POLICIES.items():
  out = f'<h1 class="font_0">{H.escape(v["title"])}</h1><p class="font_8">Last updated {UPDATED}. {v["lede"]}</p>'
  for h, b in v['sections']: out += f'<h2 class="font_2">{H.escape(h)}</h2>' + to_rich(b)
  seo['policy-' + k] = out
json.dump(seo, open(seo_path, 'w'), ensure_ascii=False)
print({k: len(seo['policy-' + k]) for k in POLICIES})
