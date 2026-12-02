// Read-only production acceptance of released articles. Never publish or submit anything here.
import { readFile } from 'node:fs/promises';
const origin='https://webodai.cz';
const expected=Object.keys(JSON.parse(await readFile('content/blog/published.json','utf8')));
const data=JSON.parse(await readFile('content/blog/articles.json','utf8'));
const future=data.articles.map(a=>a.slug).filter(s=>!expected.includes(s));
async function get(path){return fetch(origin+path+'?blog-check='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(10000)})}
function requireOK(ok,msg){if(!ok)throw Error(msg)}
async function check(){
 const sitemap=await get('/sitemap.xml'),xml=await sitemap.text();requireOK(sitemap.ok,'Sitemap HTTP '+sitemap.status);
 const listing=await get('/blog/'),html=await listing.text();requireOK(listing.ok,'Blog HTTP '+listing.status);
 requireOK(html.includes('href="'+origin+'/blog/"'),'Blog canonical absent');
 requireOK(expected.length?!html.includes('content="noindex,follow"'):html.includes('content="noindex,follow"'),'Blog indexability inconsistent with release manifest');
 for(const slug of expected){
  const path='/blog/'+slug+'/';requireOK(xml.includes('<loc>'+origin+path+'</loc>'),'Missing sitemap entry: '+slug);
  requireOK(html.includes('href="'+path+'"'),'Article absent from listing: '+slug);
  const r=await get(path),h=await r.text();
  requireOK(r.ok&&!h.includes('content="noindex,follow"'),'Article HTTP/indexability: '+slug);
  requireOK(h.includes('href="'+origin+path+'"')&&h.includes('"BlogPosting"')&&h.includes('article:published_time'),'Article metadata missing: '+slug);
  for(const ext of ['webp','png']){
   const image=await get('/media/blog/'+slug+'.'+ext);requireOK(image.ok&&image.headers.get('content-type')?.includes('image/'+ext),'Cover missing: '+slug+'.'+ext);
   await image.body?.cancel();
  }
 }
 for(const slug of future){
  const path='/blog/'+slug+'/';requireOK(!xml.includes('<loc>'+origin+path+'</loc>'),'Unreleased article in sitemap: '+slug);
  const r=await get(path);requireOK(r.status===404,'Unreleased article HTTP '+r.status+': '+slug);await r.body?.cancel();
 }
 console.log('Production blog verified: '+expected.length+' released; '+future.length+' unreleased URLs return 404. Listing, sitemap, metadata and covers checked.');
}
let last;
for(let attempt=0;attempt<(expected.length?16:1);attempt++){
 try{await check();process.exit(0)}catch(e){last=e;console.warn('Blog verification attempt '+(attempt+1)+': '+e.message)}
 if(attempt<15&&expected.length)await new Promise(r=>setTimeout(r,15000));
}
throw last;
