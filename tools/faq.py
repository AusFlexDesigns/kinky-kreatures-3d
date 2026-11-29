# Home page FAQ (William, 29 Nov: many more questions, for customers and for search/AI answers).
# Facts come from the site's own pages: Toy Care, Body Safe, Shipping Policy, Refund Policy, Why Kinky Kreatures.
S = 'https://www.kinkykreatures.au/'
def a(path, text): return f'<a href="{S}{path}">{text}</a>'

FAQ = [
 ('toys', 'The toys', [
  ('Are these toys really made in Australia?', "Yes. Every Kinky Kreatures toy is designed and hand-poured locally in Brisbane, Queensland. We're 100% Australian Made and Owned Certified – look for the green kangaroo across the site – and the only Australian Made adult toy company in Australia."),
  ('What is a fantasy toy, and why do people love them?', "A fantasy toy is sculpted after creatures from myth and imagination – dragons, tentacles, wolves, unicorns – instead of realistic anatomy. People love the shapes and textures you can't get anywhere else, like ridges, scales, knots and flared tips, plus bold colours and the fun of playing out a fantasy. Many are works of art you'd happily leave on a shelf."),
  ('What makes a Kreature different?', "Every Kreature is designed in-house, sculpted in fine detail and poured to order in Brisbane. You choose the colour, size and density, and on many toys the base too, so it's made the way you want it. Every toy with a 3D model can also be spun, measured and seen at real size in your room before you buy."),
  ('How are you different from Bad Dragon?', "We're a Brisbane indie maker, priced in AUD, so Aussie and Kiwi buyers skip big international shipping, exchange rates and customs delays. Our range is tighter and our pours are fast – most orders ship in 2–5 business days. And every toy has 3D and AR sizing, so you can see its true size before you buy."),
  ('Can I choose the colours?', "Yes. Pick up to two colours or glitters for every toy, including fluorescent colours and UV pigments that glow under blacklight. Or leave it blank and we'll choose a stunning combo for you."),
  ('What’s the difference between soft and ultra soft?', "Every Kreature is poured in your choice of density. Soft holds its shape with a firmer feel. Ultra soft has more squish and flex. Pick it on the toy's product page."),
  ('Which bases can I choose?', "It depends on the toy. Many Kreatures come with a choice of base, such as a suction cup or a flat base. The options for each toy are on its product page."),
  ('Can I vote for the next Kreature?', "Yes. Tell us on social media or vote on the website for the Kreatures you want to see next – we really do read it."),
 ]),
 ('size', 'Size & AR', [
  ('How do I pick the right size?', "Every toy page has a 3D model you can spin, measure with a ring gauge, and compare with a soda or Monster can. Tap “View in your room” to see it at real size on your phone, and check the size table for exact lengths and diameters."),
  ('Can I see a toy at real size before I buy?', "Yes. On your phone, pick a Kreature in the “See it in your room first” section above and tap View in your room – it appears through your camera at its true size. Each toy's product page lets you view every size it comes in."),
  ('Does AR work on my phone?', "Most phones from the last few years can do it: iPhones open the toy in Apple's AR Quick Look, and Android phones use Google's AR viewer. Some older phones can't show AR, but the 3D model and size table still work everywhere."),
  ('I’m new to fantasy toys. Where should I start?', "Start with a smaller size and compare it with something you already own, or with the soda can in our size chart. Go slow, use plenty of water-based lube, and size up later once you know what you like."),
 ]),
 ('safe', 'Body safe', [
  ('What are the toys made of? Are they vegan?', "100% platinum-cured, body-safe silicone. It contains no animal products or by-products, so every Kreature is vegan-friendly."),
  ('Which silicone and pigments do you use?', "Every Kreature is moulded in Smooth-On skin-safe certified platinum silicone, and coloured with Smooth-On Silc Pig pigments, makeup-grade skin-safe mica powders and extra-fine glitter. The certification documents are on our " + a('body-safe-certified', 'Body Safe page') + '.'),
  ('What does body safe actually mean?', "A body-safe toy is made from materials tested and certified for skin contact: non-toxic, non-allergenic and free of harmful chemicals such as phthalates. Many cheap toys sold on big marketplaces have no certification or lab testing at all."),
  ('Why does platinum-cured silicone matter?', "Platinum-cured silicone cures with a catalyst that leaves fewer by-products, so it's cleaner and less likely to irritate skin than other silicones. But not every platinum silicone is certified skin safe, which is why we only use certified materials."),
  ('Do Kreatures have a smell or taste?', "No. Our Kreatures have no perceivable smell or taste. A strong or unpleasant smell on any toy can be a sign of harmful chemicals or additives."),
 ]),
 ('care', 'Toy care', [
  ('How do I clean my Kreature?', "Wash it before and after every use with warm water and mild soap, then dry it thoroughly with a soft, clean towel. Avoid harsh chemicals like alcohol, which can damage the surface. Our " + a('silicone-toy-care', 'Toy Care page') + " has the full guide."),
  ('Can I boil or disinfect my toy?', "Yes. After washing it, submerge your Kreature in boiling water for 3 minutes to disinfect it. It's a good idea before and after sharing a toy with a partner."),
  ('Which lube should I use?', "Always a water-based lube. Silicone-based lubes can damage silicone toys and make them break down over time."),
  ('How should I store my Kreatures?', "Somewhere cool and dry – not in a plastic bag or airtight box, which can trap moisture and grow mould. Kreatures can be stored touching each other, and they're UV stable, so sunlight won't discolour them. Keep them away from other brands' toys, as lower-quality silicone can melt onto them."),
  ('What if my toy gets a nick or tear?', "Check your Kreatures regularly for wear. If you find a crack or tear, stop using that toy, as damaged silicone can cause discomfort or injury."),
 ]),
 ('ship', 'Shipping & orders', [
  ('How is my order packaged?', "In plain, unmarked packaging with a discreet sender name – nothing on the box mentions Kinky Kreatures or what's inside. One note for overseas orders: Australia Post's international labels show the product name in small print for customs. DHL Express is fully discreet."),
  ('How long until my order ships?', "Every Kreature is poured to order, and most orders ship in 2–5 business days. If a toy takes longer, it says so on its product page. In Australia, standard delivery with Australia Post takes about 3–5 business days and express about 2–3."),
  ('Do you ship internationally?', "Yes, worldwide. Australia Post international usually takes 7–15 days, and DHL Express door-to-door delivery usually arrives in 2–3 days. Shipping is quoted live at checkout, so you only pay the actual cost. See our " + a('shipping-policy', 'Shipping Policy') + '.'),
  ('What currency are your prices in?', "Australian dollars. Choose your country with the ship-to button at the top of the page and we'll show prices in your own currency. You're always charged in AUD at checkout."),
  ('Can I pay in instalments?', "Yes. Pay in 4 interest-free payments with Afterpay or PayPal at checkout."),
  ('Can I return a toy?', "For hygiene reasons we can't take back or exchange adult toys. If yours arrives damaged or faulty, email us within 7 days with a photo and we'll make it right. See our " + a('refund-policy', 'Refund Policy') + '.'),
  ('Do I need to be 18 to order?', "Yes. Kinky Kreatures is for adults 18 and over, and placing an order confirms you are at least 18."),
  ('Do you sell gift cards?', "Yes – " + a('gift-card', 'Kinky Kreatures gift cards') + " let them pick their own Kreature, colours and size."),
 ]),
]
