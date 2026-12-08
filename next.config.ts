import type { NextConfig } from "next";

/** "/u-holoubka", "u-holoubka/" → "/u-holoubka"; prazdne a "/" → "". */
function normalizeBasePath(value: string): string {
  const trimmed = value.trim();
  if (!trimmed || trimmed === "/") return "";
  const withSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withSlash.replace(/\/+$/, "");
}

// Prednost: NEXT_PUBLIC_BASE_PATH (i prazdny retezec = koren).
// Jinak GitHub Pages project site: /u-holoubka, pokud CUSTOM_DOMAIN neni true.
// next/image s unoptimized basePath samo neprida — verejne soubory prefixuje withBase().
const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH;
const onPages = process.env.GITHUB_ACTIONS === "true";
const customDomain = process.env.CUSTOM_DOMAIN === "true";
const basePath =
  configuredBasePath !== undefined
    ? normalizeBasePath(configuredBasePath)
    : onPages && !customDomain
      ? "/u-holoubka"
      : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Dev browsery / agenty často jdou přes 127.0.0.1 místo localhost.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  ...(basePath
    ? {
        basePath,
        assetPrefix: basePath,
      }
    : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
