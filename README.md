# Ubytování u Holoubka (Pasohlávky)

Statický web v Next.js + TypeScript + Tailwind CSS. Export do `out/` pro GitHub Pages / vlastní doménu.

## Lokální spuštění

```bash
npm install
cp .env.example .env.local   # volitelně doplňte Web3Forms klíč
npm run dev
```

Build:

```bash
CUSTOM_DOMAIN=true npm run build
```

## Formulář poptávky

1. Ideálně: klíč z [web3forms.com](https://web3forms.com) na e-mail majitelky → `NEXT_PUBLIC_WEB3FORMS_KEY`
2. Nebo Formspree URL → `NEXT_PUBLIC_FORM_ENDPOINT`
3. Bez klíče formulář otevře `mailto:` s vyplněnou poptávkou

V CI nastavte GitHub Secrets se stejnými názvy (viz `.github/workflows/deploy.yml`).

## Doména a Search Console

- Kanonická doména v kódu: `https://ubytovaniuholoubka.cz` (`lib/site.ts`, `public/CNAME`)
- Deploy workflow staví s `CUSTOM_DOMAIN=true` (bez `/u_holoubka` prefixu)
- V DNS u registrátora nastavte A/AAAA nebo CNAME na GitHub Pages
- Search Console: přidejte property, získejte verification string → secret `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` → znovu deploy
- Po indexaci odešlete sitemap: `https://ubytovaniuholoubka.cz/sitemap.xml`

## Obsah

Texty a fakta: `lib/content.ts`. Zbývající majitelské položky: `TODO-doplnit.md`.
