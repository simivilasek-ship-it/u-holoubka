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

1. Bez nastavení: odeslání otevře **WhatsApp** majitelky s vyplněnou poptávkou (funguje na GitHub Pages hned)
2. Volitelně tiché e-mailové odeslání: klíč z [web3forms.com](https://web3forms.com) → GitHub Secret `NEXT_PUBLIC_WEB3FORMS_KEY`
3. Nebo Formspree URL → `NEXT_PUBLIC_FORM_ENDPOINT`

FormSubmit.co / čistý `mailto:` nepoužíváme jako hlavní cestu.

V CI nastavte GitHub Secrets se stejnými názvy (viz `.github/workflows/deploy.yml`).

## Doména a Search Console

- Aktuální Pages URL: https://simivilasek-ship-it.github.io/u-holoubka/
- Deploy staví s `CUSTOM_DOMAIN=false` → `basePath=/u-holoubka` (nutné pro project site)
- Vlastní doména později: `CUSTOM_DOMAIN=true`, `public/CNAME`, DNS u registrátora, `NEXT_PUBLIC_SITE_URL`
- Search Console: verification → secret `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` → znovu deploy
- Sitemap: `https://simivilasek-ship-it.github.io/u-holoubka/sitemap.xml`

## Obsah

Texty a fakta: `lib/content.ts`. Zbývající majitelské položky: `TODO-doplnit.md`.
