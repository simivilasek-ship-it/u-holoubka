# Launch checklist — Ubytování u Holoubka

## Už připraveno v repu

- [x] `SITE_URL` = GitHub Pages URL (`NEXT_PUBLIC_SITE_URL`)
- [x] Deploy workflow s `CUSTOM_DOMAIN=false` (basePath `/u-holoubka`)
- [ ] Až bude vlastní doména: `CUSTOM_DOMAIN=true` + `public/CNAME` + DNS
- [x] Secrets slots: Web3Forms, Form endpoint, Google verification
- [x] `sitemap.xml` včetně `/ochrana-udaju/`
- [x] Production build ověřen (`CUSTOM_DOMAIN=true npm run build`)

## Co udělat při napojení hostingu

1. Inicializovat git remote (pokud ještě není) a pushnout `main`
2. V GitHub → Settings → Pages: Source = GitHub Actions
3. U registrátora domény: CNAME `ubytovaniuholoubka.cz` → `*.github.io` (nebo A záznamy dle GH docs)
4. Secrets (Settings → Secrets and variables → Actions):
   - `NEXT_PUBLIC_WEB3FORMS_KEY` (doporučeno)
   - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (z Search Console)
5. Po deployi: [Google Search Console](https://search.google.com/search-console) → přidat URL prefix property → ověřit → odeslat `https://ubytovaniuholoubka.cz/sitemap.xml`
6. Test: otevřít web, odeslat testovací poptávku, zavolat sticky CTA na mobilu

## IČO

Hotovo v obsahu: Penzion Pasohlávky s.r.o., IČO 22531459.

## Formulář

Bez e-mailového klíče odeslání otevře WhatsApp s vyplněnou poptávkou. Volitelně `NEXT_PUBLIC_WEB3FORMS_KEY` pro tiché odeslání e-mailem.
