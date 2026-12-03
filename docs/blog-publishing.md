# Redakční kalendář webodai.cz

Články jsou v `content/blog/articles.json`, nikoliv v `public`. Repozitář je veřejný, proto lze zdrojové texty konceptů číst na GitHubu; na webodai.cz se nevygenerují, dokud není splněna publikační podmínka.

| Datum | Čas (Europe/Prague) | Článek |
|---|---|---|
| 3. 12. 2026 | 08:15 | Jak vytvořit web pomocí AI |
| 7. 12. 2026 | 08:15 | Kolik stojí web od AI |
| 10. 12. 2026 | 08:15 | Výhody a nevýhody |
| 14. 12. 2026 | 08:15 | AI web vs. web od vývojáře |
| 17. 12. 2026 | 08:15 | Levný web pro živnostníka |
| 21. 12. 2026 | 08:15 | Web bez programování |
| 28. 12. 2026 | 08:15 | Checklist firemního webu |
| 30. 12. 2026 | 08:15 | Doména a hosting |

Workflow `Publish scheduled blog articles` běží denně v 08:15 a kontrolně v 12:45 v pásmu Europe/Prague. Uvolní všechny dosud nevydané články, kterým nastal čas. Při změně zapíše skutečný čas uvolnění do `published.json` a provede commit do main. Cloudflare Pages má automaticky nasadit změnu prostřednictvím existující Git integrace. Po každém plánovaném nebo ručním běhu workflow ověří produkční sitemap, pokud už byl alespoň jeden článek uvolněn. Změny zdrojů blogu spouštějí také automatické testy; testy lze spustit příkazem npm run test:blog. Pokud ověření selže, zkontrolujte nasazení v Cloudflare a případně zopakujte produkční deploy. GitHub plánovač nezaručuje spuštění přesně na minutu, build trvá další čas. Stav `published.json` vyjadřuje uvolnění článku, ne potvrzené zveřejnění na internetu.

`npm run build` generuje blog pouze z uvolněných článků, jejichž plánovaný i skutečný čas uvolnění již nastal. Přegeneruje sitemap, související odkazy, kategorie, HTML, OG PNG a WebP titulní ilustrace. Používá lokální Manrope; grafiky jsou původní ilustrace v generátoru, nikoliv fotografie. Výchozí prázdný přehled má noindex, po vydání prvního článku index,follow. Neexistující články nemají HTML ani obrázky ve výstupu, jsou mimo sitemap.

Pro nový článek doplňte položku do articles.json v existujícím formátu: unikátní slug, publishAt s explicitním časovým posunem, title, seo, desc, cat, readMinutes, blocks, related, sources, alias a motiv ilustrace v build-blog.mjs. Pro aktualizaci publikovaného článku nastavte skutečné modifiedAt. Článek se neuvolní pouhou editací rozvrhu, ale až po běhu workflow. Ručně lze spustit workflow_dispatch v GitHub Actions; nespustí publikaci před termínem. Ve veřejném repozitáři se plánované workflow po 60 dnech bez aktivity může deaktivovat. Před dalším dlouhodobým kalendářem zkontrolujte, že běží.

Důležité: Před prvním vydáním ověřte v Actions, že je workflow povolen a může zapisovat do main, a po 3. 12. zkontrolujte první skutečné nasazení. Cenové modely konkurence nejsou garantované aktuální nabídky, odkazy jsou u článků. Udržujte datum poslední aktualizace a kontrolujte ceny při dalším použití.

## Redakční plán 2027 (import 3. 12. 2026)
Všech 30 dodaných Word dokumentů bylo převedeno do článků v content/blog/articles.json. Původních osm článků a manifest publikace zůstávají zachovány. Časy 08:15 Europe/Prague včetně přechodu na letní čas. SEO title a description z dokumentu, nadpisy, tabulky, rámečky, odkazy, FAQ (Article + FAQPage), generované tematické SVG -> PNG/WebP. Zobrazené a strukturované datum vychází ze skutečného uvolnění článku, při standardním průběhu shodný kalendářní den s plánem. Klíčová slova jsou v metadatech Article, nikoli viditelná SEO tabulka. Zdrojový text je ve veřejném repozitáři čitelný předem, na webu však nikoli.

| # | Datum | Čas | Článek | URL |
|---|---|---|---|---|
| 1 | 2027-01-05 | 08:15 | Začínáte podnikat? Online start nového živnostníka krok za krokem | /blog/online-start-noveho-zivnostnika/ |
| 2 | 2027-01-19 | 08:15 | Web pro řemeslníky: co na něm nesmí chybět, aby přinášel zakázky | /blog/web-pro-remeslniky/ |
| 3 | 2027-02-02 | 08:15 | Google firemní profil: návod krok za krokem pro živnostníky | /blog/google-firemni-profil-navod/ |
| 4 | 2027-02-09 | 08:15 | Jak napsat texty na web, které prodávají (i s pomocí AI) | /blog/jak-napsat-texty-na-web/ |
| 5 | 2027-02-23 | 08:15 | Web pro účetní a daňové poradce: jak získat klienty, kteří zůstanou | /blog/web-pro-ucetni-a-danove-poradce/ |
| 6 | 2027-03-09 | 08:15 | Web pro úklidovou firmu: jak získat pravidelné zakázky | /blog/web-pro-uklidovou-firmu/ |
| 7 | 2027-03-23 | 08:15 | Firmy.cz a Mapy.com: jak zapsat firmu a proč to nevynechat | /blog/firmy-cz-a-mapy-com-zapis/ |
| 8 | 2027-03-30 | 08:15 | Povinné údaje na webu podnikatele: co musí být v patičce | /blog/povinne-udaje-na-webu-podnikatele/ |
| 9 | 2027-04-13 | 08:15 | Web pro kavárnu, restauraci a bistro: co hosté hledají jako první | /blog/web-pro-kavarnu-a-restauraci/ |
| 10 | 2027-04-27 | 08:15 | Jak získat recenze od zákazníků (a co na ně odpovídat) | /blog/jak-ziskat-recenze-od-zakazniku/ |
| 11 | 2027-05-11 | 08:15 | Fotky na web z mobilu: praktický návod pro živnostníky | /blog/fotky-na-web-z-mobilu/ |
| 12 | 2027-05-18 | 08:15 | Prompty pro tvorbu webu: 12 hotových zadání pro AI | /blog/prompty-pro-tvorbu-webu/ |
| 13 | 2027-06-01 | 08:15 | Lokální SEO pro živnostníky: jak vás najdou lidé z okolí | /blog/lokalni-seo-pro-zivnostniky/ |
| 14 | 2027-06-15 | 08:15 | Web pro kadeřnictví a kosmetický salon: ceník, rezervace a fotky | /blog/web-pro-kadernictvi-a-kosmeticky-salon/ |
| 15 | 2027-06-29 | 08:15 | Jak se dostat do odpovědí ChatGPT a AI vyhledávačů | /blog/jak-se-dostat-do-odpovedi-ai/ |
| 16 | 2027-07-06 | 08:15 | Web, nebo Facebook stránka? Stačí firmě sociální sítě? | /blog/web-nebo-facebook-stranka/ |
| 17 | 2027-07-20 | 08:15 | Jednostránkový, nebo vícestránkový web? Jak se rozhodnout | /blog/jednostrankovy-nebo-vicestrankovy-web/ |
| 18 | 2027-08-03 | 08:15 | Fotky a obrázky z internetu: co smíte použít na firemním webu | /blog/fotky-a-obrazky-z-internetu-autorska-prava/ |
| 19 | 2027-08-17 | 08:15 | GDPR na malém webu: co opravdu potřebujete | /blog/gdpr-na-malem-webu/ |
| 20 | 2027-08-24 | 08:15 | Cookie lišta: kdy ji potřebujete a kdy ne | /blog/cookie-lista-kdy-je-potreba/ |
| 21 | 2027-09-07 | 08:15 | Web pro instalatéry, elektrikáře a topenáře: jak získat zakázky před topnou sezónou | /blog/web-pro-instalatery-elektrikare-topenare/ |
| 22 | 2027-09-21 | 08:15 | Ceník na webu: zveřejnit, nebo ne? | /blog/cenik-na-webu/ |
| 23 | 2027-10-05 | 08:15 | Web pro autoservis a pneuservis: objednávky přezutí bez telefonování | /blog/web-pro-autoservis-a-pneuservis/ |
| 24 | 2027-10-12 | 08:15 | Firemní e-mail na vlastní doméně: jak ho založit a nastavit | /blog/firemni-email-na-vlastni-domene/ |
| 25 | 2027-10-26 | 08:15 | Rychlost webu: proč na ní záleží a jak ji změřit | /blog/rychlost-webu/ |
| 26 | 2027-11-09 | 08:15 | Google Search Console pro začátečníky: jak zjistit, co lidé hledají | /blog/google-search-console-pro-zacatecniky/ |
| 27 | 2027-11-23 | 08:15 | Webnode, Wix, nebo vlastní web? Srovnání pro živnostníky | /blog/webnode-wix-nebo-vlastni-web/ |
| 28 | 2027-11-30 | 08:15 | Údržba webu: co zkontrolovat jednou za rok | /blog/udrzba-webu/ |
| 29 | 2027-12-14 | 08:15 | Kdy je čas na větší web: 7 signálů, že jednoduchý web už nestačí | /blog/kdy-je-cas-na-vetsi-web/ |
| 30 | 2027-12-28 | 08:15 | Web pro trenéry, lektory a kurzy: jak naplnit kapacitu v novém roce | /blog/web-pro-trenery-a-lektory/ |

Před vydáním č. 24 (12. 10.) a 27 (23. 11.) ověřit ceny a aktuálnost služeb; automatická publikace neznamená automatickou věcnou revizi. Právní články také průběžně ověřovat. Odkazy v obsahu podle dodaných dokumentů, neodkazují na budoucí články. Související články podle dostupnosti. Stávající denní workflow a záložní běh zachovány.

Zpětné související odkazy se nyní automaticky přidávají ve starších článcích při vydání nového článku, který na ně odkazuje (nejvýše tři související články, žádné budoucí URL). Tím se průběžně provádí doporučené doplňování odkazů, bez přepisování původního textu. Ověření prvního importu: 42/42 testů a ostrý web 1 vydaný, 37 nevydaných URL HTTP 404, běh 47115030188. První prosincový článek byl 3. 12. 2026 automaticky uvolněn v 10:05 CET, plánovač GitHub Actions může mít zpoždění; přesná minuta není garantována.
