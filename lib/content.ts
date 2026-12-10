import { imageSize } from "@/lib/image-sizes";
import { withBase } from "@/lib/paths";
import { homeRoutes, SITE_NAME, SITE_URL, type Locale } from "@/lib/site";

/** Překlady v datech; web běží jen v češtině (`Locale = "cs"`). */
export type L = { cs: string; en: string; de: string };

/* ---------------------------------------------------------------------------
 *  Overena fakta
 * ------------------------------------------------------------------------- */
export const ADDRESS_STREET = "Pasohlávky 70";
export const ADDRESS_CITY = "Pasohlávky";
export const ADDRESS_POSTAL = "691 22";
export const ADDRESS_FULL = "Pasohlávky 70, 691 22 Pasohlávky";
export const ADDRESS_REGION = { cs: "jižní Morava", en: "South Moravia", de: "Südmähren" };

export const PHONE_LABEL = "+420 606 755 594";
export const PHONE_HREF = "tel:+420606755594";

export const EMAIL = "pasohlavky2@gmail.com";
export const EMAIL_HREF = `mailto:${EMAIL}`;

export const PREVIO_URL =
  "https://booking.previo.app/index/step-1/?hotId=788961&currency=CZK&lang=cs";

export const MAX_GUESTS = 15;
export const BEDROOMS_COUNT = 4;
export const BATHROOMS_COUNT = 3;
export const PARKING_CARS = 4;
export const AREA_SQM = 250;
export const BOOKING_RATING = "9,0";
/** Ověřeno na Booking.com (profil hotelu, březen 2026 snapshot). */
export const BOOKING_REVIEW_COUNT = 6;

export const GEO = { lat: 48.90394, lng: 16.5453 };
export const MAP_EMBED_URL =
  "https://www.openstreetmap.org/export/embed.html?bbox=16.525%2C48.893%2C16.565%2C48.915&layer=mapnik&marker=48.90394%2C16.5453";
export const MAPY_CZ_URL = "https://mapy.cz/zakladni?x=16.5453&y=48.90394&z=17";
export const GOOGLE_MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=48.90394,16.5453&z=15&output=embed";

export const BOOKING_URL = "https://www.booking.com/hotel/cz/ubytovani-u-holoubka.cs.html";

/** Stejné jako hlavní telefon (WhatsApp). */
export const WHATSAPP_NUMBER = "420606755594";
export function whatsappHref(_locale: Locale = "cs") {
  const text = "Dobrý den, chtěl(a) bych ověřit termín u Holoubka.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** Provozovatel ubytování (správce údajů). */
export const OPERATOR_NAME = "Penzion Pasohlávky s.r.o.";
export const OPERATOR_ICO = "22531459";
/** Řádek pod logem v patičce, přesně dle majitelky. */
export const OPERATOR_FOOTER = `${OPERATOR_NAME}, IČO: ${OPERATOR_ICO}, ${ADDRESS_FULL}`;
export const CHECK_IN = "od 15:00";
export const CHECK_OUT = "do 10:00";
export const BEDS_COUNT = 15;
export const DAMAGE_DEPOSIT = "5 000 Kč";
export const PRIVACY_PATH = "/ochrana-udaju/";

export const ctaPrimary =
  "inline-flex items-center justify-center whitespace-nowrap rounded-[6px] bg-accent px-[22px] py-[14px] text-[15px] font-semibold text-white no-underline transition-colors duration-200 hover:bg-accent-lt";
export const ctaOutline =
  "inline-flex items-center justify-center whitespace-nowrap rounded-[6px] border-[1.5px] border-accent bg-transparent px-[22px] py-[14px] text-[15px] font-semibold text-accent no-underline transition-colors duration-200 hover:bg-accent/10";
export const ctaAccentOutline =
  "inline-flex items-center justify-center whitespace-nowrap rounded-[6px] border-[1.5px] border-accent bg-transparent px-[22px] py-[14px] text-[15px] font-semibold text-accent no-underline transition-colors duration-200 hover:bg-accent/10";

export const FEATURED_GALLERY_COUNT = 5;

/* ---------------------------------------------------------------------------
 *  Fotografie
 * ------------------------------------------------------------------------- */
export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

type RawPhoto = {
  id: string;
  label: L;
  alt: L;
};

const RAW_PHOTOS: RawPhoto[] = [
  {
    id: "exterier-dum",
    label: { cs: "dům zvenku", en: "house exterior", de: "Haus von außen" },
    alt: {
      cs: "Průčelí domu Ubytování u Holoubka v Pasohlávkách se zelenými okny a oblouky",
      en: "Front view of Ubytování u Holoubka house in Pasohlávky with arches and green window frames",
      de: "Vorderansicht des Hauses Ubytování u Holoubka in Pasohlávky mit Bögen und grünen Fenstern",
    },
  },
  {
    id: "dron-dum-2",
    label: { cs: "dům ze vzduchu", en: "house from above", de: "Haus von oben" },
    alt: {
      cs: "Letecký pohled na dům Ubytování u Holoubka v Pasohlávkách, bílá fasáda a červená střecha",
      en: "Aerial view of the Ubytování u Holoubka house in Pasohlávky, white walls and a red roof",
      de: "Luftaufnahme des Hauses Ubytování u Holoubka in Pasohlávky, weiße Fassade und rotes Dach",
    },
  },
  {
    id: "holub-v-okne",
    label: { cs: "holub v okně", en: "dove in the window", de: "Taube im Fenster" },
    alt: {
      cs: "Dekorativní holub ve zeleném okně domu Ubytování u Holoubka",
      en: "Decorative dove in a green window at Ubytování u Holoubka",
      de: "Dekorative Taube im grünen Fenster von Ubytování u Holoubka",
    },
  },
  {
    id: "kuchyne",
    label: { cs: "kuchyň", en: "kitchen", de: "Küche" },
    alt: {
      cs: "Vybavená kuchyň s bílou linkou, pracovní deskou a stolem v domě Ubytování u Holoubka",
      en: "Equipped kitchen with white units, worktop and table",
      de: "Ausgestattete Küche mit weißer Küchenzeile, Arbeitsplatte und Tisch",
    },
  },
  {
    id: "obyvaci-pokoj",
    label: { cs: "společný prostor", en: "living room", de: "Wohnzimmer" },
    alt: {
      cs: "Společný obývací prostor s velkou sedací soupravou",
      en: "Shared living area with a large sofa",
      de: "Gemeinsamer Wohnbereich mit großem Sofa",
    },
  },
  {
    id: "jidelna",
    label: { cs: "jídelna", en: "dining room", de: "Esszimmer" },
    alt: {
      cs: "Jídelna s dlouhým dřevěným stolem pro společné stolování",
      en: "Dining room with a long wooden table",
      de: "Esszimmer mit langem Holztisch",
    },
  },
  {
    id: "herna-ping-pong",
    label: { cs: "herna: stolní tenis", en: "game room: table tennis", de: "Spielzimmer: Tischtennis" },
    alt: {
      cs: "Herna se stolem na stolní tenis",
      en: "Game room with a table tennis table",
      de: "Spielzimmer mit Tischtennisplatte",
    },
  },
  {
    id: "herna-sipky",
    label: { cs: "herna: šipky", en: "game room: darts", de: "Spielzimmer: Dart" },
    alt: {
      cs: "Terč na šipky v herně domu",
      en: "Dartboard in the game room",
      de: "Dartscheibe im Spielzimmer",
    },
  },
  {
    id: "loznice-1",
    label: { cs: "první ložnice", en: "first bedroom", de: "erstes Schlafzimmer" },
    alt: {
      cs: "První ložnice s manželskou postelí v domě Ubytování u Holoubka",
      en: "First bedroom with a double bed at Ubytování u Holoubka",
      de: "Erstes Schlafzimmer mit Doppelbett im Haus Ubytování u Holoubka",
    },
  },
  {
    id: "loznice-2",
    label: { cs: "druhá ložnice", en: "second bedroom", de: "zweites Schlafzimmer" },
    alt: {
      cs: "Druhá ložnice s postelemi připravenými pro hosty",
      en: "Second bedroom with beds made for guests",
      de: "Zweites Schlafzimmer mit fertig bezogenen Betten",
    },
  },
  {
    id: "loznice-3",
    label: { cs: "třetí ložnice", en: "third bedroom", de: "drittes Schlafzimmer" },
    alt: {
      cs: "Třetí ložnice se světlým interiérem a postelemi",
      en: "Third bedroom with a bright interior and beds",
      de: "Drittes Schlafzimmer mit hellem Interieur und Betten",
    },
  },
  {
    id: "loznice-4",
    label: { cs: "čtvrtá ložnice", en: "fourth bedroom", de: "viertes Schlafzimmer" },
    alt: {
      cs: "Čtvrtá ložnice připravená pro více hostů",
      en: "Fourth bedroom ready for several guests",
      de: "Viertes Schlafzimmer für mehrere Gäste",
    },
  },
  {
    id: "koupelna-sprcha",
    label: { cs: "koupelna se sprchou", en: "bathroom with shower", de: "Badezimmer mit Dusche" },
    alt: {
      cs: "Koupelna se sprchovým koutem a umyvadlem",
      en: "Bathroom with shower cabin and washbasin",
      de: "Badezimmer mit Dusche und Waschbecken",
    },
  },
  {
    id: "koupelna-vana",
    label: { cs: "koupelna s vanou", en: "bathroom with bathtub", de: "Badezimmer mit Badewanne" },
    alt: {
      cs: "Koupelna s vanou a umyvadlem",
      en: "Bathroom with bathtub and sink",
      de: "Badezimmer mit Badewanne und Waschbecken",
    },
  },
  {
    id: "obyvaci-pokoj-kamna",
    label: { cs: "obývák s kamny", en: "living room with stove", de: "Wohnzimmer mit Ofen" },
    alt: {
      cs: "Obývací pokoj s kamny",
      en: "Living room with a wood stove",
      de: "Wohnzimmer mit Kaminofen",
    },
  },
  {
    id: "kuchyne-trouba",
    label: { cs: "kuchyň: sporák a trouba", en: "kitchen: hob and oven", de: "Küche: Herd und Backofen" },
    alt: {
      cs: "Varná deska, trouba a digestoř v kuchyni",
      en: "Cooktop, oven and extractor hood in the kitchen",
      de: "Kochfeld, Backofen und Dunstabzug in der Küche",
    },
  },
  {
    id: "jidelna-detail",
    label: { cs: "jídelní stůl", en: "dining table", de: "Esstisch" },
    alt: {
      cs: "Detail prostřeného jídelního stolu",
      en: "Detail of the set dining table",
      de: "Detail des gedeckten Esstisches",
    },
  },
  {
    id: "herna-detsky-koutek",
    label: { cs: "herna: zázemí pro děti", en: "game room: kids area", de: "Spielzimmer: Kinderbereich" },
    alt: {
      cs: "Část herny pro děti",
      en: "Children corner in the game room",
      de: "Kinderbereich im Spielzimmer",
    },
  },
  {
    id: "koupelna-bezove-obklady",
    label: { cs: "třetí koupelna", en: "third bathroom", de: "drittes Badezimmer" },
    alt: {
      cs: "Třetí koupelna v domě",
      en: "Third bathroom in the house",
      de: "Drittes Badezimmer im Haus",
    },
  },
  {
    id: "podkrovi-loznice",
    label: { cs: "podkroví", en: "attic room", de: "Dachgeschoss" },
    alt: {
      cs: "Podkrovní část s lůžky",
      en: "Attic sleeping area",
      de: "Schlafbereich im Dachgeschoss",
    },
  },
  {
    id: "sauna-relax",
    label: { cs: "sauna: zázemí", en: "sauna lounge", de: "Sauna-Vorraum" },
    alt: {
      cs: "Relaxační prostor před saunou s dřevěným lehátkem a sprchou",
      en: "Relaxation area by the sauna with a wooden lounger and shower",
      de: "Ruhebereich vor der Sauna mit Holzliege und Dusche",
    },
  },
  {
    id: "sauna-interier",
    label: { cs: "sauna", en: "sauna", de: "Sauna" },
    alt: {
      cs: "Interiér dřevěné sauny s lavicemi",
      en: "Interior of the wooden sauna with benches",
      de: "Innenraum der Holzsauna mit Bänken",
    },
  },
  {
    id: "sauna-interier-2",
    label: { cs: "sauna: pohled dovnitř", en: "sauna interior", de: "Sauna von innen" },
    alt: {
      cs: "Pohled do sauny ze dveří, lavice a topidlo",
      en: "View into the sauna from the doorway, benches and heater",
      de: "Blick in die Sauna von der Tür aus, Bänke und Ofen",
    },
  },
  {
    id: "herna-poker",
    label: { cs: "herna: poker stůl", en: "game room: poker table", de: "Spielzimmer: Pokertisch" },
    alt: {
      cs: "Herní místnost s kulatým pokerovým stolem a židlemi",
      en: "Game room with a round poker table and chairs",
      de: "Spielzimmer mit rundem Pokertisch und Stühlen",
    },
  },
  {
    id: "herna-spolecenska",
    label: { cs: "herna: společenská místnost", en: "game room lounge", de: "Spielzimmer Lounge" },
    alt: {
      cs: "Společenská herna s gaučem a terčem na šipky",
      en: "Lounge game room with a sofa and dartboard",
      de: "Lounge-Spielzimmer mit Sofa und Dartscheibe",
    },
  },
  {
    id: "exterier-drevo",
    label: { cs: "dvůr a dřevo", en: "yard and firewood", de: "Hof und Brennholz" },
    alt: {
      cs: "Venkovní schodiště u domu a naskládané dřevo",
      en: "Outdoor stairs by the house and stacked firewood",
      de: "Außentreppe am Haus und gestapeltes Brennholz",
    },
  },
  {
    id: "podkrovi-hraci-koutek",
    label: { cs: "podkroví: dětský koutek", en: "attic: kids corner", de: "Dachgeschoss: Kinderecke" },
    alt: {
      cs: "Podkrovní pokoj s postelí a dětským stolkem",
      en: "Attic room with a bed and a kids table",
      de: "Dachgeschosszimmer mit Bett und Kindertisch",
    },
  },
  {
    id: "podkrovi-dve-luzka",
    label: { cs: "podkroví: dvě lůžka", en: "attic: two beds", de: "Dachgeschoss: zwei Betten" },
    alt: {
      cs: "Podkrovní ložnice s dvěma postelemi a střešním oknem",
      en: "Attic bedroom with two beds and a skylight",
      de: "Dachgeschoss-Schlafzimmer mit zwei Betten und Dachfenster",
    },
  },
  {
    id: "chodba-patro",
    label: { cs: "chodba", en: "hallway", de: "Flur" },
    alt: {
      cs: "Světlá chodba v patře s knihovnou a dřevěným sloupem",
      en: "Bright upstairs hallway with a bookshelf and wooden post",
      de: "Heller Flur im Obergeschoss mit Bücherregal und Holzstütze",
    },
  },
];

export function getPhoto(id: string, locale: Locale): PhotoItem {
  const found = RAW_PHOTOS.find((p) => p.id === id) ?? RAW_PHOTOS[0];
  const file = `/foto/${found.id}.jpg`;
  const { width, height } = imageSize(file);
  return {
    id: found.id,
    src: withBase(file),
    alt: found.alt[locale],
    caption: found.label[locale],
    width,
    height,
  };
}

export function getAllPhotos(locale: Locale): PhotoItem[] {
  return RAW_PHOTOS.map((p) => {
    const file = `/foto/${p.id}.jpg`;
    const { width, height } = imageSize(file);
    return {
      id: p.id,
      src: withBase(file),
      alt: p.alt[locale],
      caption: p.label[locale],
      width,
      height,
    };
  });
}

/** Fotky dřív v sekci Dům — v galerii je ukazujeme jako první. */
const GALLERY_PRIORITY_IDS = [
  "loznice-1",
  "koupelna-sprcha",
  "kuchyne",
  "sauna-interier",
  "herna-ping-pong",
] as const;

export function getGalleryImages(locale: Locale): PhotoItem[] {
  const all = getAllPhotos(locale);
  const priority = new Set<string>(GALLERY_PRIORITY_IDS);
  const first = GALLERY_PRIORITY_IDS.map((id) => all.find((photo) => photo.id === id)).filter(
    (photo): photo is PhotoItem => Boolean(photo),
  );
  const rest = all.filter((photo) => !priority.has(photo.id));
  return [...first, ...rest];
}

/** Kategorie fotek pro karty v sekci Dům (Prohlédnout fotky). */
export const HOUSE_PHOTO_CATEGORIES = [
  {
    coverId: "loznice-1",
    match: (id: string) =>
      id.startsWith("loznice") || id.startsWith("koupelna") || id.startsWith("podkrovi"),
  },
  {
    coverId: "kuchyne",
    match: (id: string) =>
      id.startsWith("kuchyne") || id.startsWith("obyvaci") || id.startsWith("jidelna"),
  },
  {
    coverId: "sauna-interier",
    match: (id: string) => id.startsWith("sauna") || id.startsWith("herna"),
  },
  {
    coverId: "exterier-dum",
    match: (id: string) =>
      id.startsWith("exterier") || id.startsWith("dron") || id === "holub-v-okne",
  },
] as const;

export function getHouseCategoryPhotos(locale: Locale, categoryIndex: number): PhotoItem[] {
  const category = HOUSE_PHOTO_CATEGORIES[categoryIndex];
  if (!category) return [];
  return getAllPhotos(locale).filter((photo) => category.match(photo.id));
}

/**
 * Jediná cesta k fotce v úvodu. Rozměr je v lib/image-sizes.ts.
 * Snímek z dronu je asi 1000 px — soubor nezvětšovat.
 */
export const HERO_IMAGE_PATH = "/foto/dron-dum-hero.jpg";

const HERO_IMAGE_ALT: L = {
  cs: "Letecký pohled na dům Ubytování u Holoubka v Pasohlávkách, v pozadí vesnice",
  en: "Aerial view of the Ubytování u Holoubka house in Pasohlávky, with the village behind",
  de: "Luftaufnahme des Hauses Ubytování u Holoubka in Pasohlávky, im Hintergrund das Dorf",
};

export function getHeroImage(locale: Locale) {
  const { width, height } = imageSize(HERO_IMAGE_PATH);
  return {
    src: withBase(HERO_IMAGE_PATH),
    alt: HERO_IMAGE_ALT[locale],
    width,
    height,
  };
}

export const PROCESS_STEPS: Array<{ title: L; text: L }> = [
  {
    title: {
      cs: "Termín a cena",
      en: "Dates and price",
      de: "Termin und Preis",
    },
    text: {
      cs: "V Previu uvidíte volné termíny a cenu za celý dům.",
      en: "In Previo you see available dates and the price for the whole house.",
      de: "In Previo sehen Sie freie Termine und den Preis für das ganze Haus.",
    },
  },
  {
    title: {
      cs: "Potvrzení",
      en: "Confirmation",
      de: "Bestätigung",
    },
    text: {
      cs: "Po rezervaci přijde e-mail s potvrzením a informacemi k příjezdu.",
      en: "After booking you get an email with confirmation and arrival details.",
      de: "Nach der Buchung kommt eine E-Mail mit Bestätigung und Anreiseinfos.",
    },
  },
  {
    title: {
      cs: "Příjezd",
      en: "Arrival",
      de: "Anreise",
    },
    text: {
      cs: "Check-in od 15:00 (většinou dle domluvy).",
      en: "Check-in from 15:00 (usually by arrangement).",
      de: "Check-in ab 15:00 (meist nach Absprache).",
    },
  },
  {
    title: {
      cs: "Odjezd",
      en: "Departure",
      de: "Abreise",
    },
    text: {
      cs: "Check-out do 10:00 (většinou dle domluvy).",
      en: "Check-out by 10:00 (usually by arrangement).",
      de: "Check-out bis 10:00 (meist nach Absprache).",
    },
  },
];

export const CONDITIONS_ROWS: Array<{ label: L; value: L; todo?: string }> = [
  {
    label: { cs: "Minimální pobyt", en: "Minimum stay", de: "Mindestaufenthalt" },
    value: {
      cs: "2 dny",
      en: "2 days",
      de: "2 Tage",
    },
  },
  {
    label: { cs: "Check-in", en: "Check-in", de: "Check-in" },
    value: {
      cs: "od 15:00 (většinou dle domluvy)",
      en: "from 15:00 (usually by arrangement)",
      de: "ab 15:00 (meist nach Absprache)",
    },
  },
  {
    label: { cs: "Check-out", en: "Check-out", de: "Check-out" },
    value: {
      cs: "do 10:00 (většinou dle domluvy)",
      en: "by 10:00 (usually by arrangement)",
      de: "bis 10:00 (meist nach Absprache)",
    },
  },
  {
    label: { cs: "Domácí mazlíčci", en: "Pets", de: "Haustiere" },
    value: {
      cs: "povoleni, poplatek možný",
      en: "allowed, fee may apply",
      de: "erlaubt, Gebühr möglich",
    },
  },
  {
    label: { cs: "Kouření", en: "Smoking", de: "Rauchen" },
    value: { cs: "nekuřácký dům", en: "non-smoking house", de: "Nichtraucherhaus" },
  },
  {
    label: { cs: "Kauce", en: "Damage deposit", de: "Kaution" },
    value: {
      cs: "5 000 Kč převodem (7 dní před příjezdem, vrácení do 7 dní)",
      en: "CZK 5,000 by transfer (7 days before arrival, refund within 7 days)",
      de: "5.000 Kč per Überweisung (7 Tage vor Anreise, Rückerstattung binnen 7 Tagen)",
    },
  },
  {
    label: { cs: "Platba", en: "Payment", de: "Zahlung" },
    value: {
      cs: "převodem na fakturu",
      en: "by bank transfer against an invoice",
      de: "per Überweisung auf Rechnung",
    },
  },
  {
    label: { cs: "Noční klid", en: "Quiet hours", de: "Nachtruhe" },
    value: {
      cs: "22:00-07:00",
      en: "22:00-07:00",
      de: "22:00-07:00",
    },
  },
];

export const GUEST_REVIEWS: Array<{ text: L; name: L; date: string }> = [
  {
    text: {
      cs: "Prakticky vymyšlené pokoje, skvělé ubytování v soukromí.",
      en: "Practically designed rooms, great private accommodation.",
      de: "Praktisch eingerichtete Zimmer, tolle Unterkunft in Privatsphäre.",
    },
    name: { cs: "Host", en: "Guest", de: "Gast" },
    date: "",
  },
  {
    text: {
      cs: "Ubytování skvělé, čisté, dobře vybavené, v domě možnost si zahrát ping pong nebo šipky, co ocení nejen děti. Je zde možno uschovat i kola. V blízkosti obchod i restaurace.",
      en: "Great, clean and well-equipped stay, with table tennis and darts that kids and adults enjoy. Bicycle storage available. Shop and restaurant nearby.",
      de: "Tolle, saubere und gut ausgestattete Unterkunft mit Tischtennis und Dart. Fahrradraum vorhanden. Geschäft und Restaurant in der Nähe.",
    },
    name: { cs: "Jiří", en: "Jiří", de: "Jiří" },
    date: "",
  },
  {
    text: {
      cs: "Ubytování u Holoubka je nádherné. Skvěle vybavená kuchyň. Vše čisté, voňavé. Děti byly nadšené ze šipek a stolního tenisu. K dispozici je i úschovna kol. Určitě se budeme rádi vracet.",
      en: "U Holoubka is wonderful. Excellent kitchen. Everything clean and fresh. The children loved the darts and table tennis. Bicycle storage too. We will gladly return.",
      de: "U Holoubka ist wunderbar. Sehr gut ausgestattete Küche. Alles sauber und frisch. Die Kinder waren begeistert von Dart und Tischtennis. Auch Fahrradraum. Wir kommen gerne wieder.",
    },
    name: { cs: "Hana", en: "Hana", de: "Hana" },
    date: "",
  },
];

/** Orientační dojezdy z Pasohlávky 70. */
export const SURROUNDINGS: Array<{ name: L; text: L; distance: L; todoDistance?: boolean }> = [
  {
    name: { cs: "Novomlýnské nádrže", en: "Nové Mlýny reservoirs", de: "Stauseen Nové Mlýny" },
    text: {
      cs: "Asi 500 m. Koupání, plachtění, windsurfing, stezky pěšky i na kole.",
      en: "About 500 m. Swimming, sailing, windsurfing, walking and cycling paths.",
      de: "Etwa 500 m. Baden, Segeln, Windsurfen, Fuß- und Radwege.",
    },
    distance: { cs: "500 m", en: "500 m", de: "500 m" },
  },
  {
    name: { cs: "Aqualand Moravia", en: "Aqualand Moravia", de: "Aqualand Moravia" },
    text: {
      cs: "Aquapark otevřený celý rok.",
      en: "Year-round aquapark.",
      de: "Ganzjährig geöffneter Aquapark.",
    },
    distance: { cs: "3 min autem", en: "3 min by car", de: "3 Min. mit dem Auto" },
  },
  {
    name: { cs: "Hotel Termal Mušov", en: "Hotel Termal Mušov", de: "Hotel Termal Mušov" },
    text: {
      cs: "Venkovní bazény u nádrží.",
      en: "Outdoor pools by the reservoirs.",
      de: "Außenpools an den Stauseen.",
    },
    distance: { cs: "3 min autem", en: "3 min by car", de: "3 Min. mit dem Auto" },
  },
  {
    name: { cs: "Pálava", en: "Pálava", de: "Pálava" },
    text: {
      cs: "Kopce na výšlap a výhledy.",
      en: "Hills for walks and views.",
      de: "Hügel zum Wandern und für Aussicht.",
    },
    distance: { cs: "15 min autem", en: "15 min by car", de: "15 Min. mit dem Auto" },
  },
  {
    name: { cs: "Mikulov", en: "Mikulov", de: "Mikulov" },
    text: {
      cs: "Zámek a historické centrum.",
      en: "Chateau and historic centre.",
      de: "Schloss und historisches Zentrum.",
    },
    distance: { cs: "15 min autem", en: "15 min by car", de: "15 Min. mit dem Auto" },
  },
  {
    name: { cs: "Lednicko-valtický areál", en: "Lednice-Valtice Area", de: "Kulturlandschaft Lednice-Valtice" },
    text: {
      cs: "Zámky, parky, cyklostezky.",
      en: "Chateaux, parks, cycle paths.",
      de: "Schlösser, Parks, Radwege.",
    },
    distance: { cs: "35 min autem", en: "35 min by car", de: "35 Min. mit dem Auto" },
  },
];

export const FAQ_ITEMS: Array<{ q: L; a: L; todo?: string }> = [
  {
    q: { cs: "Jak je řešené parkování?", en: "How does parking work?", de: "Wie ist das Parken geregelt?" },
    a: {
      cs: "Na pozemku za branou je místo až pro 4 auta. Kola dáte do úschovny.",
      en: "Parking on the property behind the gate for up to 4 cars. Bikes go in the storage room.",
      de: "Parkplätze auf dem Grundstück hinter dem Tor für bis zu 4 Autos. Fahrräder in den Abstellraum.",
    },
  },
  {
    q: { cs: "Kolik lidí smí v domě spát?", en: "How many people can stay?", de: "Wie viele Personen können übernachten?" },
    a: {
      cs: "4 ložnice, celkem 15 lůžek a 3 koupelny. Jsou tu dvě herny. Dům máte jen pro sebe, nesdílíte ho s dalšími hosty.",
      en: "4 bedrooms, 15 beds in total and 3 bathrooms. There are two game rooms. You have the house to yourselves, no other guests.",
      de: "4 Schlafzimmer, insgesamt 15 Betten und 3 Bäder. Es gibt zwei Spielzimmer. Das Haus haben nur Sie, keine weiteren Gäste.",
    },
  },
  {
    q: { cs: "Je v domě sauna?", en: "Is there a sauna?", de: "Gibt es eine Sauna?" },
    a: {
      cs: "Ano, sauna je součástí domu.",
      en: "Yes, the sauna is part of the house.",
      de: "Ja, die Sauna gehört zum Haus.",
    },
  },
  {
    q: {
      cs: "Jaký je minimální pobyt?",
      en: "What is the minimum stay?",
      de: "Wie lang ist der Mindestaufenthalt?",
    },
    a: {
      cs: "Minimální pobyt jsou 2 dny.",
      en: "The minimum stay is 2 days.",
      de: "Der Mindestaufenthalt beträgt 2 Tage.",
    },
  },
  {
    q: { cs: "Jak se platí?", en: "How do you pay?", de: "Wie wird bezahlt?" },
    a: {
      cs: "Platba převodem na fakturu.",
      en: "Payment by bank transfer against an invoice.",
      de: "Zahlung per Überweisung auf Rechnung.",
    },
  },
  {
    q: {
      cs: "Kdy je check-in a check-out?",
      en: "When is check-in and check-out?",
      de: "Wann ist Check-in und Check-out?",
    },
    a: {
      cs: "Check-in od 15:00, check-out do 10:00 (většinou dle domluvy).",
      en: "Check-in from 15:00, check-out by 10:00 (usually by arrangement).",
      de: "Check-in ab 15:00, Check-out bis 10:00 (meist nach Absprache).",
    },
  },
  {
    q: { cs: "Je dům nekuřácký?", en: "Is the house non-smoking?", de: "Ist das Haus Nichtraucher?" },
    a: {
      cs: "Ano. Topení je elektrickými radiátory a kamny na dřevo.",
      en: "Yes. Heating is by electric radiators and a wood stove.",
      de: "Ja. Heizung über Elektroheizkörper und Holzofen.",
    },
  },
  {
    q: { cs: "Můžeme přijet se psem?", en: "Can we bring a dog?", de: "Dürfen wir einen Hund mitbringen?" },
    a: {
      cs: "Ano, psi jsou povoleni. Poplatek může být, domluvte se před rezervací.",
      en: "Yes, pets are allowed. A fee may apply; arrange before booking.",
      de: "Ja, Haustiere sind erlaubt. Gebühr möglich; vor der Buchung absprechen.",
    },
  },
  {
    q: { cs: "Jak daleko je voda?", en: "How far is the water?", de: "Wie weit ist das Wasser?" },
    a: {
      cs: "K Novomlýnským nádržím asi 500 m.",
      en: "About 500 m to the Nové Mlýny reservoirs.",
      de: "Etwa 500 m zu den Stauseen Nové Mlýny.",
    },
  },
  {
    q: {
      cs: "Jak si zarezervuji termín?",
      en: "How do I book dates?",
      de: "Wie buche ich einen Termin?",
    },
    a: {
      cs: "Nejjednodušší je zkontrolovat termín a cenu v Previu. Nebo zavolejte, napište WhatsApp, nebo pošlete poptávku ve formuláři níže.",
      en: "Easiest is to check dates and price in Previo. Or call, WhatsApp, or send the enquiry form below.",
      de: "Am einfachsten prüfen Sie Termin und Preis in Previo. Oder anrufen, WhatsApp schreiben oder das Formular unten senden.",
    },
  },
  {
    q: { cs: "Jaká je kauce?", en: "What is the damage deposit?", de: "Wie hoch ist die Kaution?" },
    a: {
      cs: "Kauce je 5 000 Kč převodem (7 dní před příjezdem, vrácení do 7 dní).",
      en: "The damage deposit is CZK 5,000 by transfer (7 days before arrival, refund within 7 days).",
      de: "Die Kaution beträgt 5.000 Kč per Überweisung (7 Tage vor Anreise, Rückerstattung binnen 7 Tagen).",
    },
  },
];

const cs = {
  nav: {
    house: "Dům",
    gallery: "Fotky",
    booking: "Rezervace",
    reviews: "Recenze",
    faq: "FAQ",
    location: "Lokalita",
    contact: "Kontakt",
    call: "Zavolat",
    openMenu: "Otevřít menu",
    closeMenu: "Zavřít menu",
    ariaNav: "Hlavní navigace",
    ariaLang: "Výběr jazyka",
  },
  hero: {
    eyebrow: "Pasohlávky 70",
    title: "Celý dům u Nových\nMlýnů, 15 lůžek",
    sentence: "Máte dům jen pro sebe. K jezeru dojdete pěšky za pár minut.",
    ctaPrevio: "Zkontrolovat termín",
    ctaCall: "Zavolat",
    ctaEnquire: "Nebo napište poptávku",
    facts: ["15 lůžek, 4 ložnice, 3 koupelny", "Sauna a dvě herny", "9,0 na Booking.com"],
  },
  house: {
    title: "Co v domě je",
    lead: "Pohodlí a prostor pro až 15 hostů",
    intro:
      "Dům nabízí velkorysé zázemí pro rodinnou dovolenou, setkání s přáteli i firemní akce. Každý si zde najde své soukromí i místo pro společnou zábavu a odpočinek.",
    points: [
      {
        label: "Ubytování",
        text: "4 ložnice (celkem 15 lůžek) a 3 koupelny pro maximální komfort bez ranních front.",
      },
      {
        label: "Společné prostory",
        text: "Plně vybavená kuchyně a prostorný obývací pokoj.",
      },
      {
        label: "Zábava a relax",
        text: "Soukromá sauna pro dokonalý odpočinek a dvě samostatné herny pro děti i dospělé.",
      },
      {
        label: "Exteriér",
        text: "Bezpečná, plně oplocená zahrada ideální pro děti i domácí mazlíčky.",
      },
    ],
    note: "Nekuřácký dům. Topení elektrickými radiátory a kamny na dřevo.",
    cardCta: "Prohlédnout fotky",
    prev: "Předchozí",
    next: "Další",
  },
  gallery: {
    title: "Fotografie",
    subtitle: "Kliknutím otevřete všechny snímky.",
    showAll: "Všechny fotky",
    openLabel: "Zvětšit fotku",
    close: "Zavřít",
    prev: "Předchozí",
    next: "Další",
  },
  process: {
    title: "Jak probíhá rezervace",
    subtitle:
      "Ceny jsou v Previu. Na webu je nemáme. Minimální pobyt jsou 2 dny, platba převodem na fakturu.",
    cta: "Zkontrolovat termín a cenu",
    ctaCall: "Zavolat",
    ctaEnquire: "Poslat poptávku",
  },
  conditions: {
    title: "Podmínky pobytu",
    subtitle: "Základní pravidla. Detaily uvidíte i při rezervaci.",
  },
  direct: {
    title: "Rezervace napřímo",
    intro: "Termín a cenu uvidíte v Previu. Nebo zavolejte a domluvíte se rovnou s námi.",
    points: [
      {
        lead: "Bez zprostředkovatele",
        text: "Rezervujete u nás, ne přes Booking.",
      },
      {
        lead: "Domluva s majiteli",
        text: "Příjezd, počet lidí i detaily vyřešíte telefonicky.",
      },
      {
        lead: "Rychlá odpověď",
        text: "Na zprávy odpovídáme obvykle během dne.",
      },
    ],
    cta: "Zkontrolovat termín a cenu",
  },
  reviews: {
    title: "Co píšou hosté",
    scoreCaption: "Booking.com",
    reviewCountLabel: "6 hodnocení",
    ctaPrevio: "Zkontrolovat termín a cenu",
    ctaBooking: "Ověřit hodnocení na Booking.com",
  },
  faq: {
    title: "Časté otázky",
    subtitle: "Rezervace, parkování, lůžka, sauna, kauce, platba, psi a vzdálenost k vodě.",
  },
  location: {
    title: "Lokalita",
    intro: "Pasohlávky 70. Dům stojí u Novomlýnských nádrží, pod Pálavou.",
    distancesTitle: "Vzdálenosti",
    mapTitle: "Mapa Pasohlávky 70",
    mapOpen: "Otevřít v Mapách",
  },
  contact: {
    title: "Kontakt",
    intro: "Zavolejte, napište e-mail, nebo pošlete krátkou poptávku níže.",
    phoneLabel: "Telefon",
    emailLabel: "E-mail",
    whatsappLabel: "WhatsApp",
    addressLabel: "Adresa",
    formTitle: "Poptávka termínu",
    formLead: "Nevíte přesný termín? Pošlete poptávku a ozveme se. Cenu uvidíte i hned v Previu.",
    form: {
      name: "Jméno",
      email: "E-mail",
      phone: "Telefon",
      arrival: "Příjezd",
      departure: "Odjezd",
      guests: "Počet osob (max. 15)",
      message: "Poznámka",
      gdpr: "Souhlasím se zpracováním osobních údajů kvůli vyřízení poptávky.",
      gdprLink: "Zásady ochrany osobních údajů",
      submit: "Odeslat poptávku",
      sending: "Odesílám...",
      success: "Děkujeme, poptávka byla odeslána. Ozveme se co nejdřív.",
      successWhatsapp:
        "Otevřel se WhatsApp s vyplněnou poptávkou. Stačí ji odeslat a ozveme se co nejdřív.",
      errorValidation: "Doplňte jméno, e-mail, telefon, termín, počet osob a souhlas.",
      errorDate: "Odjezd musí být po příjezdu.",
      errorSend: "Poptávku se nepodařilo odeslat. Zavolejte na",
      altPrevio: "Zkontrolovat termín v Previu",
      altCall: "Zavolat",
    },
  },
  sticky: {
    call: "Zavolat",
    book: "Zkontrolovat termín",
    ariaLabel: "Rychlé akce: zavolat nebo zkontrolovat termín",
  },
  footer: {
    description:
      "Celý dům v Pasohlávkách u Nových Mlýnů. 4 ložnice, 15 lůžek, 3 koupelny, sauna, dvě herny, oplocená zahrada.",
    rights: "© 2026 Ubytování u Holoubka",
    madeBy: "Web vytvořil Simon Vilášek",
    madeByUrl: "https://simivilasek.cz",
    privacy: "Ochrana osobních údajů",
    operator: "Provozovatel",
  },
  privacy: {
    title: "Ochrana osobních údajů",
    updated: "Aktualizováno 7. 12. 2026",
    intro:
      "Tyto zásady popisují, jak Penzion Pasohlávky s.r.o. zpracovává osobní údaje při poptávce termínu a komunikaci s hosty ubytování U Holoubka.",
    controllerTitle: "Správce údajů",
    purposeTitle: "Účel zpracování",
    purposeBody:
      "Údaje z poptávkového formuláře (jméno, kontakt, termín, počet osob, poznámka) používáme jen k odpovědi na poptávku a případné přípravě rezervace.",
    legalTitle: "Právní základ",
    legalBody:
      "Zpracování stojí na vašem souhlasu (zaškrtnutí ve formuláři) a na oprávněném zájmu vyřídit poptávku.",
    retentionTitle: "Doba uchování",
    retentionBody:
      "Údaje z nevyřízené poptávky mažeme nejpozději do 12 měsíců od poslední komunikace, pokud nevznikne smlouva o ubytování. U rezervace uchováváme údaje po dobu vyžadovanou účetními a daňovými předpisy.",
    rightsTitle: "Vaše práva",
    rightsBody:
      "Máte právo na přístup, opravu, výmaz, omezení zpracování a odvolání souhlasu. Napište na e-mail níže. Stížnost můžete podat u Úřadu pro ochranu osobních údajů.",
    contactTitle: "Kontakt",
    back: "Zpět na úvod",
  },
};

export type Dictionary = typeof cs;

const en: Dictionary = {
  nav: {
    house: "House",
    gallery: "Photos",
    booking: "Booking",
    reviews: "Reviews",
    faq: "FAQ",
    location: "Location",
    contact: "Contact",
    call: "Call",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    ariaNav: "Main navigation",
    ariaLang: "Language",
  },
  hero: {
    eyebrow: "Pasohlávky 70",
    title: "Whole house by Nové\nMlýny, 15 beds",
    sentence: "The house is yours alone. A short walk to the lake.",
    ctaPrevio: "Check availability",
    ctaCall: "Call",
    ctaEnquire: "Or send an enquiry",
    facts: ["15 beds, 4 bedrooms, 3 bathrooms", "Sauna and two game rooms", "9.0 on Booking.com"],
  },
  house: {
    title: "Inside the house",
    lead: "Comfort and space for up to 15 guests",
    intro:
      "The house offers generous space for a family holiday, time with friends or a company gathering. Everyone finds privacy here, and a place to be together and rest.",
    points: [
      {
        label: "Accommodation",
        text: "4 bedrooms (15 beds in total) and 3 bathrooms, so mornings stay comfortable.",
      },
      {
        label: "Shared rooms",
        text: "A fully equipped kitchen and a spacious living room.",
      },
      {
        label: "Play and rest",
        text: "A private sauna and two separate game rooms for children and adults.",
      },
      {
        label: "Outside",
        text: "A safe, fully fenced garden for children and pets.",
      },
    ],
    note: "Non-smoking. Heating by electric radiators and a wood stove.",
    cardCta: "Browse photos",
    prev: "Previous",
    next: "Next",
  },
  gallery: {
    title: "Photos",
    subtitle: "Click to open all photos.",
    showAll: "All photos",
    openLabel: "Enlarge photo",
    close: "Close",
    prev: "Previous",
    next: "Next",
  },
  process: {
    title: "How booking works",
    subtitle:
      "Prices are in Previo. We do not list them on this website. Minimum stay is 2 days, payment by bank transfer against an invoice.",
    cta: "Check dates and price",
    ctaCall: "Call",
    ctaEnquire: "Send an enquiry",
  },
  conditions: {
    title: "Stay conditions",
    subtitle: "The basics. We confirm details when you book.",
  },
  direct: {
    title: "Book directly",
    intro: "See dates and price in Previo. Or call and deal with us directly.",
    points: [
      {
        lead: "No middleman",
        text: "You book with us, not through Booking.",
      },
      {
        lead: "Talk to the owners",
        text: "Arrival, guest count and details by phone.",
      },
      {
        lead: "We reply quickly",
        text: "We usually answer the same day.",
      },
    ],
    cta: "Check dates and price",
  },
  reviews: {
    title: "What guests say",
    scoreCaption: "on Booking.com",
    reviewCountLabel: "6 reviews",
    ctaPrevio: "Check dates and price",
    ctaBooking: "Verify reviews on Booking.com",
  },
  faq: {
    title: "FAQ",
    subtitle: "Booking, parking, beds, sauna, deposit, payment, pets and distance to the water.",
  },
  location: {
    title: "Location",
    intro: "Pasohlávky 70, South Moravia. The house sits by the Nové Mlýny reservoirs under Pálava.",
    distancesTitle: "Distances",
    mapTitle: "Map of Pasohlávky 70",
    mapOpen: "Open in Maps",
  },
  contact: {
    title: "Contact",
    intro: "Easiest is to call. Or email / send a short enquiry below.",
    phoneLabel: "Phone",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    addressLabel: "Address",
    formTitle: "Ask about dates",
    formLead: "Not sure about dates yet? Send an enquiry and we will reply. You can also check price in Previo.",
    form: {
      name: "Name",
      email: "Email",
      phone: "Phone",
      arrival: "Arrival",
      departure: "Departure",
      guests: "Guests (max. 15)",
      message: "Note",
      gdpr: "I agree to personal data being processed to handle this enquiry.",
      gdprLink: "Privacy policy",
      submit: "Send enquiry",
      sending: "Sending...",
      success: "Thank you, your enquiry was sent. We will get back to you soon.",
      successWhatsapp:
        "WhatsApp opened with your enquiry filled in. Send it and we will get back to you soon.",
      errorValidation: "Add name, email, phone, dates, guests and consent.",
      errorDate: "Departure must be after arrival.",
      errorSend: "Could not send the enquiry. Please call",
      altPrevio: "Check dates in Previo",
      altCall: "Call",
    },
  },
  sticky: {
    call: "Call",
    book: "Check dates",
    ariaLabel: "Quick actions: call or check dates",
  },
  footer: {
    description:
      "Whole house in Pasohlávky by Nové Mlýny. 4 bedrooms, 15 beds, 3 bathrooms, sauna, two game rooms, fenced garden.",
    rights: "© 2026 Ubytování u Holoubka",
    madeBy: "Website by Simon Vilášek",
    madeByUrl: "https://simivilasek.cz",
    privacy: "Privacy policy",
    operator: "Operator",
  },
  privacy: cs.privacy,
};

const de: Dictionary = {
  nav: {
    house: "Haus",
    gallery: "Fotos",
    booking: "Buchung",
    reviews: "Bewertungen",
    faq: "FAQ",
    location: "Lage",
    contact: "Kontakt",
    call: "Anrufen",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    ariaNav: "Hauptnavigation",
    ariaLang: "Sprache",
  },
  hero: {
    eyebrow: "Pasohlávky 70",
    title: "Ganzes Haus an den Nové\nMlýny, 15 Betten",
    sentence: "Das Haus gehört nur Ihnen. Zum See sind es ein paar Minuten zu Fuß.",
    ctaPrevio: "Freie Termine und Preis anzeigen",
    ctaCall: "Anrufen",
    ctaEnquire: "Oder Anfrage senden",
    facts: ["15 Betten, 4 Schlafzimmer, 3 Bäder", "Sauna und zwei Spielzimmer", "9,0 auf Booking.com"],
  },
  house: {
    title: "Was Sie im Haus finden",
    lead: "Komfort und Platz für bis zu 15 Gäste",
    intro:
      "Das Haus bietet großzügigen Raum für Familienurlaub, Treffen mit Freunden und Firmentermine. Jeder findet hier Privatsphäre und einen Platz zum Zusammensein und Ausruhen.",
    points: [
      {
        label: "Unterkunft",
        text: "4 Schlafzimmer (insgesamt 15 Betten) und 3 Bäder, damit der Morgen ohne Warteschlange bleibt.",
      },
      {
        label: "Gemeinsame Räume",
        text: "Voll ausgestattete Küche und ein geräumiges Wohnzimmer.",
      },
      {
        label: "Spiel und Ruhe",
        text: "Private Sauna und zwei separate Spielzimmer für Kinder und Erwachsene.",
      },
      {
        label: "Draußen",
        text: "Sicherer, vollständig eingezäunter Garten für Kinder und Haustiere.",
      },
    ],
    note: "Nichtraucherhaus. Heizung über Elektroheizkörper und Holzofen.",
    cardCta: "Fotos ansehen",
    prev: "Zurück",
    next: "Weiter",
  },
  gallery: {
    title: "Fotos",
    subtitle: "Klicken Sie auf ein Foto, um alle Bilder zu öffnen.",
    showAll: "Alle Fotos anzeigen",
    openLabel: "Foto vergrößern",
    close: "Schließen",
    prev: "Zurück",
    next: "Weiter",
  },
  process: {
    title: "So funktioniert die Buchung",
    subtitle:
      "Termine und Preis prüfen Sie in Previo. Auf dieser Website gibt es keine Preistabelle. Mindestaufenthalt 2 Tage, Zahlung per Überweisung auf Rechnung.",
    cta: "Freie Termine und Preis anzeigen",
    ctaCall: "Anrufen",
    ctaEnquire: "Anfrage senden",
  },
  conditions: {
    title: "Aufenthaltsbedingungen",
    subtitle: "Grundregeln. Fehlende Angaben ergänzt der Eigentümer.",
  },
  direct: {
    title: "Direkt buchen",
    intro: "Termin und Preis sehen Sie in Previo. Oder rufen Sie an und sprechen direkt mit uns.",
    points: [
      {
        lead: "Ohne Vermittler",
        text: "Sie buchen bei uns, nicht über Booking.",
      },
      {
        lead: "Absprache mit den Eigentümern",
        text: "Anreise, Personenzahl und Details per Telefon.",
      },
      {
        lead: "Schnelle Antwort",
        text: "Wir antworten meist noch am selben Tag.",
      },
    ],
    cta: "Termin und Preis prüfen",
  },
  reviews: {
    title: "Was Gäste schreiben",
    scoreCaption: "auf Booking.com",
    reviewCountLabel: "6 Bewertungen",
    ctaPrevio: "Termin und Preis prüfen",
    ctaBooking: "Bewertungen auf Booking.com prüfen",
  },
  faq: {
    title: "Häufige Fragen",
    subtitle: "Buchung, Parken, Betten, Sauna, Kaution, Zahlung, Haustiere und Entfernung zum Wasser.",
  },
  location: {
    title: "Lage",
    intro: "Pasohlávky 70, Südmähren. Das Haus liegt an den Stauseen Nové Mlýny unterhalb der Pálava.",
    distancesTitle: "Entfernungen",
    mapTitle: "Karte Pasohlávky 70",
    mapOpen: "In Karten öffnen",
  },
  contact: {
    title: "Kontakt",
    intro: "Rufen Sie an, schreiben Sie eine E-Mail oder senden Sie eine kurze Anfrage.",
    phoneLabel: "Telefon",
    emailLabel: "E-Mail",
    whatsappLabel: "WhatsApp",
    addressLabel: "Adresse",
    formTitle: "Terminanfrage",
    formLead: "Termin noch unklar? Senden Sie eine Anfrage. Preis sehen Sie auch sofort in Previo.",
    form: {
      name: "Name",
      email: "E-Mail",
      phone: "Telefon",
      arrival: "Anreise",
      departure: "Abreise",
      guests: "Personen (max. 15)",
      message: "Notiz",
      gdpr: "Ich stimme der Verarbeitung personenbezogener Daten zur Bearbeitung dieser Anfrage zu.",
      gdprLink: "Datenschutzerklärung",
      submit: "Anfrage senden",
      sending: "Wird gesendet...",
      success: "Danke, Ihre Anfrage wurde gesendet. Wir melden uns bald.",
      successWhatsapp:
        "WhatsApp wurde mit Ihrer ausgefüllten Anfrage geöffnet. Senden Sie sie ab, wir melden uns bald.",
      errorValidation: "Bitte Name, E-Mail, Telefon, Termin, Personenzahl und Einwilligung ausfüllen.",
      errorDate: "Das Abreisedatum muss nach dem Anreisedatum liegen.",
      errorSend: "Anfrage konnte nicht gesendet werden. Bitte rufen Sie an unter",
      altPrevio: "Termin in Previo prüfen",
      altCall: "Anrufen",
    },
  },
  sticky: {
    call: "Anrufen",
    book: "Termin prüfen",
    ariaLabel: "Schnellaktionen: anrufen oder Termin prüfen",
  },
  footer: {
    description:
      "Ganzes Haus in Pasohlávky an den Nové Mlýny. 4 Schlafzimmer, 15 Betten, 3 Bäder, Sauna, zwei Spielzimmer, eingezäunter Garten.",
    rights: "© 2026 Ubytování u Holoubka",
    madeBy: "Website von Simon Vilášek",
    madeByUrl: "https://simivilasek.cz",
    privacy: "Datenschutz",
    operator: "Betreiber",
  },
  privacy: cs.privacy,
};

export const dictionaries: Record<Locale, Dictionary> = { cs };

export function getDict(_locale: Locale = "cs"): Dictionary {
  return cs;
}

export function buildLodgingJsonLd(locale: Locale) {
  const t = getDict(locale);
  const pageUrl = `${SITE_URL}${homeRoutes[locale]}`;

  const organization = {
    "@type": "Organization" as const,
    "@id": `${pageUrl}#organization`,
    name: OPERATOR_NAME,
    legalName: OPERATOR_NAME,
    taxID: OPERATOR_ICO,
    url: pageUrl,
    telephone: PHONE_LABEL,
    email: EMAIL,
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS_STREET,
      addressLocality: ADDRESS_CITY,
      postalCode: ADDRESS_POSTAL,
      addressRegion: ADDRESS_REGION.cs,
      addressCountry: "CZ",
    },
  };

  const lodging = {
    "@type": "LodgingBusiness" as const,
    "@id": `${pageUrl}#lodging`,
    name: SITE_NAME,
    description: t.footer.description,
    url: pageUrl,
    telephone: PHONE_LABEL,
    email: EMAIL,
    image: [
      `${SITE_URL}/foto/exterier-dum.jpg`,
      `${SITE_URL}/foto/dron-dum-hero.jpg`,
      `${SITE_URL}/foto/sauna-interier.jpg`,
      `${SITE_URL}/foto/kuchyne.jpg`,
      `${SITE_URL}/foto/herna-ping-pong.jpg`,
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS_STREET,
      addressLocality: ADDRESS_CITY,
      postalCode: ADDRESS_POSTAL,
      addressRegion: ADDRESS_REGION.cs,
      addressCountry: "CZ",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: GEO.lat,
      longitude: GEO.lng,
    },
    hasMap: MAPY_CZ_URL,
    floorSize: {
      "@type": "QuantitativeValue",
      value: AREA_SQM,
      unitCode: "MTK",
    },
    numberOfRooms: BEDROOMS_COUNT,
    numberOfBathroomsTotal: BATHROOMS_COUNT,
    maximumAttendeeCapacity: MAX_GUESTS,
    petsAllowed: true,
    smokingAllowed: false,
    checkinTime: "15:00",
    checkoutTime: "10:00",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: 9.0,
      reviewCount: BOOKING_REVIEW_COUNT,
      bestRating: 10,
      worstRating: 1,
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Parkování", value: true },
      { "@type": "LocationFeatureSpecification", name: "Dvě herny", value: true },
      { "@type": "LocationFeatureSpecification", name: "Sauna", value: true },
      { "@type": "LocationFeatureSpecification", name: "Zahrada", value: true },
      { "@type": "LocationFeatureSpecification", name: "Kuchyň", value: true },
    ],
    availableLanguage: ["cs"],
    sameAs: [BOOKING_URL],
    parentOrganization: { "@id": `${pageUrl}#organization` },
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: PREVIO_URL,
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      result: {
        "@type": "LodgingReservation",
        name: "Rezervace Ubytování u Holoubka",
      },
    },
  };

  const website = {
    "@type": "WebSite" as const,
    "@id": `${pageUrl}#website`,
    name: SITE_NAME,
    url: pageUrl,
    inLanguage: "cs-CZ",
    publisher: { "@id": `${pageUrl}#organization` },
  };

  const faqPage = {
    "@type": "FAQPage" as const,
    "@id": `${pageUrl}#faq`,
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q[locale],
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a[locale],
      },
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [organization, website, lodging, faqPage],
  };
}
