const { chromium }=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'store-assets','screenshots'),url='https://reader.test/index.html';
const assetRoot=path.join(root,'app/src/main/assets');
async function localReader(context){await context.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!=='https://reader.test')return r.abort();const file=path.join(assetRoot,path.basename(u.pathname));if(!fs.existsSync(file))return r.fulfill({status:404,body:''});const ext=path.extname(file);return r.fulfill({status:200,contentType:({'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml'})[ext]||'application/octet-stream',body:fs.readFileSync(file)});});}
(async()=>{const browser=await chromium.launch({headless:true});try{
for(const [kind,width,height,scale] of [['phone',360,640,3],['tablet',640,1024,2]]){
 for(const lang of ['uk','en']){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:scale,isMobile:true,hasTouch:true,colorScheme:'light',locale:lang==='uk'?'uk-UA':'en-US'});
  await localReader(context);
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(l=>{if(!localStorage.getItem('apologists-language'))localStorage.setItem('apologists-language',l)},lang);
  await page.goto(url);await page.locator('#main h1').waitFor();await page.evaluate(()=>window.updateSafeInsets(24,24));
  const shot=async(name)=>{await page.waitForTimeout(450);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);const d=path.join(dir,lang,kind);fs.mkdirSync(d,{recursive:true});await page.screenshot({path:path.join(d,name+'.png'),animations:'disabled'});};
  assert.equal(await page.evaluate(()=>leaves.length),lang==='uk'?17:12);
  assert.equal(await page.evaluate(()=>leaves.every(b=>b.text.length>500&&!b.url)),true);
  if(lang==='en'){assert.equal(await page.evaluate(()=>books.some(b=>b.id===800||b.parent===800)),false);assert.equal(await page.evaluate(()=>[...paragraphs.keys()].some(id=>[801,802,803,804].includes(id))),false);}
  await shot('01-library');
  await page.locator('#main .item').first().click();await page.locator('#main .item').first().click();await page.locator('article.reading .para').first().waitFor();await shot('02-reading');
  const para=page.locator('article.reading .para').first();await para.click();await page.locator('#addmark').click();assert.equal(await page.evaluate(()=>state.marks.length),1);
  await page.locator('#nav [data-view="bookmarks"]').click();assert.equal(await page.locator('.bookmark-row').count(),1);await shot('03-bookmarks');
  await page.locator('#nav [data-view="search"]').click();await page.locator('input[type="search"]').fill(lang==='uk'?'Бог':'God');await page.locator('.result').first().waitFor();await shot('04-search');await page.locator('.result').first().click();await page.locator('article.reading .para').first().waitFor();
  await page.locator('#focusReader').click();assert.equal(await page.evaluate(()=>focusMode),true);await page.locator('article.reading .para').first().click();assert.equal(await page.evaluate(()=>focusMode),false);
  await page.locator('#topSettings').click();await page.locator('select').first().selectOption('dark');await shot('05-dark-theme');
  await page.locator('#topAbout').click();await page.locator('.privacy-panel').waitFor();assert.equal(await page.locator('.privacy-panel p').count(),0);assert.equal(await page.locator('.privacy-panel button').count(),1);assert.equal(await page.locator('.privacy-link').innerText(),lang==='uk'?'Політика конфіденційності':'Privacy policy');assert.ok(await page.evaluate(()=>Array.from(document.querySelectorAll('.about-content>.panel')).every(p=>getComputedStyle(p).borderTopWidth==='0px')));assert.equal(await page.locator('.symbol-panel h2').textContent(),lang==='uk'?'Якір — символ надії':'The anchor — a symbol of hope');await page.waitForFunction(()=>{const i=document.querySelector('.symbol-panel img');return i&&i.complete&&i.naturalWidth>0});assert.match(await page.locator('.symbol-panel').textContent(),lang==='uk'?/Євр\. 6:19–20/:/Hebrews 6:19–20/);assert.match(await page.locator('#main').textContent(),/1\.0\.4/);await shot('06-about');assert.equal(await page.locator('.update-panel').count(),0);
  await page.locator('#language').click();assert.equal(await page.locator('.symbol-panel h2').textContent(),lang==='uk'?'The anchor — a symbol of hope':'Якір — символ надії');assert.equal(await page.evaluate(()=>language),lang==='uk'?'en':'uk');
  await page.reload();assert.equal(await page.evaluate(()=>language),lang==='uk'?'en':'uk');
  assert.deepEqual(errors,[]);await context.close();console.log(kind,lang,'offline reader validated');
 }
}
const ctx=await browser.newContext({viewport:{width:360,height:640}});await localReader(ctx);await ctx.addInitScript(()=>{window.FathersAndroid={updatesEnabled:()=>true,getUpdateState:()=>JSON.stringify({status:'available',version:'1.0.5',url:'https://example.invalid/update',checkedAt:Date.now()}),checkForUpdates:()=>{window.manualChecked=true},openUpdate:()=>{window.downloadClicked=true}};});const p=await ctx.newPage();await p.goto(url);await p.locator('#topAbout').click();await p.locator('#download-update').waitFor();await p.locator('#download-update').click();assert.equal(await p.evaluate(()=>window.downloadClicked),true);await p.locator('#check-update').click();assert.equal(await p.evaluate(()=>window.manualChecked),true);await ctx.close();
const play=await browser.newContext({viewport:{width:320,height:640}});await localReader(play);await play.addInitScript(()=>{window.FathersAndroid={updatesEnabled:()=>false,checkForUpdates:()=>{throw Error('Play updater must not run')},openPrivacyPolicy:()=>{window.privacyOpened=true}}});const pp=await play.newPage();await pp.goto(url);await pp.locator('#topAbout').click();assert.equal(await pp.locator('.update-panel').count(),0);await pp.locator('.privacy-link').click();assert.equal(await pp.evaluate(()=>window.privacyOpened),true);await play.close();
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
