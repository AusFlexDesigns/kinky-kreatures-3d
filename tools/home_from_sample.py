"""Build src/home-page.gen.js from design/home-sample.html (the approved home page sample).
The sample's <main> markup, its CSS (scoped under kk-home[part=page]) and its script are carried over as they are;
only file paths change (img/ -> assets/home/img/, sil/ -> assets/home/sil/, img/kreatures/ -> assets/kreatures/, models -> hosted models)."""
import json, re, sys
src = open(sys.argv[1] if len(sys.argv) > 1 else 'design/home-sample.html', encoding='utf-8').read()
css = re.search(r'<style>(.*?)</style>', src, re.S).group(1)
main = re.search(r'<main id="top">(.*?)</main>', src, re.S).group(1)
script = re.search(r'<script>\s*\{(.*)\}\s*</script>', src, re.S).group(1)
P = 'kk-home[part="page"]'

def scope_sel(sel):
    sel = sel.strip()
    if not sel: return sel
    if sel in (':root', 'html', 'body'): return P
    if re.match(r'^(html|body)\b', sel): return P + sel[4:] if sel.startswith('body') else P + sel[4:]
    return P + ' ' + sel

def scope(css):
    out, i, n = [], 0, len(css)
    while i < n:
        j = css.find('{', i)
        if j < 0: out.append(css[i:]); break
        head = css[i:j]
        # find matching brace
        depth, k = 1, j + 1
        while k < n and depth:
            if css[k] == '{': depth += 1
            elif css[k] == '}': depth -= 1
            k += 1
        body = css[j + 1:k - 1]
        h = re.sub(r'/\*.*?\*/', '', head, flags=re.S).strip()
        if h.startswith('@media') or h.startswith('@supports'):
            out.append(h + '{' + scope(body) + '}')
        elif h.startswith('@'):
            out.append(h + '{' + body + '}')
        else:
            if h == 'html': body = re.sub(r'scroll-padding-top:[^;}]*;?', '', body)
            out.append(','.join(scope_sel(s) for s in h.split(',')) + '{' + body + '}')
        i = k
    return '\n'.join(out)

css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
# phone tweaks William asked for: smaller FAQ questions and answers
css += '\n.score .big{flex:none}.score>span:last-child{min-width:0}'
css += '\n@media (max-width:760px){.score{gap:12px}.score .big{font-size:44px}'
css += '}'
css += '\n@media (max-width:760px){summary{font-size:14px;padding:13px 2px;gap:12px}summary::after{width:26px;height:26px;font-size:16px}details p{font-size:14px;margin:0 2px 14px}}'
scoped = scope(css) + '\n' + P + '{display:block;width:100%;position:relative}\n' + P + ' [id]{scroll-margin-top:110px}\n'

# ---- changes William asked for after approving the sample ----
SITE = 'https://www.kinkykreatures.au/'
SHOP_PAGE = SITE + 'shop-kinky-kreatures'
CAT_PAGES = {'dildos': 'fantasy-dildos', 'masturbators': 'fantasy-masturbators', 'cock-knots': 'fantasy-cock-knots', 'sheaths': 'sheaths',
             'grinders': 'fantasy-grinding-matts', 'butt-plugs': 'fantasy-butt-plugs', 'grinder-gloves': 'fantasy-grinder-gloves',
             'objects': 'objects', 'merch': 'kreature-merch'}
# 1. The "Every Kreature" bestiary grid is not on the home page (it becomes the shop page design); links that pointed at it go to the shop.
main, n = re.subn(r'<section class="band" id="bestiary".*?</section>\s*', '', main, count=1, flags=re.S); assert n == 1, 'bestiary section not found'
main = main.replace('href="#bestiary"', 'href="' + SHOP_PAGE + '"')
start = script.index('const FILTERS = '); end = script.index("drawGrid('all');") + len("drawGrid('all');")
script = script[:start] + script[end:]
script, n = re.subn(r"\narches\.addEventListener\('click', \(e\) => \{ const a = e\.target\.closest\('\[data-cat\]'\).*?\n", '\n', script, count=1); assert n == 1, 'arches filter handler not found'
script = script.replace('`<a class="arch" href="#bestiary" data-cat="${k}">', '`<a class="arch" href="${CAT_PAGES[k] || SHOP_PAGE}" data-cat="${k}">')
assert 'CAT_PAGES[k]' in script, 'arch links not patched'
script = 'const SHOP_PAGE = ' + json.dumps(SHOP_PAGE) + ';\nconst CAT_PAGES = ' + json.dumps({k: SITE + v for k, v in CAT_PAGES.items()}) + ';\n' + script
assert 'fwrap' not in script and "getElementById('grid')" not in script and '#bestiary' not in main + script, 'bestiary leftovers'

# 2. Hero 3D picker (William, 29 Nov): no colour/swirl pour, toys shown in the standard purple like the product pages,
#    every Kreature with a 3D model listed as plain name buttons (no character icons), and a "Choose this Kreature" button.
MODEL_OF = json.load(open('/home/claude/kinky-kreatures-models/models/index.json'))['products'] if __import__('os').path.exists('/home/claude/kinky-kreatures-models/models/index.json') else json.load(open('tools/model-index.json'))['products']
main, n = re.subn(r' colour="#4B2BB8" colour2="#FF5FA2"', '', main); assert n == 1, 'hero viewer colours not found'
main, n = re.subn(r'<br><a class="link" id="npLink"[^>]*>[^<]*</a>', '', main); assert n == 1, 'nameplate link not found'
main, n = re.subn(r'\s*<div class="prow"><span class="plabel" id="lc1">.*?Surprise me</button></div></div>',
                  '\n        <div class="prow choose"><a class="btn" id="npChoose" href="https://www.kinkykreatures.au/product-page/kraken-the-tentacle">Choose this Kreature →</a></div>', main, flags=re.S)
assert n == 1, 'colour rows not found'
main = main.replace('>Try a pour in 3D</a>', '>Spin every Kreature in 3D</a>')
script, n = re.subn(r"const SOLID = \[.*?\n", '', script, count=1); assert n == 1
script, n = re.subn(r"const SWIRL = \[.*?\n", '', script, count=1); assert n == 1
start = script.index('const sw = (id, list'); end = script.index("pick.addEventListener('click', (e) => { const b = e.target.closest('[data-h]')")
script = script[:start] + script[end:]
script = script.replace("const l = document.getElementById('npLink'); l.href = SHOP + h[4]; l.textContent = `Shop ${h[1]} →`; setStChar(h[4]); });\npourTxt();",
                        "document.getElementById('npChoose').href = SHOP + h[4]; setStChar(h[4]); });")
assert 'npChoose' in script and 'pourTxt' not in script and 'SOLID' not in script, 'hero colour code not removed'
# William: a different Kreature greets each visit (random, never the same one twice in a row for that visitor)
script = script.replace("document.getElementById('npChoose').href = SHOP + h[4]; setStChar(h[4]); });",
                        "document.getElementById('npChoose').href = SHOP + h[4]; setStChar(h[4]); });\n"
                        "{ let last = ''; try { last = localStorage.getItem('kkHero') || ''; } catch (e) {}\n"
                        "  const pool = HERO.map((h, i) => i).filter((i) => HERO[i][4] !== last), i = pool[Math.floor(Math.random() * pool.length)];\n"
                        "  try { localStorage.setItem('kkHero', HERO[i][4]); } catch (e) {}\n"
                        "  const b = pick.querySelector(`[data-h=\"${i}\"]`); if (b) { b.click(); pick.scrollLeft = Math.max(0, b.getBoundingClientRect().left - pick.getBoundingClientRect().left + pick.scrollLeft - (pick.clientWidth - b.offsetWidth) / 2); } }", 1)
assert "kkHero" in script, 'random hero not added'
script, n = re.subn(r"\$\{charSrc\(h\[4\]\) \? `<img class=\"ci\"[^`]*` : ''\}", '', script); assert n == 1, 'chip icons not removed'
# every product in the grid list that has a 3D model, in the same order
plist = re.findall(r"\['([a-z0-9-]+)', '([^']+)', '([^']*)', (\d+), '[^']*', \[[^\]]*\], 1\]", script)
hero = []
for slug, name, sub, price in plist:
    m = MODEL_OF.get(slug)
    if not m: continue
    label = sub if name == 'Tentacle' else name
    hero.append([m, label, sub if name != 'Tentacle' else 'Tentacle', int(price), slug])
assert len(hero) >= 18, f'only {len(hero)} 3D Kreatures found'
# William: Kaden goes last in the picker
hero = [h for h in hero if h[4] != 'kaden-the-dragon-tail'] + [h for h in hero if h[4] == 'kaden-the-dragon-tail']
assert hero[-1][4] == 'kaden-the-dragon-tail'
script, n = re.subn(r"const HERO = \[.*?\]\];", 'const HERO = ' + json.dumps(hero) + ';', script, count=1, flags=re.S); assert n == 1, 'HERO list not found'
scoped += '\n' + P + ' .panel .prow.choose{display:block;padding-top:6px}' + P + ' .panel .prow.choose .btn{display:flex;width:100%}' + '@media (max-width:560px){' + P + ' .panel .prow.choose .btn{font-size:13px;padding:0 12px;white-space:nowrap;min-height:46px}}'

# 3. Prices follow the visitor's shipping country/currency (kk-home localises every [data-aud] amount).
main = re.sub(r'>([^<]*)<', lambda m: '>' + re.sub(r'\$(\d+(?:\.\d\d)?)', r'<span data-aud="\1">$\1</span>', m.group(1)) + '<', main)
script, n = re.subn(r"document\.getElementById\('npSub'\)\.textContent = `\$\{h\[2\]\} · from \$\$\{h\[3\]\}`;",
                    "document.getElementById('npSub').innerHTML = `${esc(h[2])} · from <span data-aud=\"${h[3]}\">$${h[3]}</span>`; if (window.__kkLocalise) window.__kkLocalise();", script)
assert n == 1, 'hero price line not found'

# 4. No Kreature character drawing on the 3D stage (William, 29 Nov).
main, n = re.subn(r'\s*<img class="stchar" id="stChar"[^>]*>', '', main); assert n == 1, 'stage character not found'
script, n = re.subn(r"const stChar = document\.getElementById\('stChar'\);\nconst setStChar = .*?\n", "const setStChar = () => {};\n", script); assert n == 1, 'stage character code not found'
# 5. This Month's Favourites: full-resolution photos from the site's Wix media (the sample's copies were small).
WIX = 'https://static.wixstatic.com/media/{0}/v1/fill/w_{2},h_{3},al_c,q_85/{1}.webp'  # cropped to each card's shape at 2x its desktop size
SIZE = {'b-cock-knots': (1520, 836), 'b-cyber': (760, 836), 'b-tiamat': (760, 480), 'b-sole': (760, 480)}
BENTO = {'b-cock-knots': '50feb9_4fc74d1b72f346009d69634495835724~mv2.jpg', 'b-cyber': '50feb9_764e10421d8b450aba402aa0aeccade4~mv2.jpg',
         'b-tiamat': '50feb9_950053525fb34c11a565df0cca2cb818~mv2.jpg', 'b-sole': '50feb9_cf07f121ad804ab98281b1f949d86213~mv2.jpg'}
# Tiamat: cropped in on the toy so it fills more of the card, sitting right of the text (William, 29 Nov).
BENTO['b-tiamat'] = BENTO['b-tiamat'] + '/v1/crop/x_1823,y_110,w_1266,h_800'
# Sole & Duo Sole: feet moved right of the title (William, 29 Nov)
BENTO['b-sole'] = BENTO['b-sole'] + '/v1/crop/x_1763,y_0,w_2554,h_1613'
for name, mid in BENTO.items():
    url = WIX.format(mid, name, *SIZE[name])
    if '/v1/crop/' in mid: url = url.replace('/v1/fill/', '/fill/')
    main, n = re.subn(r'src="img/' + name + r'\.webp"', 'src="' + url + '"', main); assert n == 1, name

# 5b. Cock Knots card: new studio render of all six knots (William, 1 Dec). Wider screens get a wide version with the knots on
#     the right and the dark background extended under the title; phones (one narrow column) get the square render.
KNOTS_SQ = 'https://static.wixstatic.com/media/50feb9_0cb8e0684a7740febaf803ec6d40738c~mv2.jpg/v1/crop/x_70,y_200,w_1030,h_840/fill/w_824,h_672,al_c,q_85/b-cock-knots-square.webp'  # cropped in on the knots (1 Dec)
main, n = re.subn(r'(<img class="bg" src="[^"]*b-cock-knots\.webp" alt="[^"]*" loading="lazy">)',
                  r'\1\n        <img class="bg sq" src="' + KNOTS_SQ + '" alt="" loading="lazy">', main); assert n == 1, 'knots img'
scoped += ('\n' + P + ' .t-knots>img.bg{object-position:100% 50%}' + P + ' .t-knots>img.sq{display:none}'
           + '@media (max-width:600px){' + P + ' .t-knots>img.bg:not(.sq){display:none}' + P + ' .t-knots>img.sq{display:block}}')

# 6. Cyber Tech: the trio photo from Wix media (no name labels), bigger in the card. Soda Toys: the red and green cans
#    photo used on the product page, on the right of the card (William, 29 Nov).
CYBER_FG = 'https://static.wixstatic.com/media/50feb9_93714c451d9343c7ae2d872c82137f20~mv2.png/v1/fit/w_800,h_700,q_85/cyber-tech-trio.webp'
main, n = re.subn(r'<img class="fg" src="img/p-cybertech-syndicatecollection\.webp"', '<img class="fg" src="' + CYBER_FG + '"', main); assert n == 1, 'cyber fg'
SODA_FG = 'https://static.wixstatic.com/media/50feb9_4c0bc7b08b2741e1a90f45971e02d4fe~mv2.png/v1/crop/x_170,y_40,w_660,h_920/fit/w_440,h_614,q_85/soda-cans.webp'
# (Soda Toys tile taken out of This Month's Favourites to make room for Komet, 5 Dec)
scoped += ('\n' + P + ' .t-cyber .fg{top:3%;height:64%;clip-path:none}'
           + P + ' .t-soda{background:radial-gradient(circle at 78% 40%,#3a1626 0,#160f1d 55%,#0c0a10 100%)}'
           + P + ' .t-soda .fg{position:absolute;right:6%;top:8%;height:84%;width:auto;max-width:none;z-index:-1;filter:drop-shadow(0 18px 22px #000);transition:transform .5s}'
           + P + ' .t-soda:hover .fg{transform:scale(1.04)}'
           + P + ' .t-soda p{max-width:26ch}'
           + P + ' .t-cyber:hover .fg{transform:translateX(-50%) scale(1.03)}'
           + '@media (max-width:980px){' + P + ' .t-komet .fg{right:-5%;top:-6%;height:100%}' + P + ' .t-komet p{max-width:15ch}}')
# 7. Less dead space between This Month's Favourites and the size chart (the bestiary used to sit between them).
main, n = re.subn(r'<section class="band scale" id="scale"', '<section class="band scale" id="scale" style="padding-top:24px"', main); assert n == 1, 'scale band'

# 8. Augmented reality section (William, 29 Nov): a working AR picker instead of the explainer picture. A phone shows the
#    chosen Kreature in 3D (standard purple), every 3D Kreature is listed to pick from, and "View ... in your room" opens it
#    in AR on a phone. On a computer, a QR code opens the same Kreature on the visitor's phone.
CUBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l8 4.5v9L12 20l-8-4.5v-9z"/><path d="M12 11l8-4.5M12 11v9M12 11L4 6.5"/></svg>'
main, n = re.subn(r'<section class="band" style="background:#0d0820" aria-labelledby="ha">', '<section class="band" id="see-it" style="background:#0d0820" aria-labelledby="ha">', main); assert n == 1, 'AR section'
main, n = re.subn(r'<img class="phone" src="img/ar-icon\.webp"[^>]*>',
    '<div class="arstage"><div class="arphone"><div class="arview" id="arView" aria-hidden="true"></div><b id="arLen">TRUE SIZE</b></div>'
    '<div class="arqr"><div class="qr" id="arQr"></div><p>On a computer? Scan to open it on your phone.</p></div></div>', main); assert n == 1, 'AR picture'
main, n = re.subn(r'<p class="lede">Fantasy toys are hard to judge from photos\..*?</ol>',
    '<p class="lede">Fantasy toys are hard to judge from photos. Pick a Kreature, tap View in your room, and it appears through your phone\'s camera at its real size – on the bed, the desk, in your hand.</p>'
    '<div class="arsel"><p>You\'ll see in AR: <strong id="arWhat">Kraken</strong><span id="arDims"></span></p>'
    '<div class="archips" id="arChips" role="group" aria-label="Kreature to view in your room"></div></div>'
    '<button class="argo" id="arGo" type="button">' + CUBE + '<span id="arLabel">View Kraken in your room</span></button>'
    '<p class="arnote" id="arNote" hidden></p>'
    '<p class="artip">Point your phone at a flat surface – it lands at true size. Walk around it, then order the one that fits.</p>', main, flags=re.S); assert n == 1, 'AR copy'
script += r"""
// ---- AR picker (see it in your room) ----
(() => {
  const box = document.getElementById('arView'); if (!box) return;
  const $ = (id) => document.getElementById(id), chips = $('arChips'), note = $('arNote');
  const want = new URLSearchParams(location.search).get('ar-toy');
  let cur = HERO.find((h) => h[4] === want) || HERO[0], v = null;
  chips.innerHTML = HERO.map((h, i) => `<button type="button" data-i="${i}" aria-pressed="${h === cur}">${esc(h[1])}</button>`).join('');
  const phone = () => window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  const show = () => {
    $('arWhat').textContent = cur[1]; $('arLabel').textContent = `View ${cur[1]} in your room`; $('arDims').textContent = ''; $('arLen').textContent = 'TRUE SIZE';
    const u = new URL(location.href); u.search = ''; u.hash = 'see-it'; u.searchParams.set('ar-toy', cur[4]);
    try { $('arQr').innerHTML = __hooks.qr(u.toString()); } catch (e) {}
    if (v) v.setAttribute('model', cur[0]);
    note.hidden = true;
  };
  const make = () => {
    if (v) return;
    v = document.createElement('kk-toy-viewer');
    v.setAttribute('assets', ($('hero3d') && $('hero3d').getAttribute('assets')) || '');
    v.setAttribute('minimal', ''); v.setAttribute('spin', ''); v.setAttribute('model', cur[0]);
    v.addEventListener('kk-size', (e) => {
      const m = v._manifest, d = e.detail || {}, s = m && m.sizes.find((x) => x.id === d.size && (!d.base || x.base === d.base));
      const cm = s && s.chart && s.chart.lengthCm;
      $('arDims').textContent = cm ? `${cm} cm long` : ''; $('arLen').textContent = cm ? `${Math.round(cm)} cm · TRUE SIZE` : 'TRUE SIZE';
    });
    box.appendChild(v);
  };
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { io.disconnect(); make(); } }, { rootMargin: '600px' }); io.observe(box); } else make();
  chips.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-i]'); if (!b) return;
    cur = HERO[+b.dataset.i]; chips.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); show();
  });
  $('arGo').addEventListener('click', () => {
    if (phone()) {
      make();
      if (v.arReady && v.openAR()) return;
      note.textContent = `Getting ${cur[1]} ready for your camera – tap again in a moment. (Some older phones can't show AR.)`;
    } else note.textContent = `AR works on your phone. Scan the code to open ${cur[1]} there, or visit this page on your phone.`;
    note.hidden = false;
  });
  show();
  if (want && cur[4] === want) setTimeout(() => { const s = $('see-it'); if (s) s.scrollIntoView({ block: 'start' }); }, 900);
})();
"""
scoped += ('\n' + P + ' .arstage{display:flex;align-items:center;justify-content:center;gap:28px;flex-wrap:wrap}'
    + P + ' .arphone{position:relative;flex:none;width:250px;height:480px;border-radius:42px;border:4px solid #fff;overflow:hidden;background:radial-gradient(ellipse at 50% 42%,#4B23A1 0%,#23104A 60%,#120A22 100%);box-shadow:0 30px 70px rgba(70,30,160,.45)}'
    + P + ' .arphone:before{content:"";position:absolute;top:12px;left:50%;transform:translateX(-50%);width:72px;height:10px;border-radius:999px;background:#0B0614;z-index:3}'
    + P + ' .arview{position:absolute;inset:34px 0 44px}'
    + P + ' .arview kk-toy-viewer{position:absolute;inset:0;min-height:0;--kk-bg:transparent;--kk-accent:var(--pink)}'
    + P + ' .arphone b{position:absolute;left:0;right:0;bottom:16px;text-align:center;font:800 11px/1 var(--h);letter-spacing:1px;color:#fff;z-index:3}'
    + P + ' .arqr{display:flex;flex-direction:column;align-items:center;gap:10px}'
    + P + ' .arqr .qr{width:140px;height:140px;border-radius:16px;background:#fff;padding:10px}' + P + ' .arqr svg{width:100%;height:100%;display:block}'
    + P + ' .arqr p{max-width:160px;text-align:center;font-size:13px;color:var(--text);margin:0}'
    + P + ' .arsel{margin-top:22px;display:flex;flex-direction:column;gap:12px;padding:14px 16px;border-radius:16px;background:rgba(6,5,6,.38);border:1px solid rgba(255,255,255,.18)}'
    + P + ' .arsel p{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:baseline;font-size:13px;color:#D9CFF2;margin:0}'
    + P + ' .arsel strong{font:900 16px/1.2 var(--h);letter-spacing:1px;color:#fff;text-transform:uppercase}'
    + P + ' .archips{display:flex;flex-wrap:wrap;gap:6px;max-height:166px;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;padding:2px 4px 2px 0;scrollbar-width:thin;scrollbar-color:#8858ED transparent}'
    + P + ' .archips button{height:36px;padding:0 14px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:800 12px/1 var(--h);letter-spacing:1px;text-transform:uppercase;cursor:pointer}'
    + P + ' .archips button:hover{border-color:#fff}' + P + ' .archips button[aria-pressed="true"]{background:#fff;color:#0B0614;border-color:#fff}'
    + P + ' .argo{margin-top:16px;display:inline-flex;align-items:center;gap:10px;min-height:54px;padding:0 24px;border-radius:999px;border:0;background:#fff;color:#0B0614;font:800 14px/1 var(--h);letter-spacing:1px;text-transform:uppercase;cursor:pointer}'
    + P + ' .argo:hover{background:#E4DDF3}' + P + ' .argo svg{width:20px;height:20px;flex:none}'
    + P + ' .arnote{margin:10px 0 0;font-size:14px;color:var(--pink)}' + P + ' .artip{margin:12px 0 0;font-size:14px;color:var(--soft,#bdb3d6)}'
    + '@media (pointer:coarse){' + P + ' .arqr{display:none}}'
    + '@media (max-width:760px){' + P + ' .arqr{display:none}' + P + ' .arphone{width:200px;height:380px;border-radius:34px}' + P + ' .argo{width:100%;justify-content:center;font-size:13px;padding:0 14px}' + P + ' .archips{max-height:128px}}')

# 9. "Discreet" fact: a courier van icon instead of the briefcase (William, 29 Nov).
VAN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>'
main, n = re.subn(r'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M3 11h18M9 7V4h6v3"/></svg>(<b>Discreet</b>)', VAN + r'\1', main); assert n == 1, 'discreet icon'

# 10. FAQ (William, 29 Nov): many more questions in topic tabs, all in the page for search and AI answers, plus FAQ structured data.
import html as _html, sys as _sys
_sys.path.insert(0, 'tools'); from faq import FAQ
tabs = ''.join(f'<button type="button" data-fcat="{k}" aria-pressed="{str(i == 0).lower()}">{_html.escape(t)}</button>' for i, (k, t, _) in enumerate(FAQ))
items = ''.join(f'<details data-fcat="{k}"{"" if i == 0 else " hidden"}{" open" if (i == 0 and j == 0) else ""}><summary>{_html.escape(q)}</summary><p>{ans}</p></details>'
                for i, (k, t, qa) in enumerate(FAQ) for j, (q, ans) in enumerate(qa))
main, n = re.subn(r'(<h2 id="hf">Questions, answered</h2>\s*<p class="lede">.*?</p>)\s*</div>\s*<div>.*?</div>\s*</div>\s*</section>',
                  lambda m: m.group(1) + '<div class="ftabs" id="fTabs" role="group" aria-label="FAQ topics">' + tabs + '</div></div><div id="fList">' + items + '</div></div></section>',
                  main, flags=re.S); assert n == 1, 'FAQ block'
script += r"""
// ---- FAQ topic tabs ----
(() => {
  const tabs = document.getElementById('fTabs'), list = document.getElementById('fList'); if (!tabs || !list) return;
  tabs.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-fcat]'); if (!b) return;
    tabs.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    let first = true;
    list.querySelectorAll('details').forEach((d) => { const on = d.dataset.fcat === b.dataset.fcat; d.hidden = !on; d.open = on && first; if (on) first = false; });
  });
})();
"""
scoped += ('\n' + P + ' .ftabs{display:flex;flex-wrap:wrap;gap:8px;margin-top:26px}'
    + P + ' .ftabs button{height:40px;padding:0 16px;border-radius:999px;border:1px solid var(--line2);background:transparent;color:#fff;font:800 12px/1 var(--h);letter-spacing:1px;text-transform:uppercase;cursor:pointer}'
    + P + ' .ftabs button:hover{border-color:#fff}' + P + ' .ftabs button[aria-pressed="true"]{background:#fff;color:#0B0614;border-color:#fff}'
    + P + ' details p a{color:var(--lav);font-weight:700}'
    + '@media (max-width:760px){' + P + ' .ftabs{flex-wrap:nowrap;overflow-x:auto;margin:18px -20px 0;padding:0 20px 4px;scrollbar-width:none}' + P + ' .ftabs::-webkit-scrollbar{display:none}' + P + ' .ftabs button{flex:none;height:36px;font-size:11px;padding:0 13px}}')
FAQ_LD = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
    {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': re.sub(r'<[^>]+>', '', ans)}} for _, _, qa in FAQ for q, ans in qa]}

# 11. AR section: point to the product page for other sizes (William, 29 Nov)
main, n = re.subn(r'(<p class="artip">.*?</p>)', r'\1<p class="artip">To view <span id="arName2">Kraken</span> in other sizes, open <a id="arPage" href="https://www.kinkykreatures.au/product-page/kraken-the-tentacle">its product page →</a></p>', main, flags=re.S); assert n == 1, 'artip'
script = script.replace("$('arWhat').textContent = cur[1];", "$('arWhat').textContent = cur[1]; $('arName2').textContent = cur[1]; $('arPage').href = SHOP + cur[4];")
script = script.replace("$('arDims').textContent = cm ? `${cm} cm long` : '';", "$('arDims').textContent = cm ? `${s.label ? s.label + ' · ' : ''}${cm} cm long` : '';")
assert "$('arPage').href" in script and 's.label ?' in script, 'AR size text'
scoped += '\n' + P + ' .artip a{color:var(--lav);font-weight:700}' + P + ' .artip+.artip{margin-top:4px}'

# 12. Phones/tablets (one column): the 3D picker sits straight under the buttons, above the rating and trust list (William, 29 Nov).
scoped += ('\n@media (max-width:980px){' + P + ' .hero .wrap{display:flex;flex-direction:column;align-items:stretch;gap:0}'
           + P + ' .hero .wrap>div:first-child{display:contents}' + P + ' .hero .stagebox{order:1;margin-top:28px;width:100%}'
           + P + ' .hero .proof,' + P + ' .hero .trust{order:2}' + P + ' .hero .proof{margin-top:26px}}')

# 13. Cock Knots card on narrow screens: show more of the right side of the photo, so the next knot is in view (William, 29 Nov).
# (replaced 1 Dec by the new render, see 5b)

# 14. Phones only: Tiamat photo shifted right, Sole photo shifted left (William, 29 Nov).
scoped += '\n@media (max-width:760px){' + P + ' .t-tiamat>img.bg{object-position:28% 50%}' + P + ' .t-sole>img.bg{object-position:82% 50%}}'

# 15. Phones: colour chart straight, not tilted (William, 29 Nov).
scoped += '\n@media (max-width:760px){' + P + ' .chart{transform:none}}'

# 16. "Spin every Kreature in 3D" button under Pour it your way removed (William, 29 Nov).
main, n = re.subn(r'\s*<div class="cta"><a class="btn" href="#top">Spin every Kreature in 3D</a></div>', '', main); assert n == 1, 'spin button'

# 17. Size chart: each Kreature outline opens its product page (William, 29 Nov).
SIL_PAGE = {'kraken': 'kraken-the-tentacle', 'krescent': 'krescent-the-unicorn', 'komet': 'komet-the-unicorn', 'giga': 'giga-the-cut-flared-dragon-dildo', 'kaio': 'kaio-the-wolf',
            'cyber-tech': 'cybertech-syndicatecollection', 'kaden': 'kaden-the-dragon-tail', 'draco': 'draco-the-lava-dragon', 'zilla': 'zilla-the-dragon',
            'slime': 'slime-monster-knot', 'octoplug': 'octoplug-butt-plug', 'kristal': 'kristal-the-dragon-egg'}
old_toy = 'return `<div class="toy" tabindex="0" title="${esc(name)} – ${h} cm tall"><img src="sil/${k}.png" alt="${esc(name)} outline, ${h} cm tall" style="height:${h * pc}px"><span class="lbl"><b>${esc(name)}</b>${h} cm</span></div>`;'
assert old_toy in script, 'size chart toy markup'
script = script.replace(old_toy, 'return `<a class="toy" href="${SHOP}${SIL_PAGE[toy] || \'\'}" title="${esc(name)} – ${h} cm tall. Open ${esc(name)}"><img src="sil/${k}.png" alt="${esc(name)} outline, ${h} cm tall" style="height:${h * pc}px"><span class="lbl"><b>${esc(name)}</b>${h} cm</span></a>`;')
script = 'const SIL_PAGE = ' + json.dumps(SIL_PAGE) + ';\n' + script
scoped += '\n' + P + ' a.toy{cursor:pointer;text-decoration:none;color:inherit}' + P + ' a.toy:hover .lbl b,' + P + ' a.toy:focus-visible .lbl b{color:var(--pink)}'

# 18. Colour dots in "Pour it your way" use William's tuned swatch colours (same as the product pages, 29 Nov).
for a, b in [("['Red', '#B3202E']", "['Red', '#FF1F22']"), ("['Green', '#2E9E4F']", "['Green', '#41BE41']"), ("['Pink', '#F05497'], ['Yellow', '#F2C531']", "['Pink', '#FE4DA3'], ['Yellow', '#F2C531']"),
             ("[['Pink', '#F05497'], ['Yellow', '#F9F25C'], ['Orange', '#FBA748'], ['Green', '#A1DD33'], ['Blue', '#34D0EF']]", "[['Pink', '#FF006F'], ['Yellow', '#FFF200'], ['Orange', '#FF8800'], ['Green', '#A6FF00'], ['Blue', '#00D5FF']]")]:
    assert script.count(a) == 1, a
    script = script.replace(a, b)

main = main.replace('src="img/', 'src="__BASE__assets/home/img/').replace('assets="./models/"', 'assets="__MODELS__"')
assert 'img/' not in main.replace('__BASE__assets/home/img/', ''), 'unreplaced img path in markup'
script = (script.replace('`img/kreatures/', '`${__B}assets/kreatures/')
                .replace('src="img/', 'src="${__B}assets/home/img/')
                .replace('src="sil/', 'src="${__B}assets/home/sil/'))
script = script.replace("e.preventDefault(); document.getElementById('thx').hidden = false;", "e.preventDefault(); __hooks.subscribe(e.target);")
assert '__hooks.subscribe' in script, 'newsletter hook not patched'
main = main.replace("Thanks! (This sample page doesn't send anything yet.)", "Thanks – you're on the list!")
assert not re.search(r'["`](img|sil)/', script), 'unreplaced path in script'
out = '// GENERATED by tools/home_from_sample.py from design/home-sample.html - edit the sample, then re-run.\n'
out += 'export const PAGE_CSS = ' + json.dumps(scoped) + ';\n'
out += 'export const PAGE_HTML = ' + json.dumps(main) + ';\n'
out += 'export const FAQ_LD = ' + json.dumps(json.dumps(FAQ_LD, ensure_ascii=False)) + ';\n'
out += 'export function runPage(__B, __hooks) {\n' + script + '\n}\n'
open('src/home-page.gen.js', 'w', encoding='utf-8').write(out)
print(len(scoped), len(main), len(script))
