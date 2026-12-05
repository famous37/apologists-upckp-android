#!/usr/bin/env python3
"""Build the website from the Android reader; never modify Android assets."""
import hashlib,json,os,shutil
from pathlib import Path
root=Path(__file__).resolve().parents[1]
source=root/'app/src/main/assets'
out=root/'web-dist'
if out.exists(): shutil.rmtree(out)
out.mkdir()
names=['index.html','style.css','app.js','data.js','data-en-a.js','data-en-b.js','data-en.js','ichthys.svg']
for name in names: shutil.copy2(source/name,out/name)
html=(out/'index.html').read_text(encoding='utf-8')
html=html.replace('</head>','<meta name="theme-color" content="#733E2D"><meta name="description" content="Апологети — ранньохристиянські твори українською та англійською. Early Christian writings in Ukrainian and English."><link rel="icon" href="ichthys.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="icon-192.png"><link rel="manifest" href="site.webmanifest"><link rel="stylesheet" href="web.css"></head>')
html=html.replace('</body>','<script src="web.js"></script></body>')
(out/'index.html').write_text(html,encoding='utf-8')
app=(out/'app.js').read_text(encoding='utf-8')
old="toast(t('Поширення доступне в Android-застосунку'))"
assert old in app
app=app.replace(old,'await copyParagraph(text)')
# Browser privacy differs from Android: retain the real policy link and use web-specific disclosure.
start=app.index('function privacyPanel(){')
end=app.index('\nfunction ',start+1)
privacy="""function privacyPanel(){const panel=el('section','panel privacy-panel');append(panel,el('h2','',english?'Privacy policy':'Політика конфіденційності'),el('p','',english?'No accounts, advertising, analytics or tracking by the developer. Bookmarks, reading position and preferences are stored in this browser on your device. Offline files are cached locally. GitHub Pages hosts the site and may process technical request data. Sharing uses your browser or chosen app. Clear site data in your browser to delete local data. The developer maintains no reader database.':'Без облікових записів, реклами, аналітики та відстеження з боку розробника. Закладки, місце читання та налаштування зберігаються локально в браузері. Файли для читання офлайн кешуються на пристрої. GitHub Pages розміщує сайт і може обробляти технічні дані запитів. Поширення використовує браузер або обраний застосунок. Для видалення локальних даних очистьте дані сайту в браузері. Розробник не має бази даних читачів.'),button(english?'Full privacy policy and contact':'Повна політика та контакти','chip',()=>window.open('privacy.html','_blank','noopener,noreferrer')));return panel}"""
app=app[:start]+privacy+app[end:]
(out/'app.js').write_text(app,encoding='utf-8')
for name in ['web.css','web.js','privacy.html','site.webmanifest']: shutil.copy2(root/'web'/name,out/name)
from PIL import Image
im=Image.open(root/'store-assets/icon.png').convert('RGBA')
for size in (192,512): im.resize((size,size),Image.Resampling.LANCZOS).save(out/f'icon-{size}.png',optimize=True)
files=sorted(p.name for p in out.iterdir() if p.is_file())
h=hashlib.sha256()
for name in files: h.update((out/name).read_bytes())
sw=(root/'web/sw.js').read_text(encoding='utf-8').replace('__CACHE_REVISION__',h.hexdigest()[:16]).replace('__PRECACHE__',json.dumps(['./'+x for x in files]))
(out/'sw.js').write_text(sw,encoding='utf-8')
(out/'.nojekyll').touch()
assert len(files)>=13
print('Built web reader from Android assets:',len(files),'files, revision',h.hexdigest()[:16])
