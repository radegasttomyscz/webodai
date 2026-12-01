import { readFile, writeFile } from 'node:fs/promises';
const articles=JSON.parse(await readFile('content/blog/articles.json','utf8')).articles;
const manifestPath='content/blog/published.json';
const current=JSON.parse(await readFile(manifestPath,'utf8'));
const now=new Date();
const slugs=new Set();
for(const a of articles){
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(a.slug)||slugs.has(a.slug)||!Number.isFinite(Date.parse(a.publishAt)))throw Error('Invalid article schedule: '+a.slug);
 slugs.add(a.slug);
}
for(const a of articles)if(!Object.hasOwn(current,a.slug)&&Date.parse(a.publishAt)<=now.getTime()){
 current[a.slug]=now.toISOString();console.log('Releasing:',a.slug);
}
await writeFile(manifestPath,JSON.stringify(current,null,2)+'\n');
console.log('Published:',Object.keys(current).length,'/',articles.length);
