# Webodai.cz — nový obchodní model

## Dohodnuto
- [x] 2 000 Kč za jednoduchý web na klíč; pevná záloha 1 000 Kč bez ohledu na doplňky, doplatek do celkové schválené ceny před spuštěním.
- [x] .cz doména první rok a nasazení v ceně; jiná koncovka dohodou.
- [x] První návrh do 2 pracovních dnů od přijetí zálohy a kompletních podkladů. Víkendy, svátky a čerpaná dovolená se nezapočítávají; výjimky uvést v obchodních podmínkách a předem sdělit v případě známé dovolené; její termíny jsou na https://tomys.cz/. Pracovní doba individuálně, obvykle 8–17 h; jedno kolo drobných připomínek.
- [x] Hosting Cloudflare Pages, GitHub jako zdroj; doména na zákazníka.
- [x] Obnova domény na zákazníkovi; volitelně 599 Kč ročně za úhradu a prodloužení běžné .cz domény od druhého roku a pomoc při závažném výpadku ve stávajícím řešení. Bez monitoringu, SLA a úprav; úpravy dle individuální cenové nabídky.
- [x] Doplňky: roční péče 599 Kč/rok; firemní profily a katalogy 400 Kč, firemní e-mail na vlastní doméně cena dohodou, QR kód pro Google recenze 200 Kč, QR kód s odkazem na web 100 Kč, návrh jednoduchého loga 400 Kč. Běžné prvky základního webu bez příplatku v dohodnutém rozsahu.

- [x] Nezávazná poptávka → individuální nabídka e-mailem → výslovné potvrzení zákazníkem → zálohová faktura + odkaz na podrobné zadání → úhrada a kompletní podklady → tvorba. Nabídka obsahuje rozsah, celkovou cenu, zálohu, termín a případné doplňky. Fakturu vystavit až po potvrzení.

## Před spuštěním placeného provozu
- [ ] Zvážit samostatné ověřené reference z dosavadních realizací po doložení podkladů a souhlasů; nezaměňovat za zakázky webodai.cz. Sekci o Tomášovi ponechat beze změny, bez přidávání fotografie (rozhodnutí 1. 12. 2026).
- [x] Homepage: zachován design, původní H1 a sekce o autorovi; přidán proklik na ukázku hostince v hero, důvěryhodnostní argumenty, upraveny přínosy, rozšířeno FAQ, tlačítko nahoru.
- [x] Odstraněno veřejné telefonní číslo provozovatele z homepage včetně patičky a JSON-LD. Na homepage neuvádět telefon ani výzvu k volání; preferovat formulář a e-mail, SMS/WhatsApp pouze dle výslovného zadání. Pole pro nepovinný telefon zákazníka ve formuláři zatím ponecháno.
- [x] Po screenshotu neostylovaného hero zjednodušen náhled na jediný obrázek, ztlumen odkaz na tomys.cz, upraven práh šipky a do buildu doplněny obsahově verzované CSS/JS soubory homepage.
- [x] Poptávkový formulář: zkráceno výchozí rozložení na šest povinných textových údajů a B2B potvrzení; funkce, podklady, doplňkové služby v nepovinných rozbalovacích sekcích, telefon zákazníka jen volitelně pro SMS; žádný telefon provozovatele. Explicitní stav načítání/odesílání, kontrola příloh bez tichého vymazání, viditelné chyby a výslovný e-mailový fallback. Zachována jména polí i serverové API.
- [ ] Vizuálně a funkčně ověřit homepage a nový formulář v produkčním nasazení na desktopu a mobilu, včetně otevření neplatných volitelných polí, příloh, odeslání a fallbacku.
- [ ] Po nasazení zkontrolovat nový Manrope, náhledy na desktopu i mobilu, kontrast, OG PNG a lokální WebP. Build při nedostupnosti Unsplash ponechá původní adresu fotografie; případný problém řešit uložením stálých kopií do repozitáře.
- [x] Cloudflare Pages: repo main, npm run build, dist; DNS přes Cloudflare, webodai.cz a www, HTTPS a přesměrování www → bez www. Dne 1. 12. 2026 uživatel potvrdil funkčnost a vypnutí GitHub Pages; automatický legacy workflow změněn na ruční.
- [ ] DNSSEC: aktivace zahájena 1. 12. 2026, naposledy Pending; ověřit zveřejnění DS a stav Active. Automatická správa .cz může trvat nejméně osm dní.
- [x] Resend a Turnstile: nastaveny čtyři produkční proměnné MAIL_FROM, RESEND_API_KEY, TURNSTILE_SITE_KEY a TURNSTILE_SECRET_KEY; odesílací subdoména mail.webodai.cz (Ireland). Uživatel 1. 12. 2026 potvrdil funkčnost po nasazení.
- [x] 2. 12. 2026: provozovatel otestoval oba produkční formuláře; doloženo doručení obou e-mailů na info@tomys.cz, oddělené předměty, orientační cena podle tehdejšího ceníku a Markdown příloha podrobného zadání. Export zkontrolován bez interních kontaktních a fakturačních polí. Testovací osobní údaje neukládat do repozitáře.
- [ ] Doplňková akceptace: potvrzovací e-maily zákazníkovi, Reply-To, obrázkové přílohy, chybové stavy, lokální koncept a kalkulace po aktualizaci cen 2. 12. 2026. Nejde o nový vývoj formuláře.
- [ ] Zvážit R2 pro velké podklady, časově omezený soukromý přístup a automatické mazání. Zatím přílohy max 6 MB / 6 obrázků, případně odkaz.
- [x] Obchodní podmínky a zásady ochrany osobních údajů: připraveny podle dodaných dokumentů a potvrzených pravidel, účinnost 1. 12. 2026, samostatné HTML stránky, odkazy v patičce a u formuláře, povinné B2B potvrzení v prohlížeči i API, aktualizovaná šablona nabídky.
- [ ] Před ostrým provozem: finální právní kontrola advokátem; ověřit konkrétního poskytovatele schránky info@tomys.cz (FORPSI/VEDOS dle účtu), právní subjekty a DPA všech skutečných poskytovatelů, mechanismy předávání mimo EHP, retenční nastavení logů a zpráv, skutečné cookies a technické identifikátory. U Claude/ChatGPT ověřit tarif, vypnout využití dat k trénování, zajistit odpovídající smlouvy a neposílat nepotřebné identifikovatelné údaje nebo citlivé podklady. Samostatný čl. 28 GDPR pro konkrétní klientský web před zpracováním. Zavést lhůty mazání, uchovávat nabídky/potvrzení a přílohy OP. Ověřit právní režim hostingu a poplatku za export. Ověřit produkční stránky, odkazy a B2B kontrolu formuláře včetně fallbacku.
- [ ] Ověřit stránku na reálných mobilech/tabletech, odeslání poptávky, DNS a HTTPS.
- [ ] Přidat ukázky skutečných realizací pouze se souhlasem; nepublikovat smyšlené reference.
- [x] Google Search Console: doména ověřena, živý test 1. 12. 2026 potvrzuje dostupnost a indexovatelnost homepage.
- [ ] Google Search Console: ověřit stav odeslané sitemap, indexaci a Core Web Vitals; po dokončení obsahu požádat o indexaci. Analyzovat klíčová slova, připravit titulky, články a interní prolinkování.
- [x] Zpracováno všech 8 dodaných článků, faktické korektury, zdroje, vlastní titulní ilustrace, statická šablona blogu, SEO metadata, interní odkazy a automatizace vydávání. Termíny 3., 7., 10., 14., 17., 21., 28. a 30. 12. 2026 v 08:15 Europe/Prague. Koncepty v content/blog mimo public, uvolnění přes published.json, automatická sitemap. Dokumentace docs/blog-publishing.md.
- [ ] Po spuštění nebo po prvním plánovaném vydání (neblokuje launch) ověřit produkční přehled blogu, 404 nevydaných článků, mobilní zobrazení a stav GitHub Actions. Po prvním plánovaném vydání ověřit skutečné nasazení na Cloudflare, datum, obrázky, odkazy a sitemap; případně zopakovat deploy. Sledovat indexaci v GSC. Cenové modely konkurence nejsou garantované aktuální nabídky.
- [ ] Po spuštění (neblokuje launch) nastavit MailerLite: oddělený dobrovolný souhlas, datum skutečného spuštění, e-mail po 6 měsících, poté vždy po 12 měsících od spuštění; snadné odhlášení. Ověřit plán a testovací kontakt, nezasílat poptávajícím bez souhlasu.
- [x] Cenotvorba doplňků dohodnuta 1. 12. 2026: roční péče 599 Kč/rok od druhého roku, pozdější změny dle individuální nabídky. Aktualizace 2. 12. 2026: firemní profily a katalogy 400 Kč, QR recenze 200 Kč, QR web 100 Kč, logo 400 Kč, firemní e-mail cena dohodou. Facebook jako samostatná placená služba zatím neschválen.
- [x] Rozdělení poptávky a podrobného zadání: první formulář jen kontakt, základ firmy, výběr prvků a volitelných doplňků; podklady na /podklady/ zasílané až po schválení nabídky s fakturou. Bez veřejné navigace, noindex, Turnstile, reference zakázky; odkaz není přístupovým zabezpečením, neobsahuje předvyplněné klientské údaje. Ověřit oba formuláře v produkci včetně správného rozlišení e-mailů.

## Poznámka
- [x] Produkční webodai.pages.dev přesměrován přes Bulk Redirects na webodai.cz; uživatel potvrdil funkčnost i cest.
- [x] Starý AI Worker webodaii není v seznamu aplikací Cloudflare podle screenshotu 1. 12. 2026.
- [ ] Zneplatnit původní Anthropic API klíč, pokud byl vyhrazen pouze generátoru; ověřit staré GitHub secrets a nepřítomnost veřejných klíčů.
- [ ] Ověřit produkční HTTP 404 a funkčnost API po nasazení public/404.html a public/_routes.json.
Původní React generátor zůstává archivně ve src, veřejná stránka je statické HTML přes Vite. Při nedostupnosti Pages Function je možné otevřít předvyplněný e-mail v klientovi; není to automatické doručení. Starý React kód ponechat archivně mimo produkční vstup; ověřit, že žádný klíč není veřejný.

## Kontrola všech ukázkových a klientských webů
- [x] Vytvořeno šest ukázek a zařazeny do hlavního portfolia: zednictví, masáže, hospoda, úklidové služby, zahradnictví, psí salon. Autodetailing ponechán jako doplňková ukázka mimo hlavní portfolio.
- [ ] Finální individuální designová kontrola a doladění všech šesti ukázek.
- [ ] Doprovodné texty pod nadpisy sekcí, ne v pravém sloupci vedle nadpisu. Vlastní čitelné logo nebo wordmark.
- [ ] Ověřit skutečné vykreslení na 320, 390, 768, 1024 a 1440 px, bez překrývání, přetékání nebo ořezaných textů. Ověřit navigaci, CTA, formuláře, ovládání klávesnicí, kontrast, zvětšení fotografií a omezení animací při prefers-reduced-motion.
- [ ] Základní technické SEO: sémantické statické HTML, jeden H1, hierarchie nadpisů, title, description, alt texty, optimalizované obrázky; pro skutečné klientské weby doplnit canonical, sitemap, robots, OG metadata a pravdivá strukturovaná data, ověřit indexovatelnost. Fiktivní ukázky ponechat noindex a mimo sitemap, bez smyšlených referencí či firemních strukturovaných dat.
- [ ] Ověřit rychlost, HTTPS, registraci domény na zákazníka, hosting a nasazení u skutečných klientských webů. Ukázky běží na webodai.cz; nejde o samostatně registrované domény.
- [ ] Jasně uvést veřejné kontakty klienta a podle zadání funkční formulář, mapu či jiné dohodnuté prvky. U fiktivních ukázek formuláře jen simulují odeslání, žádné skutečné kontakty ani údaje neposílat či ukládat.
- [ ] Před každým předáním zkontrolovat finální obsah, pravdivost údajů, souhlasy s použitím podkladů, právní informace dle potřeb klienta a dohodnuté připomínky.

- [x] Podrobné zadání: odkaz na CZ.NIC WHOIS, Úschovna.cz pro větší soubory, upřesnění sociálních sítí a sjednaných doplňků. Nové doplňky synchronizovány s ceníkem, poptávkou, OP a šablonou nabídky.
- [ ] Ověřit sjednocenou sticky hlavičku na homepage, blogu, článcích, právních stránkách, podkladech a 404; samostatné ukázky mají vlastní navigaci.

- [x] Odstraněna hodinová sazba z homepage a OP. Pozdější úpravy vlastních realizací po individuální nabídce a odsouhlasení e-mailem. ARES nepřidávat.
- [x] Implementován šestikrokový průvodce s deseti podmíněnými bloky, kalkulace poptávky, explicitní 7denní lokální koncept (bez souborů, odkazů na podklady a potvrzení), jednotlivé náhledy příloh, souhrn, Markdown pro AI a transakční potvrzení. 9 simulovaných serverových testů prošlo; žádné skutečné e-maily při testu neodeslány. Turnstile v podkladech až v posledním kroku. ARES nepoužíván.
- [x] Základní produkční průchod oběma formuláři a export Markdown ověřeny provozovatelem 2. 12. 2026; další okrajové scénáře viz doplňková akceptace. Potvrzovací e-mail nezaručuje doručení nabídky; nezopakovat odeslání jen při selhání potvrzení.

## Audit před spuštěním – 1. 12. 2026
- [x] Interní návrh procesu zakázek, AI prompt, e-mailové šablony a checklist čl. 28 GDPR v docs/klientske-zakazky.md, docs/prompt-klientsky-web.md, docs/klient-emaily.md, docs/klient-gdpr-checklist.md. Klientská data nikdy do veřejného repa; návrh soukromých repozitářů a oddělených Pages projektů.
- [x] Zdrojový audit 11 statických stránek: právě jeden H1, atribut alt u všech img, unikátní ID, lokální kotvy, noindex podkladů a šesti ukázek. Ověřen JSON-LD homepage, canonical, sitemap a generování společné hlavičky, syntaxe JS/API. Kontrola typických vzorů klíčů v těchto HTML a veřejném JS bez nálezu (nikoli audit celé historie Git).
- [x] Zpřesněn title a meta description pro živnostníky; doplněna identifikace podle OP, stabilní PNG favicon, skip odkazy u podkladů a 404, oprava selektorů 404, základní bezpečnostní hlavičky statických odpovědí a API. Viz docs/predstartovni-audit.md.
- [ ] Produkční ověření: ruční GitHub workflow Read-only production launch check (npm run check:live), PageSpeed mobil/desktop, DevTools cookies a network, skutečné doručení, Cloudflare bezpečnost a DNSSEC, GSC sitemap/indexace. Přístup k produkci se v auditu nepodařil, GSC Wizard pro webodai.cz neaktivní (read-only). Nevydávat za ověřené.

- [x] 2. 12. 2026: odstraněna volba „Nevím, nechte si od nás poradit“, nové pevné ceny sjednoceny na homepage, kalkulaci, API, OP a nabídce. Starší cachované poptávky se přepočtou podle platného ceníku; závazná až schválená individuální nabídka.

- [x] 2. 12. 2026: cílené doladění všech šesti ukázek bez kompletního redesignu. Zednictví: konkrétnější nadpisy a mobilní menu, lightbox používá skutečný načtený obrázek; psí salon: konkrétní služby místo sloganu, odstraněna dekorativní pečeť. Zahradnictví: srozumitelnější názvy sekcí. Masáže, hostinec a úklid: zachován schválený design, pouze drobné mobilní korekce. Aktualizovány náhledy homepage. Ukázky nadále noindex a fiktivní.
- [ ] Vizuální akceptace šesti ukázek po nasazení; výsledky browser QA v Actions (nepovažovat za hotové, dokud workflow neproběhne).

- [x] 2. 12. 2026: desktopový vzhled zednictví, masáží a hostince uživatel odsouhlasil. Všech šest ukázek: společná výrazná oranžová návratová CTA na homepage (/) v tmavé liště. Zahradnictví: full-bleed hero fotografie s původním krémovým textovým panelem. Psí salon: nový editorial hero s velkou fotografií a serifovým nadpisem bez barevného boxu. Náhledy homepage synchronizovány. Mobilní a produkční vizuální akceptace ještě nezávisle neověřena.

- [x] 2. 12. 2026: po schválení obrazových návrhů implementovány finální hero sekce Kořeny a Chlup & střih. Zahrada: nový samostatný AI ilustrační vizuál 1672 × 941, lokální WebP a varianty 720/1100. Salon: přesná fotografická část schváleného prvního návrhu, lokální WebP 1192 × 766 s průhledným okrajem, nadpis, podtržení, CTA a popis skutečné HTML/CSS, mobilní samostatné rozložení. Synchronizovány náhledy homepage. Ostatní ukázky nedotčeny. Produkční vizuální shodu ještě ověřit.

## 2. 12. 2026 – předstartovní akceptace
- [x] Poslední designové úpravy homepage a log schváleny uživatelem prozatím; 35/35 automatických browser kontrol na 6 ukázkách + homepage, rozlišení 320/390/768/1024/1440, [běh 46851074655](https://github.com/radegasttomyscz/webodai/actions/runs/46851074655). Nejde o úplnou ruční vizuální akceptaci produkce.
- [x] Opraven zastaralý README a označen původní TODO jako historický.
- [x] Připraveny tři fiktivní scénáře a stolní průchod v docs/simulace-zakazek.md; bez skutečných klientských dat, plateb a faktur. Přidány regresní testy serverové poptávky a podkladů, s mockem Resend/Turnstile.
- [x] 2. 12. 2026: 13/13 regresních serverových testů s mocky a 8/8 read-only produkčních kontrol skutečné domény prošlo ([Actions 46856575905](https://github.com/radegasttomyscz/webodai/actions/runs/46856575905)); HTTP 200, canonical, H1, bezpečnostní hlavičky, redirect www/pages.dev, 404, API readiness, noindex podkladů, právní stránky, sitemap, robots, favicon a OG. Nejde o reálný POST ani měření rychlosti.
- [ ] Jeden kompletní pilotní web podle nového zadání s reálně změřenou dobou od poptávky po předání, bez veřejné publikace fiktivní firmy a bez skutečných transakcí. Cíl ověřit ekonomiku, ne další veřejnou ukázku.
- [ ] Před placenou reklamou: právní/GDPR akceptace, ostré potvrzovací e-maily a přílohy, DNSSEC, produkční rychlost, GSC a případné měření konverzí dle souhlasů. Zatím žádná nová reklamní kampaň.

- [x] Připraven zdrojový interní pilot SIM-001 v docs/pilot-sim-001/index.html, mimo veřejný build. Vizuální browser QA, klientská akceptace a měření celého toku stále otevřené; bez reálného kontaktu či nasazení.

## 2. 12. 2026 – technická fáze, skutečná produkční měření
- [x] Google Search Console: sc-domain:webodai.cz aktivována v GSC Wizard (po výslovném souhlasu skryta URL-prefix property hydroizolaceknizek.cz); homepage Submitted and indexed, poslední Googlebot mobile crawl 1. 12. 2026 18:20 CET, canonical shodný. Sitemap načtena 1. 12., 0 chyb/varování, Google tehdy evidoval 1 URL. Aktualizaci sitemap po vydání článku zkontrolovat přímo v GSC (integrace read-only).
- [x] Lighthouse ostré homepage [46862403421](https://github.com/radegasttomyscz/webodai/actions/runs/46862403421): mobil 96/100/100/100, desktop 94/100/100/100 (výkon/přístupnost/best practices/SEO). LCP 2,6 s mobil, 1,3 s desktop; CLS 0 / 0,026; TBT 30 / 0 ms. Laboratorní měření, nikoliv CrUX (klíč nenastaven).
- [x] On-page audit 5 živých URL: 0 kritických problémů, noindex podkladů a prázdného blogu záměrný. Právní stránky nemusí mít schema. Doplněna meta description podkladů, logo Organization a popisy hero fotografií; přidány menší responzivní varianty jen pro portfolio homepage. Originální velké demo fotografie a design nezměněny.
- [ ] Po nasazení znovu změřit Lighthouse (ověřit marker optimalizované homepage v logu), prohlédnout reporty a ověřit browser QA. DNSSEC ověřit DS/DNSKEY a validační příznak AD; pending nemusí být chyba. Core Web Vitals skutečných návštěvníků zůstávají neověřeny.
- [ ] Zbývající lidská akceptace: skutečné potvrzovací e-maily, přílohy a právní/GDPR kontrola, nastavení Cloudflare a zneplatnění nepotřebného starého klíče. Evidence zakázek na straně provozovatele; marketing samostatně.

## Finální technická akceptace – 2. 12. 2026
- [x] Druhý Lighthouse běh 46865260457: mobil 96/100/100/100, desktop 98/100/100/100; LCP 2,2 / 1,0 s. Marker nové homepage při startu měření false, nelze výsledek připsat optimalizaci. Následný živý GSC audit homepage bez upozornění (0 chyb alt, 0 schema issues). Browser QA 35/35 v 46865260562.
- [x] Připraven finální read-only produkční check nasazených optimalizovaných obrázků, loga, šesti demo odkazů/noindex a aktuální DNSSEC diagnostiky. Přidán blog test i rozšířené ověření skutečného nasazení článků (HTTP, metadata, obrázky, sitemap, indexace přehledu, 404 nevydaných). Nemění datum vydání ani publikační manifest.
- [ ] Po prvním plánovaném vydání ověřit běh Publish scheduled blog articles a stav v GSC. Nelze potvrdit budoucí publikaci předem.
- [ ] DNSSEC: v 11:51 CET; DS 0, DNSKEY 2, A AD=false. Chybí validovaný řetězec důvěry; ověřit registrátora/Cloudflare, bez svévolných DNS změn.
- [ ] Provozovatel: skutečná potvrzení do vlastní schránky, obrázková příloha a Reply-To (dosavadní základní oba formuláře doručeny). Právní/GDPR akceptace právníkem a konfigurace účtů/retence/klíčů zůstávají na provozovateli. Žádné skutečné odeslání nebo transakce tímto auditem.

- [x] Finální běh 46879059685 dne 2. 12. 2026 13:14 CET: 13/13 serverových mock testů, 11/11 blog testů, 10/10 produkčních HTTP kontrol. Ověřeno aktuální nasazení optimalizovaných obrázků a loga, všech šest ukázek a jejich noindex/návratové odkazy. Produkční blog: 0 vydaných, všech 8 nevydaných URL vrací 404. Samostatný publikační workflow 46879059732 při push úspěšně prošel testy bez publikace. DNSSEC znovu DS=0, DNSKEY=2, A AD=false; otevřeno.
- [ ] Manuální závěrečná akceptace vlastníkem: viz docs/finalni-akceptace.md. Marketing a evidence zakázek mimo tento technický audit.

## Závěrečná právní revize 2. 12. 2026
- [x] Provedena rešerše aktuálních OP a zásad, kontrola shody s modelem. Viz docs/pravni-revize-2026-12-02.md; pracovní příloha čl. 28 GDPR docs/priloha-gdpr-zakazky.md. Veřejné OP ani ceny nezměněny.
- [ ] Před placenou zakázkou rozhodnout o základním exportu zdarma / právně posoudit působnost Data Act a DSA, upravit dle schválení; neúčtovat neověřený paušál. Dokončit DPA, skutečné přenosové záruky a retenci, ověřit identifikaci, DPH, AI tarify a cookie režim před marketingovým trackingem. Vyžádat advokátní posouzení.

## 3. 12. 2026 – redakční plán 2027
- [x] Importováno všech 30 dodaných Word článků, přesné URL/H1/title/description a data dle samostatného plánu. 109 FAQ, tabulky, rámečky, skutečné hyperlinky; 8 původních článků zachováno. Vydání každý plánovaný úterek 08:15 Europe/Prague, stávající denní a záložní workflow. Viz docs/blog-publishing.md.
- [x] První prosincový článek automaticky uvolněn 3. 12. v 10:05 CET (zpoždění plánovače), produkce ověřena. Import 42/42 blog testů, 10/10 produkčních kontrol, všech 37 nevydaných URL 404 v běhu 47115030188. Přidány zpětné související odkazy a test jejich publikace, ověřit nový CI běh.
- [ ] Před článkem 24 (12. 10. 2027) a 27 (23. 11. 2027) ověřit aktuální ceny; před právními články ověřit platné předpisy. Automatické vydání neprovádí automatickou faktickou revizi.
