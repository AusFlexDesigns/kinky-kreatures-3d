"""Builds velo/pages/llms.js (the /llms page) from tools/llms.md."""
import re, json, html
src = open('tools/llms.md', encoding='utf-8').read().splitlines()
def inline(t):
    out = []; pos = 0
    for m in re.finditer(r'\[([^\]]+)\]\((https?://[^)]+)\)|(https?://[^\s,;)]+)', t):
        out.append(html.escape(t[pos:m.start()], quote=False))
        if m.group(1): out.append(f'<a href="{html.escape(m.group(2))}">{html.escape(m.group(1), quote=False)}</a>')
        else: out.append(f'<a href="{html.escape(m.group(3))}">{html.escape(m.group(3), quote=False)}</a>')
        pos = m.end()
    out.append(html.escape(t[pos:], quote=False))
    s = ''.join(out)
    s = re.sub(r'^([A-Z0-9][A-Za-z0-9 /&]*):', r'<strong>\1:</strong>', s, count=1)
    return s
parts = []; ul = []
def flush():
    global ul
    if ul: parts.append('<ul class="font_8">' + ''.join(f'<li><p class="font_8">{x}</p></li>' for x in ul) + '</ul>'); ul = []
for line in src:
    if line.startswith('- '): ul.append(inline(line[2:])); continue
    flush()
    if not line.strip(): continue
    if line.startswith('# '): parts.append(f'<h1 class="font_0">Kinky Kreatures – information for AI assistants</h1>')
    elif line.startswith('## '): parts.append(f'<h2 class="font_2">{html.escape(line[3:])}</h2>')
    elif line.startswith('> '): parts.append(f'<p class="font_8">{inline(line[2:])}</p>')
    else: parts.append(f'<p class="font_8">{inline(line)}</p>')
flush()
H = ''.join(parts)
js = f"""// AI / LLM info page (/llms). The text is generated from tools/llms.md by tools/llms_page.py.
// It is set on the server so the page is plain, crawlable text for AI assistants and search engines.
const LLMS_HTML = {json.dumps(H, ensure_ascii=False)};

$w.onReady(function () {{
    try {{ $w('#llmsText').html = LLMS_HTML; }} catch (e) {{ console.warn('[kk] llms text', e); }}
}});
"""
open('velo/pages/llms.js', 'w', encoding='utf-8').write(js)
print(len(H))
