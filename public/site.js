/* Enquiry form — no silent email fallback, explicit upload validation. */
(()=>{
"use strict";
const form=document.querySelector("#poptavka-form");
if(!form)return;
const status=document.querySelector("#form-status"),submit=document.querySelector("#submit-request"),fallback=document.querySelector("#email-fallback"),challenge=document.querySelector("#challenge"),files=form.elements.photos,attachmentStatus=document.querySelector("#attachment-status"),clearPhotos=document.querySelector("#clear-photos");
let mode="loading",widgetId=null,sending=false,loadTimer,requestId=0;
const labels={company:"Název firmy",ico:"IČO",industry:"Obor",description:"Popis firmy",services:"Služby a nabídka",contact:"Kontaktní osoba",email:"E-mail",phone:"Telefon",address:"Adresa / oblast",domain:"Preferovaná doména",photoLink:"Odkaz na podklady",style:"Vzhled / barvy",websiteContact:"Veřejné kontaktní údaje",socials:"Sociální sítě",reviews:"Recenze",notes:"Další informace",features:"Požadované funkce",extras:"Doplňkové služby",business:"Poptávám jako podnikatel"};
function message(s,type=""){status.textContent=s;status.className="form-status "+type}
function setMode(next){mode=next;submit.disabled=sending||next!=="online";submit.hidden=next==="offline";fallback.hidden=next!=="offline";submit.textContent=sending?"Odesílám poptávku…":"Odeslat nezávaznou poptávku →"}
function offline(reason){clearTimeout(loadTimer);setMode("offline");message(reason+" Poptávku můžete připravit do e-mailu a odeslat ze svého poštovního programu.","error")}
function validatePhotos(){
 const list=Array.from(files.files),total=list.reduce((s,f)=>s+f.size,0);
 let error="";
 if(list.length>6||total>6*1024*1024)error="Vyberte nejvýše 6 obrázků o celkové velikosti do 6 MB.";
 else if(list.some(f=>!["image/jpeg","image/png","image/webp"].includes(f.type)))error="Povolené jsou obrázky JPG, PNG a WebP.";
 else if(list.some(f=>f.size===0))error="Vybraný soubor je prázdný.";
 files.setCustomValidity(error);
 attachmentStatus.textContent=error||(list.length?list.length+" souborů · "+(total/1024/1024).toLocaleString("cs-CZ",{minimumFractionDigits:2,maximumFractionDigits:2})+" MB":"");
 attachmentStatus.className="attachment-status"+(error?" error":"");
 clearPhotos.hidden=list.length===0;
 return !error;
}
files.addEventListener("change",validatePhotos);
clearPhotos.addEventListener("click",()=>{files.value="";validatePhotos();files.focus()});
form.addEventListener("invalid",event=>{let parent=event.target.parentElement;while(parent&&parent!==form){if(parent.tagName==="DETAILS")parent.open=true;parent=parent.parentElement;}},true);
form.addEventListener("input",()=>{if(!sending&&status.classList.contains("ok"))message("")});
function emailFallback(){
 if(sending)return;
 validatePhotos();if(!form.reportValidity())return;
 const fd=new FormData(form),lines=["Dobrý den, mám zájem o web od AI za 2 000 Kč.",""];
 Object.entries(labels).forEach(([key,label])=>{const values=fd.getAll(key).map(v=>String(v).trim()).filter(Boolean);if(values.length)lines.push(label+": "+values.join(", "))});
 if(files.files.length)lines.push("Fotografie/logo: přiložím k tomuto e-mailu ručně.");
 const href="mailto:info@tomys.cz?subject="+encodeURIComponent("Poptávka webodai.cz")+"&body="+encodeURIComponent(lines.join("\n"));
 if(href.length>7500){message("Text je pro předvyplněný e-mail příliš dlouhý. Napište nám přímo na info@tomys.cz a přiložte podklady. Údaje zůstaly ve formuláři.","error");return}
 window.location.href=href;
 message("Poptávka zatím nebyla odeslána. Dokončete ji ve svém poštovním programu a přiložte případné soubory.");
}
fallback.addEventListener("click",emailFallback);
async function init(){
 const run=++requestId;
 setMode("loading");
 try{
 const r=await fetch("/api/poptavka",{headers:{Accept:"application/json"},cache:"no-store",signal:AbortSignal.timeout(10000)});
 if(!r.ok||!r.headers.get("content-type")?.includes("application/json"))throw Error();
 const cfg=await r.json();if(!cfg.ready||!cfg.siteKey)throw Error();
 const script=document.createElement("script");script.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";script.async=true;
 loadTimer=setTimeout(()=>{if(run===requestId&&mode==="loading"){requestId++;offline("Ověření proti spamu se nepodařilo načíst.")}},15000);
 script.onload=()=>{if(run!==requestId||mode!=="loading")return;clearTimeout(loadTimer);try{
 widgetId=window.turnstile.render(challenge,{sitekey:cfg.siteKey,"error-callback":()=>{if(!sending)message("Ověření proti spamu se nezdařilo. Zkuste ověření znovu nebo připravte e-mail.","error");fallback.hidden=false;},"expired-callback":()=>{if(!sending)message("Platnost ověření vypršela. Ověření se obnoví.");}});
 setMode("online");message("");
 }catch{offline("Ověření proti spamu se nepodařilo spustit.")}};
 script.onerror=()=>{if(run===requestId)offline("Ověření proti spamu se nepodařilo načíst.")};
 document.head.append(script);
 }catch{if(run===requestId)offline("Online odesílání je nyní nedostupné.")}
}
form.addEventListener("submit",async e=>{
 e.preventDefault();
 if(sending||mode!=="online")return;
 validatePhotos();if(!form.reportValidity())return;
 const token=window.turnstile?.getResponse(widgetId);
 if(!token){message("Dokončete prosím kontrolu proti spamu.","error");return}
 const fd=new FormData(form);fd.set("cf-turnstile-response",token);
 sending=true;submit.disabled=true;submit.textContent="Odesílám poptávku…";fallback.disabled=true;form.setAttribute("aria-busy","true");message("Odesílám poptávku…");
 let success=false;
 try{
 const r=await fetch("/api/poptavka",{method:"POST",body:fd});
 const data=await r.json();if(!r.ok||!data.ok)throw Error(data.error||"Poptávku se nepodařilo odeslat.");
 form.reset();validatePhotos();form.querySelectorAll(".enquiry-optional").forEach(d=>d.open=false);
 message("Děkujeme. Poptávka byla odeslána. Nabídku vám pošleme e-mailem.","ok");fallback.hidden=true;success=true;
 }catch(err){message((err instanceof SyntaxError?"Poptávku se nepodařilo potvrdit.":err.message)+" Údaje zůstaly ve formuláři. Zkuste to znovu nebo použijte e-mail.","error");fallback.hidden=false}
 finally{sending=false;submit.disabled=false;submit.textContent="Odeslat nezávaznou poptávku →";fallback.disabled=false;form.removeAttribute("aria-busy");try{window.turnstile?.reset(widgetId)}catch{if(!success)offline("Ověření proti spamu je nedostupné.")}}
});
init();
})();

/* Back to top is independent of the enquiry form and Turnstile. */
(()=>{"use strict";const button=document.getElementById("back-to-top");if(!button)return;const refresh=()=>{button.hidden=window.scrollY<320};window.addEventListener("scroll",refresh,{passive:true});window.addEventListener("resize",refresh);window.addEventListener("pageshow",refresh);button.addEventListener("click",()=>{const home=document.querySelector("header .logo");if(home)home.focus({preventScroll:true});window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})});refresh()})();
