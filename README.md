# Ubytování u Holoubka (Pasohlávky)

Statický web v Next.js + TypeScript + Tailwind CSS. Export do `out/` pro GitHub Pages / vlastní doménu.

## Lokální spuštění

```bash
npm install
cp .env.example .env.local   # volitelně doplňte Web3Forms klíč
npm run dev
```

Build (jako na GitHub Pages):

```bash
GITHUB_ACTIONS=true CUSTOM_DOMAIN=false npm run build
```

## Formulář poptávky

1. Ideálně: klíč z [web3forms.com](https://web3forms.com) na e-mail majitelky (`pasohlavky2@gmail.com`) → GitHub Secret `NEXT_PUBLIC_WEB3FORMS_KEY`
2. Nebo Formspree URL → `NEXT_PUBLIC_FORM_ENDPOINT`
3. Bez klíče formulář otevře `mailto:` s vyplněnou poptávkou (spolehlivý fallback na GitHub Pages)

FormSubmit.co nepoužíváme — Cloudflare challenge blokuje AJAX odeslání a první aktivace e-mailem je nespolehlivá.

V CI nastavte GitHub Secrets se stejnými názvy (viz `.github/workflows/deploy.yml`).

## Doména a Search Console

- Aktuální Pages URL: https://simivilasek-ship-it.github.io/u-holoubka/
- Deploy staví s `CUSTOM_DOMAIN=false` → `basePath=/u-holoubka` (nutné pro project site)
- Vlastní doména později: `CUSTOM_DOMAIN=true`, `public/CNAME`, DNS u registrátora, `NEXT_PUBLIC_SITE_URL`
- Search Console: verification → secret `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` → znovu deploy
- Sitemap: `https://simivilasek-ship-it.github.io/u-holoubka/sitemap.xml`

## Obsah

Texty a fakta: `lib/content.ts`. Zbývající majitelské položky: `TODO-doplnit.md`.
