# Závěrečná akceptace – webodai.cz (2. 12. 2026)
## Ověřeno
- Browser QA 35/35: [46865260562](https://github.com/radegasttomyscz/webodai/actions/runs/46865260562).
- Server 13/13, blog 11/11, live 10/10: [46879059685](https://github.com/radegasttomyscz/webodai/actions/runs/46879059685). Mocky nejsou důkazem doručitelnosti.
- Nasazení nových obrázků a loga potvrzeno, homepage indexována, živý SEO audit bez upozornění.
- Lighthouse 96 mobil / 98 desktop, ostatní kategorie 100. Měření před potvrzením deploye poslední optimalizace; CrUX neověřen.
- Blog 8 nevydaných URL 404, správná sitemap. Plánované vydání 3. 12. 08:15 CET; automatická kontrola po uvolnění článku, skutečné vydání zatím neověřeno.
## Zbývající ruční akceptace
1. Odeslat jednu označenou testovací poptávku přes homepage s vlastní kontrolovanou e-mailovou adresou; vybrat logo a QR web. Ověřit e-mail provozovateli i potvrzení zákazníkovi, Reply-To, orientační cenu 2500 Kč, zálohu 1000 Kč. Nejde o reálnou objednávku.
2. Odeslat označené testovací zadání přes /podklady/ s vlastními testovacími údaji a jedním neosobním JPG/PNG/WebP pod limitem 6 MB. Ověřit přílohu podklad-1, zadani-webu.md, absenci soukromých údajů v exportu a potvrzovací e-mail. Testovací zprávy nepovažovat za zakázky.
3. Cloudflare/registrátor: DNSSEC ve 13:14 CET DS=0, DNSKEY=2, A AD=false. Zkontrolovat stav aktivace a soulad DS s Cloudflare; nenahrazovat záznamy naslepo. Ověřit retenci, rate limiting, zneplatnění nepotřebných starých klíčů po kontrole jejich použití.
4. Právní/GDPR akceptace podle docs/predstartovni-audit.md a docs/klient-gdpr-checklist.md. Nejde o právní posudek.
5. Po prvním vydání ověřit publikační běh a skutečnou indexaci/sitemap v Search Console. Integrace GSC je read-only.
## Rozhodnutí
Technické automatizované kontroly uzavřeny k uvedenému času, manuální a právní akceptace nikoliv. Žádné skutečné e-maily, změny DNS, faktury ani kampaně provedené tímto auditem.
