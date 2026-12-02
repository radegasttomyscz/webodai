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
for (const [name,widths] of [['garden-hero-approved',[360,540,720,1100]],['salon-hero-approved',[240,360,480,720]]]) {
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
      // Smaller copies for homepage portfolio cards, without touching demo heroes.
      if (['zednictvi','masaze','hostinec','uklid-hero','uklid-domacnosti'].includes(name)) {
        for (const width of [240,480]) await sharp(input).resize({width,withoutEnlargement:true}).webp({quality:79}).toFile(join(directory,name+'-'+width+'.webp'));
      }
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
      const homepage=path===join('dist','index.html');
      for(const [id,name] of available) {
        const pid=id.startsWith('pexels-')?id.slice(7):null;
        const pattern=pid?new RegExp('src="https://images\\.pexels\\.com/photos/'+pid+'/pexels-photo-'+pid+'\\.jpeg[^"]*"','g'):new RegExp('src="https://images\\.unsplash\\.com/photo-'+id+'[^"]*"','g');
        if (homepage && ['zednictvi','masaze','hostinec','uklid-hero','uklid-domacnosti'].includes(name)) {
          html=html.replace(pattern,'src="/media/'+name+'-480.webp" srcset="/media/'+name+'-240.webp 240w, /media/'+name+'-480.webp 480w, /media/'+name+'-720.webp 720w" sizes="(max-width: 580px) 42vw, (max-width: 899px) 22vw, 15vw"');
        } else if (name === 'hostinec') {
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

// Social preview: use the same approved photographs as the homepage portfolio.
// Both files already exist in dist/media before this step; no network dependency.
const gardenPreview = await sharp(join(directory,'garden-hero-approved.webp'))
  .resize(520,235,{fit:'cover',position:'centre'}).jpeg({quality:90}).toBuffer();
const dogPreview = await sharp(join(directory,'salon-hero-approved.webp'))
  .resize(215,166,{fit:'cover',position:'centre'}).jpeg({quality:90}).toBuffer();
const card = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
  <linearGradient id="warm" x2="1" y2="1"><stop stop-color="#fff5ec"/><stop offset="1" stop-color="#f6dfcf"/></linearGradient>
  <linearGradient id="shade"><stop stop-color="#152a1c" stop-opacity=".85"/><stop offset="1" stop-color="#152a1c" stop-opacity=".05"/></linearGradient>
  <clipPath id="garden"><rect x="610" y="146" width="520" height="235" rx="3"/></clipPath>
  <clipPath id="dog"><rect x="946" y="403" width="215" height="166" rx="3"/></clipPath>
</defs>
<rect width="1200" height="630" fill="#242224"/>
<path d="M578 0H1200V630H578Z" fill="url(#warm)"/>
<circle cx="1195" cy="10" r="195" fill="#eac4ad" opacity=".55"/>
<g font-family="DejaVu Sans, sans-serif">
  <text x="54" y="83" font-size="35" font-weight="700" fill="#fff">webodai<tspan fill="#ff895c">.cz</tspan></text>
  <text x="56" y="146" font-size="17" font-weight="700" letter-spacing="1.6" fill="#ffb99c">PRO ŽIVNOSTNÍKY A MALÉ FIRMY</text>
  <text x="51" y="226" font-size="62" font-weight="700" fill="#fff">Vlastní web.</text>
  <text x="51" y="295" font-size="62" font-weight="700" fill="#fff">Na klíč.</text>
  <rect x="53" y="324" width="450" height="114" rx="13" fill="#ff895c"/>
  <text x="74" y="410" font-size="79" font-weight="700" fill="#242224">2 000 Kč</text>
  <text x="56" y="483" font-size="23" fill="#fff">.cz doména na první rok v ceně</text>
  <text x="56" y="518" font-size="23" fill="#fff">Hosting a SSL zdarma</text>
  <text x="56" y="581" font-size="23" font-weight="700" fill="#ff895c">Prohlédněte si ukázky →</text>
  <text x="611" y="66" font-size="17" font-weight="700" letter-spacing="1.4" fill="#70422d">UKÁZKY WEBOVÉHO DESIGNU</text>
  <rect x="608" y="92" width="540" height="316" rx="15" fill="#382a22" opacity=".13"/>
  <rect x="598" y="82" width="544" height="314" rx="13" fill="#fff"/>
  <circle cx="621" cy="101" r="4" fill="#e8a68b"/><circle cx="635" cy="101" r="4" fill="#c6c5bd"/><circle cx="649" cy="101" r="4" fill="#c6c5bd"/>
  <path d="M598 116H1142" stroke="#e8e4de"/>
  <text x="613" y="138" font-size="18" font-family="Georgia, serif" font-weight="700" fill="#39533d">kořeny</text>
  <text x="1001" y="136" font-size="10" fill="#39533d">Služby · Kontakt</text>
  <image x="610" y="146" width="520" height="235" clip-path="url(#garden)" xlink:href="data:image/jpeg;base64,${gardenPreview.toString('base64')}"/>
  <rect x="610" y="146" width="520" height="235" rx="3" fill="url(#shade)"/>
  <text x="636" y="196" font-size="12" font-weight="700" fill="#f3edc8">NÁVRHY · REALIZACE · ÚDRŽBA</text>
  <text x="635" y="245" font-size="34" font-family="Georgia, serif" fill="#fff">Zahrada, ve které</text>
  <text x="635" y="282" font-size="34" font-family="Georgia, serif" font-style="italic" fill="#fff">je dobře.</text>
  <rect x="635" y="307" width="171" height="31" rx="3" fill="#f5f0d9"/><text x="647" y="327" font-size="11" font-weight="700" fill="#38513b">Probrat vaši zahradu</text>
  <rect x="733" y="370" width="446" height="221" rx="14" fill="#382a22" opacity=".16"/>
  <rect x="723" y="361" width="450" height="220" rx="12" fill="#fff"/>
  <text x="739" y="389" font-size="19" font-weight="700" fill="#42342d">chlup<tspan fill="#c45c45">&amp;</tspan>střih</text>
  <text x="1092" y="389" font-size="10" font-weight="700" fill="#966b58">PSÍ SALON</text>
  <rect x="735" y="403" width="211" height="166" rx="3" fill="#f8e6d9"/>
  <image x="946" y="403" width="215" height="166" clip-path="url(#dog)" xlink:href="data:image/jpeg;base64,${dogPreview.toString('base64')}"/>
  <text x="748" y="429" font-size="10" font-weight="700" fill="#9d5140">PÉČE O SRST</text>
  <text x="748" y="457" font-size="19" font-weight="700" fill="#392f2b">Péče, po které</text>
  <text x="748" y="480" font-size="19" font-weight="700" fill="#392f2b">je pejsek</text>
  <text x="748" y="503" font-size="19" font-weight="700" fill="#9d5140">v pohodě.</text>
  <rect x="748" y="524" width="142" height="26" rx="4" fill="#9d5140"/><text x="757" y="541" font-size="10" font-weight="700" fill="#fff">Domluvit termín →</text>
  <text x="611" y="610" font-size="13" fill="#70422d">Ilustrační návrhy webů</text>
</g></svg>`);
const socialPng = await sharp(card).png().toBuffer();
// New URL avoids stale social platform caches; preserve original for old shares.
await Promise.all(['social-preview.png','social-preview-v2.png'].map(name=>writeFile(join(directory,name),socialPng)));
// Stable square PNG favicon for search engines, generated from the existing brand mark.
await sharp('dist/favicon.svg').resize(64,64).png().toFile('dist/favicon.png');
await sharp('dist/favicon.svg').resize(256,256).png().toFile(join(directory,'brand-logo.png'));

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
