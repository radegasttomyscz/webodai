# webodai.cz

Služba tvorby jednoduchých firemních webů na klíč pro podnikatele. Aktuální obchodní a provozní plán: [PROJECT-TODO.md](PROJECT-TODO.md). [TODO.md](TODO.md) je historický seznam původního generátoru, nikoli požadavky současného produktu.

## Produkce
- Statické HTML/CSS/JS, Vite build, Cloudflare Pages (main, npm run build, dist).
- Poptávka a podrobné zadání: Pages Function /api/poptavka, Resend a Turnstile. Tajné proměnné pouze na serveru. Žádné skutečné podklady klientů, faktury nebo klíče v tomto veřejném repozitáři.
- Individuální nabídka a pevná záloha 1 000 Kč, zbytek před spuštěním. Zákazník nekupuje automatické generování.
- Původní React generátor a Worker jsou archivní, mimo aktuální produkční tok.

## Lokální ověření
```sh
npm install
npm run dev
npm run build
npm run test:enquiry
npm run test:blog
npm run check:live
```
Testy poptávky používají výhradně simulované externí služby. Produkční check jen GET. Browser QA v GitHub Actions. Nezaměňovat úspěšný build s ověřením ostrého nasazení.
## Provoz
- [Proces zakázky](docs/klientske-zakazky.md)
- [Pracovní prompt](docs/prompt-klientsky-web.md)
- [Nabídka](docs/nabidka-email.md)
- [Simulace zakázek a akceptace](docs/simulace-zakazek.md)
- [Předstartovní audit](docs/predstartovni-audit.md)
