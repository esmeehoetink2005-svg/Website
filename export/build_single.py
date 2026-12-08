import re, base64, os, sys, urllib.request, subprocess
SITE='/home/user/Website/site'; OUT=sys.argv[1]; FONTCSS=sys.argv[2]
def rd(p): return open(os.path.join(SITE,p),encoding='utf-8').read()
def datauri(p):
    b=open(os.path.join(SITE,p),'rb').read()
    return 'data:image/webp;base64,'+base64.b64encode(b).decode()
html=rd('index.html')
# fonts: keep only latin blocks, inline woff2
css=open(FONTCSS).read()
blocks=re.findall(r'/\* ([\w-]+) \*/\s*(@font-face\s*\{.*?\})',css,re.S)
fontcss=''
for sub,blk in blocks:
    if sub!='latin': continue
    url=re.search(r'url\((https://[^)]+)\)',blk).group(1)
    data=subprocess.run(['curl','-s',url],capture_output=True).stdout
    assert data[:4]==b'wOF2', url
    fontcss+=blk.replace(url,'data:font/woff2;base64,'+base64.b64encode(data).decode())+'\n'
html=re.sub(r'<link rel="preconnect"[^>]*>\n?','',html)
html=re.sub(r'<link href="https://fonts.googleapis.com[^>]*>',lambda m: '<style>\n'+fontcss+'</style>',html)
for c in ['assets/css/style.css','assets/css/story.css']:
    html=html.replace(f'<link rel="stylesheet" href="{c}">','<style>\n'+rd(c)+'\n</style>')
for j in ['assets/js/docs.js','assets/js/main.js']:
    code=rd(j).replace('</script','<\\/script')
    html=html.replace(f'<script src="{j}"></script>','<script>\n'+code+'\n</script>')
# remove absent video sources
html=re.sub(r'\s*<source src="assets/video/[^"]+" type="[^"]+">','',html)
html=re.sub(r'\s*<!-- Zet de Higgsfield-video.*?-->','',html)
# images everywhere
for p in sorted(set(re.findall(r'assets/img/[\w./-]+\.webp',html))):
    html=html.replace(p,datauri(p))
left=re.findall(r'assets/[\w./-]+',html)
print('remaining refs:',left)
open(OUT,'w',encoding='utf-8').write(html)
print(OUT, round(os.path.getsize(OUT)/1e6,2),'MB')
