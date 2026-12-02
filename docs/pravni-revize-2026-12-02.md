# Závěrečná právní revize – 2. 12. 2026

Rozsah: aktuální OP (18 článků), zásady soukromí, formuláře, serverová logika, šablona nabídky a interní provozní dokumentace. Výsledek je pracovní právní rešerše, nikoli advokátní posudek. Neověřené účty a skutečné smluvní vztahy nelze schválit pouhým čtením textů. Veřejná znění OP a zásad nebyla touto revizí změněna.

## Před první smlouvou – priority
1. Čl. 11.1 OP: paušál 1 000 Kč za dobrovolný export. Data Act, kap. VI, zejména čl. 2 bod 8, 23–31: pokud spravovaný hosting spadá pod služby zpracování dat, je v přechodném období poplatek za přechod omezen na přímo související náklady a od 12. 1. 2027 se zásadně neuplatní. Čl. 31 odst. 1 výjimka pro individuálně vyvinuté služby nenabízené v širokém komerčním měřítku vyžaduje individuální posouzení; zakázkový design sám neznamená individuální cloudovou službu. Posoudit také čl. 25 (smluvní přechod, kontinuita, vývoz, dostupnost dat) a čl. 18.1 OP ve spojení s § 1752 OZ. Do vyjasnění paušál neúčtovat. Doporučení ke schválení: základní export zaplaceného webu zdarma; výslovně objednané práce mimo zákonnou povinnou součinnost, např. nový design, nové funkce, individuálně nacenit. Neslibovat funkční backend mimo infrastrukturu. Upozornit na odchod a export výslovně v nabídce.
2. Čl. 16 OP: poměrně podrobné povinnosti zpracovatele. Chybí však konkretizace pro jednotlivou zakázku, jak samotný čl. 16.1 vyžaduje. Před zpracováním pro klienta uzavřít přílohu podle čl. 28 GDPR, určit skutečné zpracovatele, opatření, lhůty, přenosové záruky, instrukce, data a subjekty. Viz docs/priloha-gdpr-zakazky.md (pracovní formulář přílohy; vyžaduje vyplnění a odsouhlasení). Alternativa: standardní doložky EK 2021/915 s přílohami, které samy nenahrazují přenosový mechanismus podle kapitoly V. Neposílat identifikovatelné klientské podklady do AI, dokud není ověřen smluvní režim; veřejný údaj je stále osobní údaj. Pseudonymizace není totéž co anonymizace.
3. DSA: čl. 9.9 OP upravuje pozastavení nezákonného obsahu, avšak ne plný režim oznámení a odůvodnění. Zda spravovaný hosting je zprostředkovatelská/hostingová služba podle čl. 3 DSA, ověřit. Pokud ano, zejména čl. 11–14, 16–18; některé povinnosti platí i pro mikroposkytovatele. Připravit veřejný kontakt pro orgány i uživatele a elektronické oznámení s URL, odůvodněním, kontaktem s výjimkou podle čl. 16 odst. 2 písm. c), prohlášením o dobré víře. Potvrdit přijetí, posoudit objektivně a přiměřeně, oznámit rozhodnutí a nápravu; při omezení zdůvodnit zákazníkovi včetně příslušných informací podle čl. 17. Nepředpokládat povinnost interního systému stížností online platformy, pokud nejde o online platformu. Posoudit čl. 18.
4. Skutečné podmínky účtů: Cloudflare zveřejňuje DPA i pro self-serve smlouvy; Resend uvádí účinný čl. 28 DPA pro každý účet a ukládání obsahu v USA bez ohledu na odesílací region. To neověřuje konkrétní nastavení, další poskytovatele ani celý řetězec. U GitHub, e-mailu (FORPSI/VEDOS – skutečný poskytovatel dosud nepotvrzen) a AI ověřit smluvní subjekt, DPA, povolené použití, místo, přenosy a retenci. OpenAI má DPA pro příslušné firemní/vývojářské služby, Anthropic rozlišuje komerční a spotřebitelské podmínky. Neodvozovat vhodnost z pouhé existence veřejného DPA nebo opt-out trénování. Zkontrolovat aktuální záznamy o zpracování a proces mazání.
5. Cookie/marketing: současné zásady popisují technické technologie, Turnstile a lokální koncept. Ověřit skutečnou síť a cookies v produkci vč. Cloudflare nastavení. Před Meta Pixel/remarketingem nebo jiným netechnickým sledováním aktualizovat zásady, řešit souhlas před spuštěním technologie, stejně snadné odmítnutí i odvolání. Pouhé placení reklamy bez trackingu samo o sobě cookie lištu nevyžaduje.

## Kontrola ostatních článků OP
- Čl. 1–3: smlouva e-mailem, přiložit znění OP k nabídce, archivovat výslovné potvrzení. IČO není důkaz B2B účelu; odmítnout soukromé objednávky. Ověřit aktuální identifikaci a status DPH u provozovatele.
- Čl. 4–8: cena, záloha, doplatek, první návrh, rozsah, kolo připomínek, vady, dodatečné lhůty a vypořádání zálohy konzistentní s dohodnutým modelem. Záloha není automaticky nevratná. Čl. 8.2/8.3 omezuje náhradu i při rozsáhlé práci na 1 000 Kč; obchodní riziko akceptované podle stávajících OP. Doložit odpracovanou dobu a náklady; při skončení z důvodů na straně dodavatele vrátit zálohu. Zákonná práva při porušení smlouvy zachovat.
- Čl. 9–10: transparentně upozornit na neurčitou dobu bezplatného hostingu, možnost výpovědi a obnovu domény zákazníkem. Roční péče není předplacený monitoring ani SLA. Zamezit ztrátě domény při pozdním upozornění; konkrétní držitel a přístup potvrdit. 
- Čl. 12–15: vady mimo limit připomínek; není zvláštní smluvní záruka, ale zákonná práva zůstávají. Nevýhradní licence až po doplatku, pozor na licence podkladů a třetích stran, výhradní logo neslibovat. Limit škody čl. 15.2 s výjimkami není univerzální ochrana; posoudit § 2898 OZ, čl. 82 GDPR a individuální odpovědnost. Ujednání zvlášť uvést v nabídce.
- Čl. 17–18: § 1752 OZ vyžaduje přiměřenou dobu pro přechod jinam a žádnou zvláštní zátěž při odmítnutí změny. Třicet dnů nemusí vždy stačit; právníkovi doporučit bezplatné předání a přiměřenou dobu, případně změny pouze výslovnou dohodou. Místní příslušnost ověřit podle § 89a OSŘ. 
- Zásady ochrany osobních údajů: přehled účelů, základů, kategorií, práv a lhůt solidní. Předávání mimo EHP konkretizovat podle skutečných účtů a záruk, technické logy doplnit skutečnou retenční lhůtou nebo přesnými kritérii. U dat získaných od zákazníka rozlišit správce a zpracovatele (čl. 13/14 GDPR). Neuvádět dodavatele, kteří se ve skutečnosti nepoužívají.

## Zdroje (ověřeno 2. 12. 2026)
- https://eur-lex.europa.eu/eli/reg/2023/2854/oj (Data Act)
- https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained
- https://eur-lex.europa.eu/eli/reg/2016/679/oj
- https://eur-lex.europa.eu/eli/dec_impl/2021/915/oj
- https://eur-lex.europa.eu/eli/reg/2022/2065/oj
- https://ctu.gov.cz/povinnosti-poskytovatelu-sluzeb
- https://krajta.slv.cz/2012/89/par_1752
- https://obcanskyzakonik.justice.cz/index.php/smluvni-pravo/konkretni-zmeny-ve-zvlastni-casti/smlouva-o-dilo
- https://uoou.gov.cz/verejnost/qa-otazky-a-odpovedi/cookies
- https://www.cloudflare.com/cloudflare-customer-dpa/
- https://resend.com/security/gdpr
- https://resend.com/legal/dpa
- https://openai.com/policies/data-processing-addendum/
- https://www.anthropic.com/legal
