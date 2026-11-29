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
SIZE = {'b-cock-knots': (1520, 836), 'b-cyber': (760, 836), 'b-tiamat': (760, 480), 'b-sole': (760, 480), 'b-soda': (760, 480)}
BENTO = {'b-cock-knots': '50feb9_3eba8b8c0e8340df90f1c4a1340b7726~mv2.jpg', 'b-cyber': '50feb9_764e10421d8b450aba402aa0aeccade4~mv2.jpg',
         'b-tiamat': '50feb9_950053525fb34c11a565df0cca2cb818~mv2.jpg', 'b-sole': '50feb9_cf07f121ad804ab98281b1f949d86213~mv2.jpg',
         'b-soda': '50feb9_b37214ffafd2475e915e9703dccbede0~mv2.jpg'}
for name, mid in BENTO.items():
    main, n = re.subn(r'src="img/' + name + r'\.webp"', 'src="' + WIX.format(mid, name, *SIZE[name]) + '"', main); assert n == 1, name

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
out += 'export function runPage(__B, __hooks) {\n' + script + '\n}\n'
open('src/home-page.gen.js', 'w', encoding='utf-8').write(out)
print(len(scoped), len(main), len(script))
