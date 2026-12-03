import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { buildBlog } from './blog-renderer.mjs';
const data=JSON.parse(await readFile(new URL('../content/blog/articles.json',import.meta.url),'utf8'));
const sitemap=await readFile(new URL('../public/sitemap.xml',import.meta.url),'utf8');
const ordered=[...data.articles].sort((a,b)=>Date.parse(a.publishAt)-Date.parse(b.publishAt));
const manifest=Object.fromEntries(ordered.map(a=>[a.slug,a.publishAt]));
test('unique valid schedules, headings and sources',()=>{
 assert.equal(new Set(ordered.map(a=>a.slug)).size,ordered.length);
 for(const a of ordered){
   assert.match(a.slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);assert.ok(Number.isFinite(Date.parse(a.publishAt)));
   assert.ok(a.title&&a.desc&&a.seo&&a.blocks.length>0&&Array.isArray(a.sources)&&(a.imported2027||a.sources.length));
   for(const b of a.blocks.filter(b=>b.type==='table'))assert.ok(b.rows.every(r=>r.length===b.rows[0].length));
 }
});
test('unreleased articles stay private on the website even after their scheduled date',()=>{
 const empty=buildBlog(data,{},Date.parse('2100-01-01'),sitemap);
 assert.deepEqual(empty.active,[]);
 assert.deepEqual(Object.keys(empty.covers),[]);
 assert.match(empty.files['blog/index.html'],/noindex,follow/);
 assert.equal(Object.keys(empty.files).length,2);
});
for(const [i,a] of ordered.entries())test('release boundary: '+a.slug,()=>{
 const time=Date.parse(a.publishAt);
 const before=buildBlog(data,manifest,time-1,sitemap),after=buildBlog(data,manifest,time,sitemap);
 assert.equal(before.active.length,i);assert.equal(after.active.length,i+1);
 for(const x of ordered){
   const published=after.active.includes(x.slug);
   assert.equal(Boolean(after.files['blog/'+x.slug+'/index.html']),published);
   assert.equal(Boolean(after.covers[x.slug]),published);
   assert.equal(after.files['sitemap.xml'].includes('/blog/'+x.slug+'/'),published);
   if(!published)for(const page of Object.values(after.files))assert.ok(!page.includes('href="/blog/'+x.slug+'/'));
 }
 for(const [path,page] of Object.entries(after.files)){
   if(!path.endsWith('.html'))continue;
   assert.equal((page.match(/<h1(?:\s|>)/g)||[]).length,1);
   assert.ok(!page.includes('undefined'));
 }
 assert.match(after.files['blog/index.html'],/index,follow,max-image-preview:large/);
 assert.ok(after.files['sitemap.xml'].includes('https://webodai.cz/blog/'));
});
test('all original nonblog sitemap entries survive',()=>{
 const output=buildBlog(data,manifest,Date.parse('2100-01-01'),sitemap);
 for(const m of sitemap.matchAll(/<loc>(.*?)<\/loc>/g))if(!m[1].includes('/blog/'))assert.ok(output.files['sitemap.xml'].includes(m[1]));
});

test('2027 editorial calendar and imported metadata, FAQ, and source links',()=>{
 const next=ordered.filter(a=>a.imported2027);assert.equal(next.length,30);
 assert.equal(next.reduce((n,a)=>n+a.faq.length,0),109);
 const dates=['01-05','01-19','02-02','02-09','02-23','03-09','03-23','03-30','04-13','04-27','05-11','05-18','06-01','06-15','06-29','07-06','07-20','08-03','08-17','08-24','09-07','09-21','10-05','10-12','10-26','11-09','11-23','11-30','12-14','12-28'];
 for(const [i,a] of next.entries()){
  assert.ok(a.publishAt.startsWith('2027-'+dates[i]+'T08:15:00'));
  const time=Date.parse(a.publishAt);
  const local=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Prague',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(time));
  assert.match(local,/Tue.*08:15/);
  const out=buildBlog(data,manifest,time,sitemap),page=out.files['blog/'+a.slug+'/index.html'];
  assert.match(page,/"@type":"FAQPage"/);assert.match(page,/"@type":"Article"/);
  assert.ok(page.includes('"datePublished":"'+a.publishAt+'"'));
  assert.ok(!page.includes('SEO údaje pro publikaci'));
  const prose=page.split('<div class="prose">')[1].split('<div class="author-note">')[0];
  const tomys=prose.includes('href="https://www.tomys.cz" target="_blank" rel="noopener"');
  assert.equal(tomys,[12,14,28].includes(i),a.slug);
  for(const b of a.blocks.filter(b=>b.type==='rich')){
   assert.ok(!/<(?:script|iframe|object|embed)\b|\son[a-z]+\s*=/i.test(b.html),a.slug);
   for(const m of b.html.matchAll(/href="\/blog\/([a-z0-9-]+)\/"/g)){
    const target=ordered.find(x=>x.slug===m[1]);assert.ok(target&&Date.parse(target.publishAt)<time,a.slug+' -> '+m[1]);
    assert.ok(page.includes('href="/blog/'+m[1]+'/"'));
   }
  }
  assert.ok(out.covers[a.slug].includes('width="1200" height="630"'));
 }
});

test('newly released related article links back from an earlier article without exposing future URLs',()=>{
 const first=ordered.find(a=>a.imported2027),earlier=first.related[0],time=Date.parse(first.publishAt);
 const before=buildBlog(data,manifest,time-1,sitemap),after=buildBlog(data,manifest,time,sitemap);
 const path='blog/'+earlier+'/index.html';
 assert.ok(!before.files[path].includes('href="/blog/'+first.slug+'/'));
 assert.ok(after.files[path].includes('href="/blog/'+first.slug+'/'));
});
