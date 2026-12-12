import re, base64, subprocess, sys
MD, IMG, FONTCSS, OUT = sys.argv[1:5]
md = open(MD, encoding='utf-8').read()
# viewer-labels boven de titel weglaten; regels in het titelblok los houden
head, rest = md.split('# Logboek T-Challenge', 1)
titel, rest2 = rest.split('*Bijgewerkt', 1)
titel = re.sub(r'(?<=\S)\n(?=\S)', '\\\\\n', titel)
md = '# Logboek T-Challenge' + titel + '*Bijgewerkt' + rest2
body = subprocess.run(['pandoc', '-f', 'markdown', '-t', 'html5'], input=md, capture_output=True, text=True, check=True).stdout
# figuur 1 invoegen
img = 'data:image/webp;base64,' + base64.b64encode(open(IMG,'rb').read()).decode()
pat = re.compile(r'<p><em>(Figuur 1 Loyaliteit.*?)</em></p>', re.S)
def _fig(m):
    cap = ' '.join(m.group(1).split())
    return f'<figure><img src="{img}" alt="Grafiek van loyaliteit en KPI-score per ronde, met de belangrijkste beslissingen"><figcaption><em>{cap}</em></figcaption></figure>'
body, n = pat.subn(_fig, body)
assert n == 1, n
# tabellen scrollbaar
body = body.replace('<table', '<div class="tbl"><table').replace('</table>', '</table></div>')
# fonts inline (latin)
css = open(FONTCSS).read(); fontcss = ''
for sub, blk in re.findall(r'/\* ([\w-]+) \*/\s*(@font-face\s*\{.*?\})', css, re.S):
    if sub != 'latin': continue
    url = re.search(r'url\((https://[^)]+)\)', blk).group(1)
    data = subprocess.run(['curl', '-s', url], capture_output=True).stdout
    assert data[:4] == b'wOF2'
    fontcss += blk.replace(url, 'data:font/woff2;base64,' + base64.b64encode(data).decode()) + '\n'
# inhoudsopgave uit h2/h3
toc = []
def addid(m):
    lvl, attrs, txt = m.group(1), m.group(2), m.group(3)
    i = re.search(r'id="([^"]+)"', attrs).group(1)
    plain = ' '.join(re.sub(r'<[^>]+>', '', txt).split())
    if lvl in '23': toc.append((lvl, i, plain))
    return m.group(0)
re.sub(r'<h([1-3])([^>]*)>(.*?)</h\1>', addid, body, flags=re.S)
tochtml = '<nav class="toc" aria-label="Inhoud"><p class="toc__label">Inhoud</p><ol>' + ''.join(
    f'<li class="l{l}"><a href="#{i}">{t}</a></li>' for l, i, t in toc) + '</ol></nav>'
SITE_URL = 'https://claude.ai/artifact/6AbNwngKjHjwvySQgPzguR'
import segno, io
_b = io.BytesIO(); segno.make(SITE_URL, error='m').save(_b, kind='svg', scale=6, border=2, dark='#074235', xmldecl=False, svgns=True)
qrsvg = _b.getvalue().decode()
_m = re.search(r'width="(\d+)" height="(\d+)"', qrsvg)
qrsvg = qrsvg.replace(_m.group(0), f'viewBox="0 0 {_m.group(1)} {_m.group(2)}" shape-rendering="crispEdges"', 1)
qrhtml = (f'<aside class="qr"><a href="{SITE_URL}" aria-label="Open mijn portfoliowebsite">{qrsvg}</a>'
          f'<div><p class="qr__t">Bekijk mijn portfoliowebsite</p><p>Scan de QR-code met de camera van je telefoon, of klik op de link:</p>'
          f'<p><a href="{SITE_URL}">{SITE_URL}</a></p></div></aside>')
body = body.replace('<hr />', tochtml, 1)  # geen QR-code in het logboek
style = r'''
:root{--forest:#074235;--forest-deep:#04291F;--sage:#6CB298;--mint:#4FCAA0;--mint-pale:#BEFFDF;--ink:#14201C;--paper:#F6FAF8}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:24px}
body{margin:0;background:var(--paper);color:var(--ink);font:400 17px/1.7 Poppins,system-ui,sans-serif}
.bar{background:var(--forest-deep);color:#fff;padding:14px 24px;font-weight:600;font-size:.9rem;letter-spacing:.02em}
.bar span{color:var(--mint)}
main{max-width:860px;margin:0 auto;padding:40px 24px 80px}
h1{font-family:Anton,Impact,sans-serif;font-weight:400;text-transform:uppercase;font-size:clamp(2.4rem,7vw,4.2rem);line-height:1.02;color:var(--forest);margin:.2em 0 .3em}
h2{font-family:Anton,Impact,sans-serif;font-weight:400;text-transform:uppercase;font-size:2rem;line-height:1.1;color:var(--forest);margin:2.4em 0 .6em;padding-top:.6em;border-top:3px solid var(--mint)}
h3{font-size:1.25rem;font-weight:700;color:var(--forest);margin:2em 0 .5em}
a{color:var(--forest);text-decoration-color:var(--mint);text-underline-offset:3px}
strong{color:var(--forest-deep)}
blockquote{margin:1.4em 0;padding:18px 24px;background:var(--forest);color:#fff;border-radius:18px;font-size:1.1rem;font-weight:500}
blockquote p{margin:0}
.tbl{overflow-x:auto;margin:1.4em 0 .4em;background:#fff;border-radius:18px;padding:8px 14px;box-shadow:0 1px 0 rgba(4,41,31,.06)}
table{border-collapse:collapse;width:100%;font-size:.88rem;line-height:1.5}
th,td{padding:10px 10px;text-align:left;vertical-align:top;border-bottom:1px solid #E2EEE9}
thead th{color:#3d5a51;font-weight:600;font-size:.8rem;border-bottom:2px solid var(--mint)}
tbody tr:last-child td{border-bottom:0}
p>em:only-child{display:block;font-size:.85rem;color:#3d5a51}
figure{margin:1.6em 0;background:#fff;border-radius:18px;padding:16px}
figure img{width:100%;height:auto;display:block}
figcaption{font-size:.85rem;color:#3d5a51;margin-top:10px}
.qr{display:flex;gap:22px;align-items:center;background:#fff;border-radius:18px;padding:18px 24px;margin:2em 0 0;border-left:6px solid var(--mint)}.qr svg{display:block;width:132px;height:132px;flex:none}.qr p{margin:.2em 0;font-size:.95rem}.qr__t{font-weight:700;color:var(--forest);font-size:1.05rem!important}.qr a{word-break:break-all}
@media (max-width:520px){.qr{flex-direction:column;align-items:flex-start}}
.toc{background:#fff;border-radius:18px;padding:20px 26px;margin:2em 0}
.toc__label{font-weight:700;color:var(--forest);margin:0 0 .4em}
.toc ol{list-style:none;margin:0;padding:0;columns:2;column-gap:32px;font-size:.92rem}
.toc li{break-inside:avoid;padding:2px 0}
.toc li.l2{font-weight:600;margin-top:6px}
.toc li.l3{padding-left:14px}
.toc a{text-decoration:none}
.toc a:hover{text-decoration:underline}
hr{border:0;border-top:1px solid #d6e6df;margin:2em 0}
@media (max-width:640px){body{font-size:16px}.toc ol{columns:1}h2{font-size:1.6rem}}
@media print{.bar,.toc{display:none}.qr{border:1px solid #cfe3da;break-inside:avoid}body{background:#fff;font-size:11pt}main{max-width:none;padding:0}h2{break-before:page;border-top:0}.tbl,figure{box-shadow:none;break-inside:avoid}}
'''
html = f'''<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Logboek T-Challenge – Esmee Hoetink, CHRO Dubbelgoed</title>
<style>{fontcss}</style>
<style>{style}</style>
</head>
<body>
<div class="bar">Dubbel<span>goed</span> · Logboek T-Challenge · Esmee Hoetink, CHRO</div>
<main>
{body}
</main>
</body>
</html>'''
open(OUT, 'w', encoding='utf-8').write(html)
print(OUT, round(len(html)/1024), 'kB')
