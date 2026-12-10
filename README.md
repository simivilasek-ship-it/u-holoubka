# Ubytování u Holoubka (Pasohlávky)

Statický web v Next.js + TypeScript + Tailwind CSS. Export do `out/` pro GitHub Pages / vlastní doménu.

## Lokální spuštění

```bash
npm install
cp .env.example .env.local   # volitelně doplňte Web3Forms klíč
npm run dev
```

Build (jako na GitHub Pages, cesty od kořene):

```bash
npm run build
```

## Formulář poptávky

1. Bez nastavení: odeslání otevře **WhatsApp** majitelky s vyplněnou poptávkou (funguje na GitHub Pages hned)
2. Volitelně tiché e-mailové odeslání: klíč z [web3forms.com](https://web3forms.com) → GitHub Secret `NEXT_PUBLIC_WEB3FORMS_KEY`
3. Nebo Formspree URL → `NEXT_PUBLIC_FORM_ENDPOINT`

FormSubmit.co / čistý `mailto:` nepoužíváme jako hlavní cestu.

V CI nastavte GitHub Secrets se stejnými názvy (viz `.github/workflows/deploy.yml`).

## Doména a Search Console

- Produkční URL: https://ubytovaniuholoubka.cz/ (`www` vede na stejný web přes DNS)
- Deploy staví z kořene (bez `basePath`) a do `out/` dává `CNAME` i `.nojekyll`
- Search Console: verification → secret `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` → znovu deploy
- Sitemap: `https://ubytovaniuholoubka.cz/sitemap.xml`

## Obsah

Texty a fakta: `lib/content.ts`. Zbývající majitelské položky: `TODO-doplnit.md`.
