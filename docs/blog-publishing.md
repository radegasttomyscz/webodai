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
