import { readFile,writeFile,readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

// Keep a single canonical navigation template. All links resolve from any page.
export const header='<header id="site-header"><nav class="shared-nav" aria-label="Hlavní navigace"><a class="shared-brand" href="/" aria-label="webodai.cz – úvod">webodai<span>.cz</span></a><div class="shared-links"><a href="/">Domů</a><a class="shared-secondary" href="/#postup">Jak to funguje</a><a class="shared-secondary" href="/#ukazky">Ukázky</a><a class="shared-secondary" href="/#cena">Cena</a><a href="/blog/">Blog</a><a class="shared-cta" href="/#poptavka">Poptat web →</a></div></nav></header>';
export function applyHeader(html,style){
 const matches=html.match(/<header(?:\s[^>]*)?>[\s\S]*?<\/header>/g)||[];
 if(matches.length!==1)throw Error('Expected exactly one page header, got '+matches.length);
 if(!html.includes('</head>'))throw Error('Missing head');
 return html.replace(matches[0],header).replace(/<link\b[^>]*\brel=["'](?:shortcut )?icon["'][^>]*>/gi,'').replace('</head>','<link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="stylesheet" href="/'+style+'"></head>');
}
const bytes=await readFile('dist/site-header.css');
const style='site-header-'+createHash('sha256').update(bytes).digest('hex').slice(0,16)+'.css';
await writeFile(join('dist',style),bytes);
const pages=['dist/index.html','dist/podklady/index.html','dist/obchodni-podminky/index.html','dist/ochrana-osobnich-udaju/index.html','dist/404.html'];
async function collect(dir){for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())await collect(p);else if(e.name==='index.html')pages.push(p)}}
await collect('dist/blog');
for(const p of pages){const html=await readFile(p,'utf8');await writeFile(p,applyHeader(html,style))}
console.log('Shared site header:',pages.length,'pages');
