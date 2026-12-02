# Provozní postup – klientské weby (v1, návrh 1. 12. 2026)

Interní dokument. Repo webodai je veřejné: nepřidávat do něj skutečné zakázky, osobní údaje, nabídky, faktury, neveřejné odkazy, hesla ani klíče.

## 1. Přijetí zakázky
- Ověřit B2B účel, IČO, kontakt, reálný rozsah a dostupnost kapacity. Základ 2 000 Kč, jednoduchý jednostránkový web; běžné prvky dle nabídky. Složitější funkce, e-shop, rezervační systém a rozsáhlý web mimo základ.
- Odeslat individuální nabídku podle docs/nabidka-email.md a přiložit znění OP platné ke dni nabídky. Jednorázové doplňky: firemní profily a katalogy 400 Kč, QR pro recenze 200 Kč, QR na web 100 Kč, logo 400 Kč, vše ve sjednaném rozsahu; firemní e-mail individuálně nacenit. Roční péče 599 Kč/rok od druhého roku, samostatně.
- Až po výslovném schválení vystavit zálohu 1 000 Kč (7 dní) a zaslat /podklady/ s číslem zakázky. Nepovažovat poptávku za objednávku.
- Pokud budeme zpracovatelem, před zpracováním sjednat konkrétní přílohu čl. 28 GDPR (viz docs/klient-gdpr-checklist.md).
- Evidovat zakázku mimo veřejný GitHub. Po připsání zálohy a kontrole kompletních podkladů potvrdit počátek lhůty a termín prvního návrhu (2 pracovní dny). Neúplné údaje vyžádat jedním souhrnným e-mailem.

## 2. Příprava a tvorba
- Stáhnout zadani-webu.md a fotografie. Porovnat se schválenou nabídkou. Ověřit veřejné kontakty, pravdivost cen, referencí, oprávnění k použití médií. Interní adresu pro formulář držet mimo AI a mimo veřejný kód; odstranit nepotřebné osobní údaje i z volných textů a metadat obrázků.
- Použít docs/prompt-klientsky-web.md. AI nedostane faktury, e-mailové konverzace, hesla, soukromé odkazy ani přístupové klíče. Pokud jde o osobní údaje zpracovávané jménem klienta, nejprve ověřit smluvní režim AI a pokyny klienta. Samotné vypnutí trénování nestačí.
- Návrh specifický pro obor, jeden jasný primární cíl, odlišná typografie a vizuální identita. Nepřebírat celé cizí weby; respektovat licence. Nepoužívat fiktivní reference. Při chybějících datech označit interně k doplnění, nikoli vydávat za fakta.
- Doporučený model: nový soukromý repo klienta, jeden Pages projekt; ověřit dostupnost kapacity a limity účtu před zakázkou. Do repa pouze soubory webu určené k publikaci a nezbytný kód. Žádné skutečné podklady navíc nebo faktury, ani v historii Git.
- Náhled na neveřejném/chráněném preview (např. Cloudflare Access po ověření, že je opravdu aktivní). noindex není ochrana přístupu. Před schválením použít jen testovací data, bez aktivního odesílání návštěvnických údajů. Neukazovat nezaplacenou zakázku jako veřejnou referenci.

## 3. Kontrola a předání návrhu
- 320, 390, 768, 1024, 1440 px; žádný horizontální overflow, čitelné nadpisy, popis pod nadpisem, smysluplná navigace, keyboard/focus, kontrast, reduced motion.
- Jediný H1, sémantické HTML, unikátní title/description, textové alternativy, lokální optimalizované fotografie, odpovídající rozměry a lazy-loading mimo hero. Ověřit právní identifikaci a informace o zpracování údajů podle konkrétního webu. Nepřidávat trackery, externí mapové iframe nebo analytiku bez posouzení cookies.
- Poslat náhled se souhrnem rozsahu, vyžádat kontrolu faktů a jedno souhrnné kolo drobných připomínek do 5 pracovních dnů. Změny mimo nabídku nacenit individuálně předem. Vady opravovat nezávisle na kole připomínek.
- Výslovné schválení e-mailem, doplatek = schválená jednorázová cena minus 1 000 Kč, splatnost 3 dny. Spustit až po připsání doplatku.

## 4. Doména, nasazení, přístup
- Potvrdit přesný název domény a držitele (zákazník), zaregistrovat dostupnou .cz u WEDOS podle dohody. Zkontrolovat, kdo má přístup k registrátoru a kdo obnovuje doménu. U stávající domény nejdřív inventura DNS (MX, TXT/SPF/DKIM/DMARC, ověření služeb); nikdy slepě nepřepsat DNS.
- Nastavit Cloudflare Pages, produkční doménu a HTTPS, preferovanou variantu www/apex a 301 se zachováním cesty a dotazu. Ověřit 404, DNS, DNSSEC dle stavu, zálohu původních DNS, funkční obnovu.
- Formulář: dedikované prostředí a omezená oprávnění, serverový příjemce z proměnné prostředí (ne z návštěvnického requestu), Turnstile hostname a secret oddělené od ostatních klientů, Resend ověřený odesílatel a správné reply-to. Test doručení zákazníkovi; zkontrolovat limity a zneužití. Zajistit smluvní vztahy se zpracovateli. Nikdy nezveřejnit klíče ani je vkládat do VITE_*.
- Na produkci odstranit noindex jen u schválených veřejných stránek, canonical na finální doménu, sitemap, robots, OG obrázek, pravdivé schema. Vyžádat indexaci přes zákazníkův Search Console přístup podle dohody; neslibovat pozice.
- Otestovat živý web na mobilu, HTTPS, CTA, formulář, odkazy, mapu, 404, metadata a rychlost. Archivovat schválení a doklady v bezpečném úložišti, ne v public repu. Poslat předávací e-mail s datem spuštění, doménou, termínem expirace a režimem obnovy. Zajistit přístup zákazníka k doméně.

## 5. Následný provoz
- Roční péče 599 Kč od druhého roku: prodloužení běžné .cz + pomoc při závažném technickém výpadku ve stávajícím řešení. Žádné zahrnuté úpravy, SLA ani nepřetržitý monitoring. Faktura nejpozději 30 dní před výročím, splatnost 14 dní. Neplatiče upozornit na vlastní obnovu. Nastavit interní upozornění předem.
- Pozdější úpravy pouze na individuální odsouhlasenou nabídku, bez veřejné hodinové sazby.
- Export při dobrovolném přechodu dle OP (aktuálně 1 000 Kč; právní revize nutná), při ukončení hostingu ze strany poskytovatele základní export zdarma. Předat v dohodnuté lhůtě a nezaměňovat statické soubory s funkčním backendem.
- Uplatnit retenční lhůty z GDPR/OP včetně 90 dnů po ukončení hostingu; zpracovávané údaje vrátit/smazat dle pokynů klienta a smlouvy. Uchovat jen nezbytné zákonné/smluvní doklady. 
- Reference pouze po samostatném svolení. MailerLite až po spuštění s odděleným souhlasem; neplést s provozními e-maily.

## Evidence (návrh, v soukromé tabulce)
ID | firma | stav | datum schválení | sjednaná cena | záloha připsána | podklady kompletní | termín návrhu | schválení návrhu | doplatek | datum spuštění | doména | expirace | roční péče ano/ne | termín obnovy/faktury | odkaz na soukromé úložiště | poznámka
Stavy: poptávka / nabídka / potvrzeno / čeká na zálohu a podklady / tvorba / připomínky / čeká na doplatek / spuštěno / ukončeno.
