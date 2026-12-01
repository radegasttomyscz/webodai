# Předstartovní audit – 1. 12. 2026

Rozsah: zdrojový kód main, dohody projektu, obchodní podmínky, GDPR a veřejná dokumentace. Nejde o právní posudek, kompletní penetrační test, měření produkční rychlosti ani potvrzení nasazení. Webový fetch a curl v dostupném prostředí produkci neotevřely; GSC Wizard eviduje sc-domain:webodai.cz jako ověřenou, ale neaktivovanou property s read-only oprávněním. Ostatní property nebyly měněny.

## Technika a SEO – zdrojově ověřeno
- 11 stránek (homepage, podklady, OP, GDPR, 404, šest ukázek): právě jeden H1, alt atributy u všech img, unikátní ID a existující lokální kotvy. To není kontrola kvality alternativních textů ani vizuálního zobrazení.
- Homepage: canonical na apex, validní JSON-LD se třemi položkami, meta description, OG, jedna služba za 2 000 Kč. Zpřesněn title a description, H1 a design ponechány.
- Podklady a ukázky noindex, mimo sitemap; podklady také X-Robots-Tag. Noindex není zabezpečení. robots umožňuje crawling, potřebný i pro respektování noindex. Generátor k datu auditu nevydává budoucí články, sitemap obsahuje homepage a oba právní dokumenty.
- Sdílená hlavička a favicon: kontrola generování nad homepage, podklady, OP, GDPR, 404 a přehledem blogu; favicon.png generován v buildu (64 × 64). Opraven široký CSS selektor 404, přidány skip odkazy do podkladů a 404.
- Syntaxe site.js a API prošla kontrolou. V prohlédnutém veřejném HTML a site.js nenalezeny typické vzory OpenAI/Anthropic/Resend klíčů; není to kontrola kompletní historie, deployů ani nastavení účtů. Starý App.jsx obsahuje archivní URL Workeru, ne nalezený klíč. Starý klíč zneplatnit, pokud byl vyhrazen pouze generátoru.
- Přidán public/_headers pro statické odpovědi (nosniff, SAMEORIGIN, referrer policy, zakázání nepotřebných oprávnění ke kameře/mikrofonu/poloze), bezpečnostní hlavičky API přímo v odpovědi. CSP zatím nezavádět bez testu Turnstile a externích zdrojů. Ověřit skutečné response headers a případná pravidla Cloudflare.
- Riziko dostupnosti fotek: build stahuje a optimalizuje vzdálené ilustrace; při chybě ponechá externí zdroj. Po kontrole ukázek preferovat trvalé lokální licencované kopie.

## SEO – kvalitativní průzkum, nikoli měřené hledanosti
Ve výsledcích vyhledávání jsou samostatně zastoupené služby pro živnostníky (např. socionet.cz/web-pro-zivnostniky/) a samoobslužné AI nástroje (oazee.cz). Odlišit hotovou službu od generátoru: zákazník kupuje výsledek, nikoli editor. Nepřepisovat schválenou homepage kvůli každému klíčovému slovu.
- Hlavní komerční záměr homepage: web pro živnostníky, levný firemní web, tvorba webu na klíč, web od AI.
- Vedlejší: jednoduchý firemní web, jednostránkový web, web pro malé firmy, web za 2 000 Kč.
- Informační záměr: stávajících osm článků (jak vytvořit web pomocí AI, cena, výhody/nevýhody, srovnání, levný web, bez programování, podklady, doména/hosting). Kalendář zůstává, další rozvoj po launch.
- Není ověřen objem hledání, obtížnost ani aktuální pozice. Po získání dat v GSC upravovat podle reálných dotazů, ne mechanicky podle odhadů.

## Právní a provozní rizika
- B2B model, výslovné potvrzení nabídky, záloha a doplatek, 2 pracovní dny od zálohy i kompletních podkladů, drobné připomínky, 599 Kč/rok a individuální cena změn jsou v kontrolovaných OP. Patička homepage doplněna o již uvedené sídlo a zápis z OP. Ověřit aktuálnost identifikačních údajů a DPH u provozovatele.
- CZ.NIC potvrzuje WEDOS Internet, a.s. jako registrátora (VEDOS je značka). Konkrétní skutečný poskytovatel schránky podle účtu, smluv a faktur zatím neověřen.
- GDPR: čl. 28 vyžaduje konkrétní ujednání před zpracováním pro klienta; doplněn interní checklist docs/klient-gdpr-checklist.md. Zkontrolovat DPA, subdodavatele, záruky předávání mimo EHP, faktickou retenci a bezpečné mazání. Smlouva není nahrazena pouhou zásadou soukromí.
- Claude a ChatGPT: neznámý tarif ani nastavení. Nezpracovávat identifikovatelné zákaznické podklady v AI bez ověření právního režimu a odpovídajících smluv; minimalizovat/anonymizovat i volná pole a fotografie. Vypnutí trénování je jen jedno opatření.
- Cookie lišta: v kontrolovaných zdrojích nebyly zjištěny vložené GA/marketingové trackery (nutno ověřit v reálném prohlížeči a Cloudflare dashboardu, včetně Turnstile, externích obrázků a případné analytiky). Pokud jsou pouze nezbytné technologie a výslovně vyžádaný lokální koncept, není obecně potřeba souhlasová lišta; pokud jsou netechnické technologie, zablokovat je do souhlasu. Nezavádět marketingové měření před řešením souhlasu.
- OP čl. 11: právníkovi konkrétně zadat posouzení poplatku 1 000 Kč za export a výpovědní lhůty hostingu vzhledem k Data Act (EU) 2023/2854, kapitole VI, zejména čl. 23–31. Od 12. 1. 2027 se pro služby v působnosti předpisu neuplatňují poplatky za změnu poskytovatele. Není zjištěno, zda se tento režim vztahuje právě na naše individuální weby a hosting; neúčtovat poplatek automaticky bez ověření. Zvážit režim poskytovatele hostingu podle DSA. Žádné nové smluvní závazky zde nebyly přidány.
- Resend: potvrzovací e-mail znamená dvě zprávy na podání. Free plán podle veřejného ceníku uvádí 100/den; ověřit skutečný tarif a limity. Turnstile nezaručuje nulové zneužití. Doporučená kontrola rate limiting pro POST /api/poptavka v Cloudflare podle možností plánu (omezit opakovaná podání z jedné IP, neblokovat běžné návštěvníky). Zkontrolovat 2FA a oprávnění, ověření odesílací domény, SPF/DKIM/DMARC. Potvrzení nesmí být zaměněno za marketing.
- Formulář podkladů je dostupný každému, kdo zná URL; číslo zakázky není autentizace. Neobsahuje předvyplněné klientské údaje; před použitím ručně ověřit vazbu na schválenou zakázku. Pokud bude zneužíván, zvážit časově omezený token.

## Produkční akceptace (nezměřeno)
1. Po úspěšném Cloudflare deploy spustit GitHub Actions → Read-only production launch check → Run workflow (main), případně npm run check:live z prostředí s internetem. Kontroluje pouze GET: 200, canonical, 301 www/pages.dev, skutečné 404, API ready bez tajných hodnot, noindex, sitemap, robots, favicon a OG. Neodesílá e-maily.
2. Zítra (2. 12. 2026) ruční test obou formulářů, platné/neplatné údaje, kalkulace 2400 Kč s logem, dohodou + samostatných 599 Kč/rok, 6 kroků, podmíněná pole, koncept, přílohy, potvrzení, obsah Markdown a příjem do schránky; zkontrolovat reply-to, spam a fallback. Žádné reálné klientské údaje v testu.
3. Mobil/desktop: PageSpeed Insights https://pagespeed.web.dev/ (URL webodai.cz), sledovat laboratorní LCP/CLS/TBT a dostupná terénní CWV, neplést s reálnými daty, pokud nejsou. DevTools Network/Application – externí requesty, cookies, lokální koncept. Kontrola hlavičky, šipky, focus, layoutu a odkazů.
4. Cloudflare: deploy status, DNSSEC Pending → Active, přesměrování, SSL, rate limiting, žádné zbytečné trackery, revoke starého klíče, zkontrolovat omezení účtu a preview přístup.
5. GSC: https://search.google.com/search-console/ vybrat doménu webodai.cz, Soubory Sitemap: https://webodai.cz/sitemap.xml, ověřit úspěšné načtení. Kontrola URL homepage, živý test a požádat o indexaci až po schválení změn. Zatím žádná nová žádost o indexaci ani změna aktivace GSC.
6. Získat finální právní potvrzení, uzavřít zpracovatelské režimy a retenci. Poté zahájit první zakázku. MailerLite a další blogové úpravy po spuštění.

## Ověřené zdroje
- https://developers.google.com/search/docs/appearance/favicon-in-search
- https://developers.google.com/search/docs/appearance/core-web-vitals
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview
- https://developers.cloudflare.com/pages/configuration/headers/
- https://developers.cloudflare.com/pages/platform/limits/
- https://developers.cloudflare.com/waf/rate-limiting-rules/
- https://uoou.gov.cz/verejnost/qa-otazky-a-odpovedi/cookies
- https://eur-lex.europa.eu/eli/reg/2016/679/oj/ces
- https://eur-lex.europa.eu/eli/reg/2023/2854/oj/ces
- https://www.nic.cz/cs/whois/registrar/REG-WEDOS/
- https://openai.com/business-data/
- https://www.anthropic.com/legal
- https://resend.com/pricing
