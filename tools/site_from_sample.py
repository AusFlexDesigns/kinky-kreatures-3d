"""Build src/site-chrome.gen.js (top strip + footer) from design/home-sample.html, with real site links.
Used by src/kk-site.js for the site-wide header strip <kk-strip> and footer <kk-footer>."""
import json, re, sys
sys.path.insert(0, 'tools')
src = open('design/home-sample.html', encoding='utf-8').read()
css = re.sub(r'/\*.*?\*/', '', re.search(r'<style>(.*?)</style>', src, re.S).group(1), flags=re.S)
KEEP = re.compile(r'(^|[\s,.])(strip|soc|follow|fcols|footer|mono|fine|fline|sleepy|ausmade|aum|wrap|sample)\b')

def rules(css):
    out, i, n = [], 0, len(css)
    while i < n:
        j = css.find('{', i)
        if j < 0: break
        depth, k = 1, j + 1
        while k < n and depth:
            depth += {'{': 1, '}': -1}.get(css[k], 0); k += 1
        out.append((css[i:j].strip(), css[j + 1:k - 1])); i = k
    return out

def scope(css, P):
    res = []
    for head, body in rules(css):
        if head.startswith('@media'):
            inner = scope(body, P)
            if inner: res.append(head + '{' + inner + '}')
        elif head.startswith('@'):
            continue
        elif head == ':root':
            res.append(P + '{' + body + '}')
        else:
            sels = [s.strip() for s in head.split(',') if KEEP.search(' ' + s.strip())]
            if sels: res.append(','.join(P + ' ' + s for s in sels) + '{' + body + '}')
    return '\n'.join(res)

base = ':root{' + re.search(r':root\{(.*?)\}', css, re.S).group(1) + '}'
P = ':is(kk-strip,kk-footer)'
CSS = scope(base, P) + '\n' + P + '{display:block;position:relative;box-sizing:border-box;color:#fff;font:17px/1.55 Assistant,"Helvetica Neue",Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}\n' \
    + P + ' *{box-sizing:border-box;min-width:0}' + P + ' img{display:block;max-width:100%}' + P + ' a{color:inherit}\n' + scope(css, P)

strip = re.search(r'<div class="strip" role="note">.*?\n</div>', src, re.S).group(0)
soc = re.search(r'<div class="soc big">.*?</div>', src, re.S).group(0)
soc = re.sub(r'<a href="https://www\.etsy\.com[^"]*"[^>]*>.*?</a>', '', soc, flags=re.S)
assert 'etsy' not in soc.lower(), 'Etsy icon still in footer'
S = 'https://www.kinkykreatures.au/'
def col(title, items):
    return '<div><h4>' + title + '</h4><ul>' + ''.join(f'<li><a href="{S + u}">{t}</a></li>' for t, u in items) + '</ul></div>'
footer = f'''<footer class="site" role="contentinfo">
  <div class="wrap">
    <div class="fcols">
      <div>
        <a href="{S}" aria-label="Kinky Kreatures home"><img class="mono" src="__BASE__assets/home/img/monogram.webp" alt="Kinky Kreatures" width="430" height="236" loading="lazy"></a>
        <p class="sample" style="max-width:34ch">Fantasy adult toys, sculpted and hand-poured in Brisbane, Australia.</p>
        <p class="follow">Follow the Kreatures</p>{soc}
        <span class="ausmade"><img class="aum" src="__BASE__assets/home/img/australian-made.webp" alt="Australian Made logo" width="400" height="358" loading="lazy">Australian Made &amp; Owned</span>
      </div>
      {col('Shop', [('All Kreatures', 'shop-kinky-kreatures'), ('Dildos', 'fantasy-dildos'), ('Masturbators', 'fantasy-masturbators'), ('Cock knots', 'fantasy-cock-knots'), ('Sheaths', 'sheaths'), ('Butt plugs', 'fantasy-butt-plugs'), ('Grinders', 'fantasy-grinding-matts'), ('Grinder gloves', 'fantasy-grinder-gloves'), ('Merch', 'kreature-merch')])}
      {col('Help', [('Toy care', 'silicone-toy-care'), ('Body safe', 'body-safe-certified'), ('Safe use', 'safe-use'), ('Shipping', 'shipping-policy'), ('Returns &amp; refunds', 'refund-policy'), ('FAQ', 'why-kinky-kreatures'), ('Contact us', 'contact-us')])}
      {col('Kinky Kreatures', [('Gift cards', 'gift-card'), ('Affiliate program', 'account/my-account'), ('Refer friends', 'refer-friends'), ('Review rewards', 'share-your-kreature'), ('Coming soon', 'kreature-toys-coming-soon'), ('Why Kinky Kreatures', 'why-kinky-kreatures')])}
    </div>
    <div class="fline"><img class="sleepy" src="__BASE__assets/home/img/sleeping-dragon.gif" alt="A little dragon asleep on the footer" width="560" height="373" loading="lazy"></div>
    <div class="fine"><span>&copy; <span data-year>2026</span> Kinky Kreatures · 18+ only</span><span class="legal"><a href="{S}terms-and-conditions">Terms</a><a href="{S}privacy-policy">Privacy</a><a href="{S}cookies-policy">Cookies</a><a href="{S}safe-use">Safe use</a><a href="{S}llms">AI / LLM info</a></span></div>
  </div>
</footer>'''
CSS += '\n' + P + ' .mono{width:88px;height:auto;aspect-ratio:430/236;object-fit:contain}'
CSS += '\n@media (max-width:760px){' + P + ' footer.site{padding:30px 0 18px}' + P + ' .fcols{grid-template-columns:minmax(0,1fr);gap:18px}' + P + ' .fcols h4{font-size:11px;margin:0 0 6px}' + P + ' .fcols ul{display:flex;flex-wrap:wrap;gap:4px 14px}' + P + ' .fcols a,' + P + ' .sample{font-size:14px}' + P + ' .mono{width:70px;margin-bottom:8px}' + P + ' .follow{margin:10px 0 6px;font-size:11px}' + P + ' .soc.big{gap:6px}' + P + ' .soc.big a{width:34px;height:34px}' + P + ' .soc.big svg{width:16px;height:16px}' + P + ' .ausmade{margin-top:10px;font-size:13px;padding:6px 12px 6px 6px}' + P + ' .ausmade .aum{width:40px;height:36px}' + P + ' .fline{margin-top:70px}' + P + ' .sleepy{width:130px}' + P + ' .fine{font-size:12px;padding-top:12px;gap:8px}' + P + ' .fine .legal{gap:12px}}'
CSS += '\n' + P + ' .fine .legal{display:flex;gap:18px;flex-wrap:wrap}'
# Phones (William, 29 Nov): smaller footer links and a more compact footer
CSS += ('\n@media (max-width:760px){' + P + ' footer.site{padding:22px 0 12px}' + P + ' .fcols{gap:12px}' + P + ' .fcols h4{font-size:10px;margin:0 0 4px}'
        + P + ' .fcols ul{gap:2px 12px}' + P + ' .fcols li{line-height:1.5}' + P + ' .fcols a,' + P + ' .sample{font-size:12px}' + P + ' .sample{line-height:1.45}'
        + P + ' .mono{width:58px;margin-bottom:6px}' + P + ' .follow{margin:8px 0 5px;font-size:10px}' + P + ' .soc.big a{width:30px;height:30px}' + P + ' .soc.big svg{width:14px;height:14px}'
        + P + ' .ausmade{margin-top:8px;font-size:11px;padding:4px 10px 4px 4px}' + P + ' .ausmade .aum{width:32px;height:29px}'
        + P + ' .fline{margin-top:46px}' + P + ' .sleepy{width:105px}' + P + ' .fine{font-size:11px;padding-top:10px;gap:6px}' + P + ' .fine .legal{gap:10px}' + P + ' .fine .legal a{font-size:11px}}')
CSS += '\n@media (max-width:560px){' + P + ' .strip .wrap{padding-block:7px}' + P + ' .strip span,' + P + ' .strip span:nth-child(3){display:none;font-size:13px}' + P + ' .strip span.on{display:inline-flex;animation:kkstripin .35s ease}}@keyframes kkstripin{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}' + P + ' .fine .legal a{text-decoration:none;color:var(--soft)}' + P + ' .fine .legal a:hover{color:#fff}'
out = '// GENERATED by tools/site_from_sample.py from design/home-sample.html - edit there, then re-run.\n'
out += 'export const CHROME_CSS = ' + json.dumps(CSS) + ';\nexport const STRIP_HTML = ' + json.dumps(strip) + ';\nexport const FOOTER_HTML = ' + json.dumps(footer) + ';\n'
open('src/site-chrome.gen.js', 'w', encoding='utf-8').write(out)
print(len(CSS), len(strip), len(footer))
