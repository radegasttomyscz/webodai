// Synthetic regression tests. All outbound requests are intercepted; no mail, no real data.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { onRequestGet, onRequestPost } from '../functions/api/poptavka.js';
const env={RESEND_API_KEY:'synthetic',MAIL_FROM:'test@example.invalid',TURNSTILE_SECRET_KEY:'synthetic',TURNSTILE_SITE_KEY:'public-test'};
const common={company:'TEST – Fiktivní firma',ico:'00000000',industry:'Řemeslo',contact:'Testovací kontakt',email:'client@example.invalid',business:'ano','cf-turnstile-response':'synthetic'};
const brief={kind:'brief',reference:'SIM-001',publicName:'Testovací dílna',services:'Montáž polic',assetsRights:'ano',publicEmail:'public@example.invalid',address:'INTERNI-ADRESA',description:'Veřejný popis'};
function form(values={},extra=[]){const f=new FormData();for(const [k,v] of Object.entries({...common,...values}))if(v!==null)f.append(k,v);for(const [k,v] of extra)f.append(k,v);return f;}
async function call(f,{origin='https://webodai.cz',config=env,verified=true,hostname='webodai.cz',ownerOK=true,ackOK=true}={}){
 const original=globalThis.fetch,mail=[];let verifyCalls=0;
 globalThis.fetch=async (url,options)=>{
  if(url==='https://challenges.cloudflare.com/turnstile/v0/siteverify'){verifyCalls++;return Response.json({success:verified,hostname});}
  if(url==='https://api.resend.com/emails'){mail.push(JSON.parse(options.body));return Response.json({}, {status:(mail.length===1?ownerOK:ackOK)?200:500});}
  throw Error('Unexpected external request: '+url);
 };
 try{const response=await onRequestPost({request:new Request('https://webodai.cz/api/poptavka',{method:'POST',headers:{Origin:origin},body:f}),env:config});return {status:response.status,body:await response.json(),mail,verifyCalls};}
 finally{globalThis.fetch=original;}
}
test('GET exposes only readiness and public key',async()=>{const r=onRequestGet({env});assert.deepEqual(await r.json(),{ready:true,siteKey:'public-test'});assert.match(r.headers.get('cache-control'),/no-store/);});
test('A: base enquiry and correct reply-to, separate acknowledgements',async()=>{const x=await call(form());assert.equal(x.status,200);assert.deepEqual(x.body,{ok:true,confirmation:true});assert.equal(x.mail.length,2);assert.match(x.mail[0].text,/2000 Kč/);assert.equal(x.mail[0].reply_to,common.email);assert.deepEqual(x.mail[1].to,[common.email]);assert.equal(x.mail[1].reply_to,'info@tomys.cz');});
test('B: current prices replace stale prices; annual care separate; duplicate extra counted once',async()=>{const x=await call(form({},[['extras','Návrh jednoduchého loga – 900 Kč'],['extras','Návrh jednoduchého loga – 400 Kč'],['extras','QR kód s odkazem na web'],['extras','Roční péče o provoz'],['extras','Firemní e-mail na vlastní doméně']]));assert.equal(x.status,200);assert.match(x.mail[0].text,/2500 Kč/);assert.match(x.mail[0].text,/599 Kč od druhého roku/);assert.match(x.mail[0].text,/cena dohodou/);});
test('A: brief contains AI export but excludes private contacts and billing',async()=>{const x=await call(form({...brief,formEmail:'private@example.invalid',photoLink:'https://private.example.invalid/token'},[['features','Kontaktní formulář']]));assert.equal(x.status,200);const a=x.mail[0].attachments.find(a=>a.filename==='zadani-webu.md');const md=Buffer.from(a.content,'base64').toString('utf8');assert.match(md,/Testovací dílna/);assert.match(md,/Montáž polic/);assert.match(md,/public@example.invalid/);for(const s of ['private@example.invalid','client@example.invalid','INTERNI-ADRESA','private.example.invalid','00000000','Testovací kontakt'])assert.ok(!md.includes(s),s);assert.match(x.mail[0].subject,/SIM-001/);});
test('B: brief accepts image and exports renamed attachment',async()=>{const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/l2cAAAAASUVORK5CYII=','base64');const x=await call(form(brief,[['photos',new File([png],'test.png',{type:'image/png'})]]));assert.equal(x.status,200);assert.equal(x.mail[0].attachments[0].filename,'podklad-1.png');assert.match(Buffer.from(x.mail[0].attachments[1].content,'base64').toString(),/podklad-1.png/);});
test('C: incomplete conditional brief rejected before external calls',async()=>{const x=await call(form(brief,[['features','Kontaktní formulář']]));assert.equal(x.status,400);assert.equal(x.verifyCalls,0);assert.equal(x.mail.length,0);});
test('invalid origin rejected',async()=>{const x=await call(form(),{origin:'https://other.invalid'});assert.equal(x.status,403);assert.equal(x.mail.length,0);});
test('missing business confirmation rejected',async()=>{const x=await call(form({business:null}));assert.equal(x.status,400);assert.equal(x.mail.length,0);});
test('invalid token or hostname rejected',async()=>{for(const opts of [{verified:false},{hostname:'other.invalid'}]){const x=await call(form(),opts);assert.equal(x.status,400);assert.equal(x.mail.length,0);}});
test('unsupported photo and oversized photo rejected',async()=>{for(const [file,status] of [[new File(['test'],'test.txt',{type:'text/plain'}),400],[new File([new Uint8Array(6*1024*1024+1)],'large.png',{type:'image/png'}),413]]){const x=await call(form({},[['photos',file]]));assert.equal(x.status,status);assert.equal(x.mail.length,0);}});
test('owner mail failure is not reported as success',async()=>{const x=await call(form(),{ownerOK:false});assert.equal(x.status,502);assert.equal(x.mail.length,1);});
test('ack failure does not instruct a duplicate owner submission',async()=>{const x=await call(form(),{ackOK:false});assert.equal(x.status,200);assert.deepEqual(x.body,{ok:true,confirmation:false});assert.equal(x.mail.length,2);});
test('missing server configuration rejected',async()=>{const x=await call(form(),{config:{}});assert.equal(x.status,503);assert.equal(x.mail.length,0);});
