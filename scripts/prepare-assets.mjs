import { mkdir, readFile, writeFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

// Self-host optimized copies of the existing illustrative photos in the deployed output.
// A temporary source outage must not prevent deployment; keep the original URL in that case.
const photos = {
  '1756736668275-ac5d9171763b': 'truhlarstvi',
  '1781450090585-1a511b7066d9': 'kadernictvi',
  '1740813626378-b690093fcbe6': 'kavarna',
  '1788330936999-21624e87edb4': 'zednictvi',
  '1768321918210-a775e4c88f08': 'rekonstrukce',
  '1793286528958-f11858e55856': 'dlazba',
  '1763485956292-6fb531f01b0c': 'koupelna',
  '1758063800058-473d9071937a': 'masaze',
  '1745327883290-1e9c6447b938': 'masazni-studio',
  '1757689314932-bec6e9c39e51': 'masaz-detail',
  '1757695099881-c890996d9e39': 'hostinec',
  '1723623121806-7a31e9a7b28e': 'hostinec-pivo',
  '1678684279246-96e6afb970f2': 'hostinec-jidlo',
  '1716738703767-e277c57b2a90': 'detailing-auto',
  '1780558852669-1bd1ae615506': 'detailing-lak',
  '1652453822981-653a9a522a5b': 'detailing-interier',
  '1686178827149-6d55c72d81df': 'uklid-calouneni',
  '1642505172378-a6f5e5b15580': 'uklid-kuchyne',
  'pexels-9462746': 'uklid-hero',
  'pexels-5591900': 'uklid-domacnosti',
  'pexels-10567271': 'uklid-kancelare',
  'pexels-9462313': 'uklid-generalni',
  'pexels-9462734': 'uklid-okna',
  'pexels-7174109': 'zahrada-hero',
  'pexels-7174106': 'zahrada-kvetiny',
  'pexels-27176758': 'zahrada-vysadba',
  'pexels-38936348': 'zahrada-udrzba',
  'pexels-36684713': 'zahrada-cesta',
  'pexels-6231854': 'zahrada-detail',
  'pexels-18063895': 'psi-salon-hero',
  'pexels-6816870': 'psi-salon-strih',
  'pexels-19145881': 'psi-salon-koupani',
  'pexels-8498534': 'psi-salon-srst',
  'pexels-6131568': 'psi-salon-pece'
};
const directory = 'dist/media';
await mkdir(directory, { recursive: true });
// Approved locally stored hero assets. Preserve full resolution; generate smaller responsive files.
for (const [name,widths] of [['garden-hero-approved',[720,1100]],['salon-hero-approved',[720]]]) {
  for (const width of widths) {
    await sharp(join(directory,name+'.webp')).resize({width,withoutEnlargement:true})
      .webp({quality:83,alphaQuality:100}).toFile(join(directory,name+'-'+width+'.webp'));
  }
}
// Reuse the already installed, self-hosted variable font for the cleaning demo.
for (const subset of ['latin', 'latin-ext']) {
  try {
    const font = await readFile('node_modules/@fontsource-variable/manrope/files/manrope-'+subset+'-wght-normal.woff2');
    await writeFile(join(directory,'manrope-'+subset+'.woff2'),font);
  } catch (error) {
    console.warn('Manrope '+subset+': '+error.message);
  }
}

const available = new Map();
for (const [id, name] of Object.entries(photos)) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const pid = id.startsWith('pexels-') ? id.slice(7) : null;
      const largeHero = name === 'hostinec';
      const targetWidth = largeHero ? 2560 : 1400;
      const url = pid ? 'https://images.pexels.com/photos/'+pid+'/pexels-photo-'+pid+'.jpeg?auto=compress&cs=tinysrgb&w=1400' : 'https://images.unsplash.com/photo-' + id + '?fit=crop&w=' + targetWidth + '&q=' + (largeHero ? 95 : 83) + '&fm=webp';
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const input = Buffer.from(await response.arrayBuffer());
      await sharp(input).resize({width:targetWidth,withoutEnlargement:true}).webp({quality:largeHero ? 90 : 79}).toFile(join(directory,name+'.webp'));
      if (largeHero) await sharp(input).resize({width:1400,withoutEnlargement:true}).webp({quality:86}).toFile(join(directory,name+'-1400.webp'));
      await sharp(input).resize({width:720,withoutEnlargement:true}).webp({quality:76}).toFile(join(directory,name+'-720.webp'));
      available.set(id,name);
      break;
    } catch (error) {
      console.warn('Photo '+name+': '+error.message);
    }
  }
}
async function rewrite(dir) {
  for (const entry of await readdir(dir,{withFileTypes:true})) {
    const path=join(dir,entry.name);
    if(entry.isDirectory()) await rewrite(path);
    else if(entry.name.endsWith('.html')) {
      let html=await readFile(path,'utf8');
      for(const [id,name] of available) {
        const pid=id.startsWith('pexels-')?id.slice(7):null;
        const pattern=pid?new RegExp('src="https://images\\.pexels\\.com/photos/'+pid+'/pexels-photo-'+pid+'\\.jpeg[^"]*"','g'):new RegExp('src="https://images\\.unsplash\\.com/photo-'+id+'[^"]*"','g');
        if (name === 'hostinec') {
          html=html.replace(/<img\b[^>]*>/gi, tag => {
            if (!pattern.test(tag)) { pattern.lastIndex=0; return tag; }
            pattern.lastIndex=0;
            const full=/\bclass="[^"]*\bhero-photo\b/.test(tag);
            return tag.replace(pattern, 'src="/media/hostinec.webp" srcset="/media/hostinec-720.webp 720w, /media/hostinec-1400.webp 1400w, /media/hostinec.webp 2560w" sizes="'+(full?'100vw':'(max-width: 700px) 100vw, 650px')+'"');
          });
        } else {
          html=html.replace(pattern, 'src="/media/'+name+'.webp" srcset="/media/'+name+'-720.webp 720w, /media/'+name+'.webp 1400w" sizes="(max-width: 700px) 100vw, 650px"');
        }
      }
      await writeFile(path,html);
    }
  }
}
await rewrite('dist');

// Social preview: real PNG (1200 × 630), suitable for social sharing.
const card=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#fff5ee"/><rect x="895" width="305" height="630" fill="#c43a0d"/>
<g fill="#191a1b" font-family="DejaVu Sans, sans-serif"><text x="70" y="106" font-size="40" font-weight="bold">webodai<tspan fill="#c43a0d">.cz</tspan></text>
<text x="70" y="224" font-size="57" font-weight="bold">Web od umělé</text><text x="70" y="292" font-size="57" font-weight="bold">inteligence.</text>
<text x="70" y="366" font-size="43" font-weight="bold" fill="#c43a0d">Bez práce pro vás.</text>
<text x="70" y="472" font-size="70" font-weight="bold">2 000 Kč</text><text x="73" y="522" font-size="26">Web na klíč • .cz doména • hosting</text></g>
<rect x="915" y="155" width="248" height="288" rx="14" fill="#fff"/><path d="M915 193h248" stroke="#dedbd7"/><g fill="#c9c4bf"><circle cx="934" cy="174" r="4"/><circle cx="947" cy="174" r="4"/><circle cx="960" cy="174" r="4"/></g>
<rect x="934" y="212" width="210" height="103" rx="4" fill="#f3d9c8"/><rect x="945" y="230" width="104" height="13" rx="3" fill="#292522"/><rect x="945" y="253" width="77" height="8" rx="3" fill="#74665c"/><rect x="945" y="279" width="66" height="19" rx="4" fill="#c43a0d"/><rect x="1060" y="224" width="72" height="80" rx="4" fill="#bba08a"/><rect x="934" y="332" width="61" height="78" rx="4" fill="#eeeae5"/><rect x="1008" y="332" width="61" height="78" rx="4" fill="#eeeae5"/><rect x="1082" y="332" width="61" height="78" rx="4" fill="#eeeae5"/></svg>`);
await sharp(card).png().toFile(join(directory,'social-preview.png'));
// Stable square PNG favicon for search engines, generated from the existing brand mark.
await sharp('dist/favicon.svg').resize(64,64).png().toFile('dist/favicon.png');

// Publish homepage assets under content-addressed paths so browsers/CDN cannot
// pair a new HTML page with cached CSS/JS from an older deployment.
// Keep original public paths available for other pages.
const pages = ['dist/index.html', 'dist/podklady/index.html'];
const htmlPages = await Promise.all(pages.map(path=>readFile(path,'utf8')));
for (const name of ['site.css', 'landing-refresh.css', 'site.js']) {
  const bytes = await readFile(join('dist', name));
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 16);
  const dot = name.lastIndexOf('.');
  const versioned = name.slice(0, dot) + '-' + hash + name.slice(dot);
  await writeFile(join('dist', versioned), bytes);
  for(let i=0;i<htmlPages.length;i++)htmlPages[i]=htmlPages[i].replaceAll('="/' + name + '"', '="/' + versioned + '"');
}
await Promise.all(pages.map((path,i)=>writeFile(path,htmlPages[i])));
