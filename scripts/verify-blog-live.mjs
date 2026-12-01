import { readFile } from 'node:fs/promises';
const expected=Object.keys(JSON.parse(await readFile('content/blog/published.json','utf8')));
if(expected.length===0){console.log('No released articles to verify.');process.exit(0)}
for(let attempt=0;attempt<24;attempt++){
 try{
   const response=await fetch('https://webodai.cz/sitemap.xml?blog-check='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(10000)});
   const xml=await response.text();
   if(response.ok&&expected.every(s=>xml.includes('https://webodai.cz/blog/'+s+'/'))){
     console.log('Production sitemap contains all released articles.');process.exit(0);
   }
 }catch(error){console.warn(error.message)}
 await new Promise(resolve=>setTimeout(resolve,15000));
}
throw Error('Production sitemap not updated; inspect Cloudflare Pages deployment or trigger a new deploy manually.');
