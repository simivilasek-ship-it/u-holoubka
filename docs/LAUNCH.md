# Launch checklist — Ubytování u Holoubka

## Už připraveno v repu

- [x] `SITE_URL` = `https://ubytovaniuholoubka.cz` (`NEXT_PUBLIC_SITE_URL`)
- [x] Deploy z kořene, `public/CNAME` (`ubytovaniuholoubka.cz`) a `.nojekyll`
- [ ] DNS u registrátora a vlastní doména v GitHub → Settings → Pages
- [x] Secrets slots: Web3Forms, Form endpoint, Google verification
- [x] `sitemap.xml` včetně `/ochrana-udaju/`
- [x] Production build ověřen (`npm run build`)

## Co udělat při napojení hostingu

1. Inicializovat git remote (pokud ještě není) a pushnout `main`
2. V GitHub → Settings → Pages: Source = GitHub Actions
3. U registrátora: apex `A` na `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; `www` CNAME na `simivilasek-ship-it.github.io`. V GitHub → Settings → Pages uložit custom domain `ubytovaniuholoubka.cz` (deploy z Actions soubor `CNAME` ignoruje).
4. Secrets (Settings → Secrets and variables → Actions):
   - `NEXT_PUBLIC_WEB3FORMS_KEY` (doporučeno)
   - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (z Search Console)
5. Po deployi: [Google Search Console](https://search.google.com/search-console) → přidat URL prefix property → ověřit → odeslat `https://ubytovaniuholoubka.cz/sitemap.xml`
6. Test: otevřít web, odeslat testovací poptávku, zavolat sticky CTA na mobilu

## IČO

Hotovo v obsahu: Penzion Pasohlávky s.r.o., IČO 22531459.

## Formulář

Bez e-mailového klíče odeslání otevře WhatsApp s vyplněnou poptávkou. Volitelně `NEXT_PUBLIC_WEB3FORMS_KEY` pro tiché odeslání e-mailem.
