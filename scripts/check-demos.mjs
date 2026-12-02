// Real browser checks of the static build. No production submissions and no customer data.
import { chromium } from 'playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { resolve, extname, join } from 'node:path';
const root=resolve('dist');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2'};
const server=createServer(async(req,res)=>{try{
 const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 let file=resolve(root,'.'+path);if(file!==root&&!file.startsWith(root+'/')){res.writeHead(403);res.end();return}
 if(path.endsWith('/'))file=join(file,'index.html');
 const bytes=await readFile(file);res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream'});res.end(bytes);
 }catch{res.writeHead(404);res.end('Not found')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true});
const slugs=['zednictvi','masaze','hospoda','uklidove-sluzby','zahradnictvi','psi-salon','home'];
const widths=[320,390,768,1024,1440];
const results=[];
await mkdir('demo-qa/screenshots',{recursive:true});
try{
 for(const slug of slugs)for(const width of widths){
  const page=await browser.newPage({viewport:{width,height:900},deviceScaleFactor:1,reducedMotion:'reduce'});
  const errors=[];const network=[];page.on('pageerror',e=>errors.push(String(e)));page.on('requestfailed',r=>network.push(r.url()));
  const entry={slug,width,issues:[],network};
  try{
   const response=await page.goto(origin+(slug==='home'?'/':'/ukazky/'+slug+'/'),{waitUntil:'domcontentloaded',timeout:30000});
   if(response?.status()!==200)entry.issues.push('HTTP '+response?.status());
   await page.evaluate(async()=>{await document.fonts.ready;for(const img of document.images)if(img.loading==='lazy')img.loading='eager'});
   await page.waitForFunction(()=>[...document.images].filter(i=>i.hasAttribute('src')).every(i=>i.complete),{},{timeout:20000}).catch(()=>{});
   const layout=await page.evaluate(()=>({
    viewport:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,
    brokenImages:[...document.images].filter(i=>i.hasAttribute('src')&&(!i.complete||!i.naturalWidth)).map(i=>i.getAttribute('src')),
    h1:document.querySelectorAll('h1').length,header:document.querySelector('header')?.getBoundingClientRect().width
   }));
   entry.layout=layout;if(layout.scrollWidth>layout.viewport+2)entry.issues.push('Horizontal overflow '+(layout.scrollWidth-layout.viewport)+'px');
   if(layout.h1!==1)entry.issues.push('Wrong H1 count');
   if(layout.brokenImages.length)entry.issues.push('Unavailable images: '+layout.brokenImages.length);
   if(slug==='home'){
    const dogPreview=page.locator('#ukazky .example.dog .demo-top');
    const dogLayout=await dogPreview.evaluate(el=>{
      const copy=el.querySelector('.demo-copy'),photo=el.querySelector('.dog-photo'),c=copy.getBoundingClientRect(),p=photo.getBoundingClientRect();
      const clipped=[...copy.children].some(child=>{const r=child.getBoundingClientRect();return r.left<c.left-1||r.right>c.right+1||r.top<c.top-1||r.bottom>c.bottom+1||child.scrollWidth>child.clientWidth+1;});
      return {copyRight:c.right,photoLeft:p.left,clipped,photoWidth:p.width,photoHeight:p.height};
    });
    entry.dogPreview=dogLayout;
    if(dogLayout.copyRight>dogLayout.photoLeft+1||dogLayout.clipped||dogLayout.photoWidth<65||dogLayout.photoHeight<150)entry.issues.push('Dog thumbnail copy overlaps photo or is clipped');
    if(await page.locator('.portfolio-card').count()!==2)entry.issues.push('Missing homepage portfolio cards');
    for(const card of await page.locator('.portfolio-card').all()){
      const box=await card.boundingBox();if(!box||box.x<0||box.x+box.width>width+2)entry.issues.push('Portfolio card overflows viewport');
    }
   }else{
    if(await page.locator('.demo-brand').getAttribute('href')!=='/')entry.issues.push('Wrong webodai logo target');
    for(const logo of await page.locator('header a.brand, footer a.brand').all())if(await logo.getAttribute('href')!=='/')entry.issues.push('Wrong demo logo target');
    if(slug==='hospoda'&&width>=1440){
     const photo=await page.locator('.hero-photo').evaluate(e=>({src:e.currentSrc,sizes:e.sizes}));
     if(photo.src.includes('/media/hostinec-720.webp')||photo.src.includes('/media/hostinec-1400.webp'))entry.issues.push('Low resolution pub hero selected');
    }
   }
   await page.screenshot({path:'demo-qa/screenshots/'+slug+'-'+width+'.png',fullPage:true,animations:'disabled',timeout:30000});
   const menu=page.locator('.mobile-menu summary');
   if(await menu.isVisible()){
    await menu.click();if(!await menu.evaluate(e=>e.closest('details').open))entry.issues.push('Mobile menu did not open');
    await page.keyboard.press('Escape');if(await menu.evaluate(e=>e.closest('details').open))entry.issues.push('Mobile menu did not close on Escape');
   }
   if(width===390&&slug!=='home'){
    const select=page.locator('#service-select');const service=page.locator('[data-service]').first();
    if(await select.count()&&await service.count()){
     const value=await service.getAttribute('data-service');await service.click();
     if(await select.inputValue()!==value)entry.issues.push('Service selection not transferred');
    }
    const form=page.locator('#demo-form');
    if(await form.count()){
     for(const input of await form.locator('input[required]').all())await input.fill('Testovací údaj');
     for(const area of await form.locator('textarea[required]').all())await area.fill('Testovací popis');
     const submit=form.locator('button[type=submit]');await submit.click();
     if(!(await page.locator('#result').textContent())?.includes('Žádné údaje nebyly odeslány'))entry.issues.push('Demo submit confirmation missing');
    }
    if(slug==='zednictvi'){
     await page.locator('.zoom-photo').first().click();if(!await page.locator('#photo-dialog').evaluate(d=>d.open))entry.issues.push('Lightbox did not open');
     await page.keyboard.press('Escape');if(await page.locator('#photo-dialog').evaluate(d=>d.open))entry.issues.push('Lightbox did not close');
    }
   }
  }catch(e){entry.issues.push(String(e))}
  entry.issues.push(...errors);results.push(entry);console.log(JSON.stringify(entry));await page.close();
 }
}finally{await browser.close();await new Promise(r=>server.close(r))}
await writeFile('demo-qa/results.json',JSON.stringify(results,null,2));
const failed=results.filter(x=>x.issues.length);
console.log((results.length-failed.length)+'/'+results.length+' browser checks passed');if(failed.length)process.exitCode=1;
