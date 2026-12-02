# Simulace zakázek – 2. 12. 2026

Výhradně fiktivní scénáře. Žádné reálné kontakty, faktury, registrace, platby, odesílání e-mailů ani nasazení klientů. Cenové částky vycházejí z platného projektového ceníku; náklady a časy jsou hypotézy, nikoli naměřená práce.

| Scénář | Rozsah | Jednorázově | Záloha | Doplatek | Roční péče od 2. roku |
|---|---|---:|---:|---:|---|
| SIM-001 – montáž polic | Jednostránkový web, nabídka, kontakt, bez doplňků | 2 000 | 1 000 | 1 000 | ne |
| SIM-002 – kosmetické studio | Ceník, galerie, logo, QR na web | 2 500 | 1 000 | 1 500 | volitelně 599 Kč |
| SIM-003 – úklid | Neúplné podklady, formulář bez cílového e-mailu, nejasný rozsah rezervací | zatím neschváleno | nevystavit | neurčeno | neurčeno |

## SIM-001: stolní průchod
Poptávka: pouze nezávazná, odpověď návrhem rozsahu 2 000 Kč. Výslovné potvrzení nabídky teprve umožní zálohu. V podkladech testovací veřejný název, montáž polic, pracovní oblast dle potvrzení, kontakt pouze z ověřeného zadání. Nezavádět cenu služby, počet zákazníků, léta praxe ani recenze, které nejsou dodané. Po modelovém připsání zálohy a úplnosti podkladů běží lhůta. Při schválení po jednom kole drobných připomínek zbývá 1 000 Kč. Spuštění a předání až po doplatku a ověření domény.
Výstup stolního průchodu: obchodní aritmetika konzistentní; skutečný nový web, fakturace a hosting neověřeny.

## SIM-002: složitější rozsah
Nabídka 2 000 + 400 logo + 100 QR = 2 500 Kč. Samostatných 599 Kč ročně od druhého roku pouze při sjednání, nezvyšuje první doplatek. Vyžádat ceník, oprávnění k fotkám, text loga a konkrétní odkaz pro QR. Připomínka změnit barvu je drobná; požadavek na nový online rezervační systém posoudit a nacenit zvlášť. Nezaměňovat fotografii ilustrace za skutečnou provozovnu.

## SIM-003: zastavení zakázky
Chybějící cílový e-mail formuláře blokuje podrobné zadání. Nejasný rozsah rezervací vyžaduje doplnění před nabídkou. Nepřijímat zákazníkovu představu komplexního rezervačního systému automaticky do základní ceny. Po schválení a zaplacení zálohy stále nezačínat lhůtu bez kompletních podkladů.

## Testy a evidence
- scripts/test-enquiry.mjs: skutečný serverový handler s izolovanými náhradami Resend/Turnstile. Žádné vnější HTTP požadavky v testech. 13/13 prošlo v GitHub Actions 46856575905 (2. 12. 2026).
- scripts/check-live.mjs: pouze GET na ostré doméně, žádné odeslání formuláře; 8/8 prošlo ve stejném běhu.
- Skutečné potvrzovací e-maily, doručitelnost a okrajové scénáře browser wizardu zůstávají produkční akceptací.
- Před první placenou zakázkou vytvořit jeden kompletní neveřejný pilot s novým klientským zadáním, změřit čas po etapách a skutečné náklady. Žádné faktické měření zatím neproběhlo.

## Záznam času pro pilot
| Etapa | Plán min | Skutečnost min |
|---|---:|---:|
| Poptávka, nabídka a administrativa | 15 | |
| Kontrola podkladů | 10 | |
| Tvorba prvního návrhu | 35 | |
| Kontrola a opravy | 20 | |
| Jedno kolo připomínek | 15 | |
| Doména, nasazení a předání | 20 | |
| Celkem | 115 | |

Modelové přímé náklady 250 Kč, zůstává 1 750 Kč před daněmi, režií a akvizicí. Při 60 min = 1 750 Kč/h; při 115 min ≈ 913 Kč/h; při 180 min ≈ 583 Kč/h. Doplnit skutečné náklady na doménu, AI, externí služby a získání zákazníka. Čas 60 minut je ambiciózní cíl, ne ověřená kapacita.

## Interní pilot SIM-001
První pracovní HTML návrh: [pilot-sim-001/index.html](pilot-sim-001/index.html). Záměrně bez fotografií skutečných realizací, bez skutečných kontaktů a bez formuláře; vlastní schematická ilustrace. Nejde o součást produkce. Doplnit kontakty a potvrdit pracovní oblast a proces podle skutečně schválených podkladů. Vizuální kontrola a čas celé zakázky nejsou zatím změřené.
