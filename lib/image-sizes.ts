/** Skutecne rozmery fotek ve slozce public/foto/ (px). */
export const imageSizes: Record<string, { width: number; height: number }> = {
  "/foto/dron-dum.jpg": { width: 1000, height: 564 },
  "/foto/dron-dum-2.jpg": { width: 1024, height: 707 },
  "/foto/exterier-dum.jpg": { width: 2000, height: 1355 },
  "/foto/hero-pasohlavky-leto.jpg": { width: 2400, height: 1626 },
  "/foto/holub-v-okne.jpg": { width: 682, height: 1024 },
  "/foto/herna-ping-pong.jpg": { width: 2000, height: 1443 },
  "/foto/herna-detsky-koutek.jpg": { width: 2000, height: 1333 },
  "/foto/herna-sofa.jpg": { width: 2000, height: 1333 },
  "/foto/herna-sipky.jpg": { width: 1333, height: 2000 },
  "/foto/jidelna.jpg": { width: 1334, height: 2000 },
  "/foto/jidelna-detail.jpg": { width: 2000, height: 1277 },
  "/foto/obyvaci-pokoj.jpg": { width: 2000, height: 1333 },
  "/foto/obyvaci-pokoj-kamna.jpg": { width: 2000, height: 1500 },
  "/foto/loznice-1.jpg": { width: 2000, height: 1333 },
  "/foto/loznice-1-skrin.jpg": { width: 2000, height: 1333 },
  "/foto/loznice-2.jpg": { width: 1500, height: 2000 },
  "/foto/loznice-3.jpg": { width: 1500, height: 2000 },
  "/foto/loznice-4.jpg": { width: 1500, height: 2000 },
  "/foto/podkrovi-loznice.jpg": { width: 1500, height: 2000 },
  "/foto/podkrovi-pokoj.jpg": { width: 2000, height: 1500 },
  "/foto/podkrovi-koutek.jpg": { width: 2000, height: 1333 },
  "/foto/kuchyne.jpg": { width: 2000, height: 1500 },
  "/foto/kuchyne-jidelna.jpg": { width: 1333, height: 2000 },
  "/foto/kuchyne-trouba.jpg": { width: 1348, height: 2000 },
  "/foto/koupelna-sprcha.jpg": { width: 1500, height: 2000 },
  "/foto/koupelna-bezove-obklady.jpg": { width: 1500, height: 2000 },
  "/foto/koupelna-vana.jpg": { width: 1484, height: 2000 },
  "/foto/wc.jpg": { width: 1466, height: 2000 },
  "/foto/galerie-01-dum-exterier.jpg": { width: 2000, height: 1355 },
  "/foto/galerie-02-zahrada-posezeni.jpg": { width: 1100, height: 1400 },
  "/foto/galerie-06-terasa-rano.jpg": { width: 1600, height: 1050 },
  "/foto/o-ubytovani-dum-zahrada.jpg": { width: 1200, height: 1500 },
  "/foto/og-u-holoubka.jpg": { width: 1200, height: 630 },
};


export function imageSize(src: string): { width: number; height: number } {
  return imageSizes[src] ?? { width: 2000, height: 1333 };
}
