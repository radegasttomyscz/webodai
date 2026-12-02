/* Enquiry and client brief: progressive enhancement, validated submission, explicit local draft. */
(()=>{
"use strict";
const form=document.querySelector("#poptavka-form");if(!form)return;
const $=s=>form.querySelector(s),all=s=>[...form.querySelectorAll(s)];
const brief=form.elements.kind?.value==="brief";
const status=$("#form-status"),submit=$("#submit-request"),fallback=$("#email-fallback"),challenge=$("#challenge"),files=form.elements.photos,attachmentStatus=$("#attachment-status"),clearPhotos=$("#clear-photos");
const sendLabel=brief?"Odeslat podrobné zadání →":"Odeslat nezávaznou poptávku →",sendingLabel=brief?"Odesílám zadání…":"Odesílám poptávku…";
let mode="loading",widgetId=null,sending=false,loadTimer,requestId=0,step=0,completed=false,objectUrls=[],initialized=false;
const labels={reference:"Číslo zakázky / faktury",company:"Fakturační název firmy",ico:"IČO",contact:"Kontaktní osoba",email:"E-mail pro komunikaci",address:"Fakturační adresa",publicName:"Veřejný název firmy",publicLegal:"Identifikační údaje ke zveřejnění",industry:"Obor",services:"Služby a nabídka",description:"O firmě",audience:"Cíloví zákazníci a oblast",cta:"Hlavní cíl webu",publicEmail:"Veřejný e-mail",publicPhone:"Veřejný telefon",hours:"Otevírací doba",websiteContact:"Další veřejné kontakty",features:"Požadované funkce",formEmail:"Interní e-mail pro doručování",formOptions:"Volby formuláře",formFields:"Další pole formuláře",mapAddress:"Veřejná adresa provozovny",mapLink:"Odkaz na mapu",publicPrices:"Veřejný ceník",reviews:"Reference",socials:"Sociální sítě",galleryNotes:"Fotogalerie",style:"Vzhled / barvy",examples:"Inspirace",domainStatus:"Stav domény",domain:"Doména",photoLink:"Odkaz na podklady",extras:"Doplňkové služby",mailboxes:"Požadované schránky",reviewUrl:"Odkaz na Google recenze",qrUrl:"Cíl QR kódu",logoText:"Text loga",logoStyle:"Představa o logu",profileDetails:"Firemní profily a sociální sítě",notes:"Další požadavky",assetsRights:"Oprávnění k podkladům",business:"Podnikatelská činnost",phone:"Telefon"};
const steps=brief?all("fieldset"):[],titles=["Firma","Obsah a nabídka","Kontakty a funkce","Vzhled a fotografie","Doména a doplňky","Kontrola a odeslání"];
const draftKey="webodai.brief.v2",draftLife=7*24*60*60*1000;
const draftExcluded=new Set(["kind","website","business","assetsRights","photoLink","cf-turnstile-response"]);
form.noValidate=true;
function message(s,type=""){status.textContent=s;status.className="form-status "+type}
function setMode(next){mode=next;submit.disabled=sending||completed||next!=="online";submit.hidden=next==="offline";fallback.hidden=next!=="offline";submit.textContent=sending?sendingLabel:sendLabel}
function offline(reason){clearTimeout(loadTimer);setMode("offline");message(reason+" Údaje můžete odeslat prostřednictvím svého e-mailu.","error")}
function selected(group){return all('input[name="'+group+'"]:checked').map(i=>i.value)}
function syncConditional(){
 for(const block of all("[data-group][data-when]")){
  const enabled=selected(block.dataset.group).includes(block.dataset.when);
  block.hidden=!enabled;
  for(const el of block.querySelectorAll("input,textarea,select,button")){el.disabled=!enabled;if(el.hasAttribute("data-required"))el.required=enabled;}
 }
}
const fixedExtras={"Firemní profily a katalogy":400,"QR kód pro Google recenze":200,"QR kód s odkazem na web":100,"Návrh jednoduchého loga":400};
function estimateExtras(extras){
 const names=new Set(extras.map(x=>x.split(" – ")[0]));
 return {total:2000+Object.entries(fixedExtras).reduce((sum,[name,price])=>sum+(names.has(name)?price:0),0),yearly:names.has("Roční péče o provoz"),custom:names.has("Firemní e-mail na vlastní doméně")?1:0};
}
function syncEstimate(){
 const panel=$("#enquiry-total");if(!panel)return;
 const {total,yearly,custom}=estimateExtras(selected("extras"));
 $("#estimate-price").textContent=total.toLocaleString("cs-CZ")+" Kč";
 $("#estimate-custom").hidden=!custom;$("#estimate-custom").textContent="+ firemní e-mail – cena dohodou";
 $("#estimate-yearly").hidden=!yearly;panel.hidden=false;
}
function validatePhotos(){
 if(!files)return true;
 const list=[...files.files],total=list.reduce((s,f)=>s+f.size,0);
 let error="";
 if(list.length>6||total>6*1024*1024)error="Vyberte nejvýše 6 obrázků o celkové velikosti do 6 MB.";
 else if(list.some(f=>!["image/jpeg","image/png","image/webp"].includes(f.type)))error="Povolené jsou obrázky JPG, PNG a WebP.";
 else if(list.some(f=>f.size===0))error="Vybraný soubor je prázdný.";
 files.setCustomValidity(error);
 attachmentStatus.textContent=error||(list.length?list.length+" souborů · "+(total/1024/1024).toLocaleString("cs-CZ",{minimumFractionDigits:2,maximumFractionDigits:2})+" MB":"");
 attachmentStatus.className="attachment-status"+(error?" error":"");clearPhotos.hidden=!list.length;
 return !error;
}
function renderPhotos(){
 const panel=$("#photo-previews");if(!panel)return;
 for(const u of objectUrls)URL.revokeObjectURL(u);objectUrls=[];panel.replaceChildren();
 [...files.files].slice(0,6).forEach((file,index)=>{
  const item=document.createElement("div");item.className="photo-preview";
  if(["image/jpeg","image/png","image/webp"].includes(file.type)&&file.size<=6*1024*1024){const img=document.createElement("img");img.alt="";img.src=URL.createObjectURL(file);objectUrls.push(img.src);item.append(img);}
  const name=document.createElement("span");name.textContent=file.name;item.append(name);
  if(typeof DataTransfer==="function"){const remove=document.createElement("button");remove.type="button";remove.textContent="Odebrat";remove.setAttribute("aria-label","Odebrat "+file.name);remove.addEventListener("click",()=>{try{const dt=new DataTransfer();[...files.files].forEach((f,i)=>{if(i!==index)dt.items.add(f)});files.files=dt.files;validatePhotos();renderPhotos()}catch{attachmentStatus.textContent="Tento prohlížeč neumí odebrat jednotlivý soubor. Odeberte všechny a vyberte je znovu."}});item.append(remove);}
  panel.append(item);
 });
}
files?.addEventListener("change",()=>{validatePhotos();renderPhotos()});
clearPhotos?.addEventListener("click",()=>{files.value="";validatePhotos();renderPhotos();files.focus()});
function entries(){const fd=new FormData(form);return Object.entries(labels).map(([key,label])=>[label,fd.getAll(key).filter(x=>typeof x==="string").map(x=>x.trim()).filter(Boolean).join(", ")]).filter(x=>x[1])}
function review(){
 const panel=$("#brief-review");if(!panel)return;panel.replaceChildren();
 const intro=document.createElement("p");intro.textContent="Zkontrolujte údaje a výběr podle schválené nabídky. Pokud něco nesedí, vraťte se do příslušného kroku.";panel.append(intro);
 const fd=new FormData(form);
 steps.slice(0,5).forEach((section,i)=>{
  const block=document.createElement("section");block.className="review-section";
  const head=document.createElement("div");head.className="review-heading";const h=document.createElement("h3");h.textContent=titles[i];head.append(h);
  const edit=document.createElement("button");edit.type="button";edit.textContent="Upravit";edit.addEventListener("click",()=>showStep(i,true));head.append(edit);block.append(head);
  const dl=document.createElement("dl");const names=new Set([...section.querySelectorAll("[name]")].filter(el=>!el.disabled).map(el=>el.name));
  for(const key of names){if(!labels[key])continue;const value=fd.getAll(key).filter(x=>typeof x==="string").map(x=>x.trim()).filter(Boolean).join(", ");if(!value)continue;const dt=document.createElement("dt"),dd=document.createElement("dd");dt.textContent=labels[key];dd.textContent=value;dl.append(dt,dd)}
  if(i===3&&files?.files.length){const dt=document.createElement("dt"),dd=document.createElement("dd");dt.textContent="Přílohy";dd.textContent=[...files.files].map(f=>f.name).join(", ");dl.append(dt,dd)}
  if(!dl.children.length){const p=document.createElement("p");p.textContent="Bez doplněných údajů.";block.append(p)}else block.append(dl);
  panel.append(block);
 });
}
function showStep(i,focus=false){
 if(!brief||!steps.length)return;
 step=Math.max(0,Math.min(steps.length-1,i));
 steps.forEach((s,j)=>s.hidden=j!==step);
 $("#wizard-count").textContent="Krok "+(step+1)+" z "+steps.length;
 $("#wizard-name").textContent=titles[step];$("#wizard-progress").value=step+1;$("#wizard-progress").max=steps.length;
 $("#wizard-back").hidden=step===0;$("#wizard-next").hidden=step===steps.length-1;
 if(step===steps.length-1){review();if(!initialized){initialized=true;init()}}
 if(focus){const legend=steps[step].querySelector("legend");legend.tabIndex=-1;legend.focus({preventScroll:true});form.scrollIntoView({block:"start",behavior:"auto"})}
}
function validIn(section){
 validatePhotos();syncConditional();
 const invalid=[...section.querySelectorAll("input,textarea,select")].find(el=>!el.disabled&&el.willValidate&&!el.validity.valid);
 if(!invalid)return true;
 if(brief){const idx=steps.findIndex(s=>s.contains(invalid));if(idx>=0)showStep(idx,true)}
 for(let p=invalid.parentElement;p&&p!==form;p=p.parentElement)if(p.tagName==="DETAILS")p.open=true;
 invalid.reportValidity();return false;
}
function validateAll(){return brief?steps.every(s=>validIn(s)):validIn(form)}
function getDraft(){
 try{const raw=localStorage.getItem(draftKey);if(!raw)return null;const d=JSON.parse(raw);if(!Number.isFinite(d.expires)||d.expires<Date.now()||!Array.isArray(d.values)){localStorage.removeItem(draftKey);return null}return d}catch{return null}
}
function draftControls(){const d=getDraft();if(!brief)return;$("#restore-draft").hidden=!d;$("#delete-draft").hidden=!d}
function draftMessage(s){if(brief)$("#draft-status").textContent=s}
function deleteDraft(){try{localStorage.removeItem(draftKey);draftControls();return true}catch{return false}}
function saveDraft(){
 const values=[...new FormData(form).entries()].filter(([k,v])=>typeof v==="string"&&Object.hasOwn(labels,k)&&!draftExcluded.has(k));
 try{localStorage.setItem(draftKey,JSON.stringify({expires:Date.now()+draftLife,step,values}));draftControls();draftMessage("Rozpracované zadání uloženo na tomto zařízení na 7 dní. Fotografie a potvrzení se neukládají.")}catch{draftMessage("Uložení není dostupné. Zadané údaje zatím zůstaly ve formuláři.")}
}
function restoreDraft(){
 const d=getDraft();if(!d){draftControls();draftMessage("Uložené zadání již není dostupné.");return}
 if(!window.confirm("Obnovit uložené textové údaje? Dosavadní rozpracované údaje, přílohy a potvrzení se vymažou."))return;
 if(files)files.value="";if(form.elements.photoLink)form.elements.photoLink.value="";if(form.elements.business)form.elements.business.checked=false;if(form.elements.assetsRights)form.elements.assetsRights.checked=false;validatePhotos();renderPhotos();
 const map=new Map();for(const [k,v] of d.values){if(!Object.hasOwn(labels,k)||draftExcluded.has(k)||typeof v!=="string")continue;if(!map.has(k))map.set(k,[]);map.get(k).push(v)}
 for(const el of all("input[name],textarea[name],select[name]")){
  if(!Object.hasOwn(labels,el.name)||draftExcluded.has(el.name)||el.type==="file")continue;
  const values=map.get(el.name)||[];if(el.type==="checkbox"||el.type==="radio")el.checked=values.includes(el.value);else el.value=values[0]||"";
 }
 syncConditional();showStep(0,true);draftMessage("Zadání obnoveno. Odkaz na větší podklady, fotografie a potvrzení případně doplňte znovu.");
}
if(brief){
 $(".wizard-progress").hidden=false;$(".draft-tools").hidden=false;$(".wizard-nav").hidden=false;
 $("#wizard-next").addEventListener("click",()=>{if(!sending&&validIn(steps[step]))showStep(step+1,true)});
 $("#wizard-back").addEventListener("click",()=>{if(!sending)showStep(step-1,true)});
 $("#save-draft").addEventListener("click",saveDraft);$("#restore-draft").addEventListener("click",restoreDraft);
 $("#delete-draft").addEventListener("click",()=>{draftMessage(deleteDraft()?"Uložené zadání smazáno.":"Zadání se nepodařilo smazat.")});
 $(".copy-public-email")?.addEventListener("click",()=>{const email=form.elements.publicEmail.value.trim();if(email){form.elements.formEmail.value=email;form.elements.formEmail.focus()}else{form.elements.formEmail.focus();draftMessage("Veřejný e-mail zatím není vyplněný. Zadejte adresu přímo.")}});
 draftControls();showStep(0);
}
syncConditional();syncEstimate();
form.addEventListener("change",()=>{syncConditional();syncEstimate()});
function emailFallback(){
 if(sending||completed||!validateAll())return;
 const lines=[brief?"Dobrý den, zasílám podrobné zadání k potvrzené zakázce.":"Dobrý den, mám zájem o web od AI za 2 000 Kč.","",...entries().map(([k,v])=>k+": "+v)];
 if(files?.files.length)lines.push("Fotografie/logo: přiložím k tomuto e-mailu ručně.");
 const body=lines.join("\n\n"),href="mailto:info@tomys.cz?subject="+encodeURIComponent(brief?"Podrobné zadání webodai.cz":"Poptávka webodai.cz")+"&body="+encodeURIComponent(body);
 if(href.length>7500){
  const blob=new Blob([body],{type:"text/plain;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="webodai-zadani.txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
  message("Zadání jsme připravili ke stažení jako textový soubor. Přiložte jej k e-mailu na info@tomys.cz spolu s fotografiemi. Zatím nebylo odesláno.","error");return
 }
 window.location.href=href;message("Údaje zatím nebyly odeslány. Dokončete e-mail ve svém poštovním programu a přiložte případné soubory.");
}
fallback.addEventListener("click",emailFallback);
async function init(){
 const run=++requestId;setMode("loading");
 try{
 const r=await fetch("/api/poptavka",{headers:{Accept:"application/json"},cache:"no-store",signal:AbortSignal.timeout(10000)});
 if(!r.ok||!r.headers.get("content-type")?.includes("application/json"))throw Error();
 const cfg=await r.json();if(!cfg.ready||!cfg.siteKey)throw Error();
 const script=document.createElement("script");script.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";script.async=true;
 loadTimer=setTimeout(()=>{if(run===requestId&&mode==="loading"){requestId++;offline("Ověření proti spamu se nepodařilo načíst.")}},15000);
 script.onload=()=>{if(run!==requestId||mode!=="loading")return;clearTimeout(loadTimer);try{
 widgetId=window.turnstile.render(challenge,{sitekey:cfg.siteKey,"error-callback":()=>{if(!sending&&!completed)message("Ověření proti spamu se nezdařilo. Zkuste ověření znovu nebo připravte e-mail.","error");fallback.hidden=false;},"expired-callback":()=>{if(!sending&&!completed)message("Platnost ověření vypršela. Ověření se obnoví.");}});
 setMode("online");message("");
 }catch{offline("Ověření proti spamu se nepodařilo spustit.")}};
 script.onerror=()=>{if(run===requestId)offline("Ověření proti spamu se nepodařilo načíst.")};document.head.append(script);
 }catch{if(run===requestId)offline("Online odesílání je nyní nedostupné.")}
}
function showSuccess(confirmation){
 completed=true;if(brief)deleteDraft();
 const panel=document.createElement("section");panel.className="form-success";panel.tabIndex=-1;panel.setAttribute("role","status");
 const mark=document.createElement("span");mark.className="success-mark";mark.setAttribute("aria-hidden","true");mark.textContent="✓";
 const h=document.createElement("h2");h.textContent=brief?"Zadání máme. Děkujeme!":"Poptávka byla odeslána. Děkujeme!";
 const p=document.createElement("p");p.textContent=brief?"Zkontrolujeme podklady a e-mailem potvrdíme, zda jsou kompletní. S tvorbou začneme po úhradě zálohy a dodání všech potřebných údajů.":"Poptávku posoudíme a pošleme vám konkrétní nabídku e-mailem. Zatím nic neobjednáváte ani neplatíte.";
 const note=document.createElement("p");note.className="fine";note.textContent=confirmation?"Potvrzovací e-mail jsme předali k doručení. Zkontrolujte také spam.":"Automatické potvrzení se nepodařilo odeslat, ale údaje jsme přijali. Formulář nemusíte odesílat znovu.";
 const link=document.createElement("a");link.className="button secondary";link.href="/";link.textContent="Zpět na hlavní stránku";
 panel.append(mark,h,p,note,link);form.after(panel);form.hidden=true;form.reset();renderPhotos();panel.focus({preventScroll:true});panel.scrollIntoView({block:"start",behavior:"auto"});
}
form.addEventListener("submit",async e=>{
 e.preventDefault();if(sending||completed)return;
 if(brief&&step<steps.length-1){if(validIn(steps[step]))showStep(step+1,true);return}
 if(mode!=="online"||!validateAll())return;
 const token=window.turnstile?.getResponse(widgetId);
 if(!token){message("Dokončete prosím kontrolu proti spamu.","error");return}
 const fd=new FormData(form);fd.set("cf-turnstile-response",token);
 sending=true;submit.disabled=true;submit.textContent=sendingLabel;fallback.disabled=true;form.setAttribute("aria-busy","true");message(sendingLabel);
 const controls=all("input,textarea,select,button").filter(el=>!el.disabled&&!el.closest("#challenge"));controls.forEach(el=>el.disabled=true);
 try{
 const r=await fetch("/api/poptavka",{method:"POST",body:fd});
 const data=await r.json();if(!r.ok||!data.ok)throw Error(data.error||"Odeslání se nepodařilo potvrdit.");
 showSuccess(data.confirmation===true);
 }catch(err){message((err instanceof SyntaxError?"Odeslání se nepodařilo potvrdit.":err.message)+" Údaje zůstaly ve formuláři. Zkuste to znovu nebo použijte e-mail.","error");fallback.hidden=false}
 finally{sending=false;controls.forEach(el=>el.disabled=false);syncConditional();submit.disabled=completed;submit.textContent=sendLabel;fallback.disabled=false;form.removeAttribute("aria-busy");if(!completed)try{window.turnstile?.reset(widgetId)}catch{offline("Ověření proti spamu je nedostupné.")}}
});
if(!brief){initialized=true;init()}
})();

/* Back to top is independent of the enquiry form and Turnstile. */
(()=>{"use strict";const button=document.getElementById("back-to-top");if(!button)return;const refresh=()=>{button.hidden=window.scrollY<320};window.addEventListener("scroll",refresh,{passive:true});window.addEventListener("resize",refresh);window.addEventListener("pageshow",refresh);button.addEventListener("click",()=>{const home=document.querySelector("#site-header .shared-brand, header .logo");if(home)home.focus({preventScroll:true});window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})});refresh()})();
