import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { buildBlog } from './blog-renderer.mjs';

const data=JSON.parse(await readFile('content/blog/articles.json','utf8'));
const released=JSON.parse(await readFile('content/blog/published.json','utf8'));
const sitemap=await readFile('dist/sitemap.xml','utf8');
const output=buildBlog(data,released,Date.now(),sitemap);
const versioned={};
for(const name of ['blog.css','blog.js']){
 const bytes=await readFile(join('dist',name));
 const dot=name.lastIndexOf('.');const dest=name.slice(0,dot)+'-'+createHash('sha256').update(bytes).digest('hex').slice(0,16)+name.slice(dot);
 await writeFile(join('dist',dest),bytes);versioned[name]=dest;
}
// Remove the placeholder and never include unpublished articles in the built website.
await rm('dist/blog',{recursive:true,force:true});await rm('dist/media/blog',{recursive:true,force:true});
for(const [path,html] of Object.entries(output.files)){
 const out=join('dist',path);await mkdir(dirname(out),{recursive:true});await writeFile(out,html.replaceAll('BLOG_STYLE',versioned['blog.css']).replaceAll('BLOG_SCRIPT',versioned['blog.js']));
}
await mkdir('dist/media/blog',{recursive:true});
for(const [slug,svg] of Object.entries(output.covers)){
 await sharp(Buffer.from(svg)).webp({quality:86}).toFile(join('dist/media/blog',slug+'.webp'));
 await sharp(Buffer.from(svg)).png().toFile(join('dist/media/blog',slug+'.png'));
}
console.log('Published blog articles:',output.active.join(', ')||'none');
