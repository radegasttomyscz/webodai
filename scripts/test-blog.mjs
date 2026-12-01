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
   assert.ok(a.title&&a.desc&&a.seo&&a.blocks.length>0&&a.sources.length);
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
