/**
 * BILDEREGISTER — ett sted for alle bilder på nettstedet.
 *
 * Alle bilder er midlertidige plassholdere fra Unsplash (gratis lisens).
 * Bytt til kundens egne bilder slik:
 *   1. Legg filen i /public/bilder/ (f.eks. /public/bilder/stavern-havn.jpg)
 *   2. Endre verdien under til den lokale stien: "/bilder/stavern-havn.jpg"
 *   3. Kjør `npm run blur` for å generere ny blur-placeholder (valgfritt)
 *
 * Nøklene (heroCoast, cabinRed …) brukes i komponentene — de trenger ikke endres.
 */
import blur from "./blur.json";

export const IMAGES = {
  // — Kyst & landskap —
  heroCoast: "photo-1494791368093-85217fbbf8de", // mørk kyst, uvær — forsidehero
  coastRocksDusk: "photo-1475924156734-496f6cac6ec1", // svaberg i skumring
  verdensEnde: "photo-1698946471583-cc6f71fd8d19", // vippefyret på Verdens ende, Tjøme — svaberg
  fyrFaerder: "photo-1728833234969-5d315daf34e8", // Færder fyr på svaberg
  fyrAerial: "photo-1760903140666-ea36cd12d082", // lite fyr i åpent hav, ovenfra
  seaSunset: "photo-1439405326854-014607f694d7", // havet i solnedgang
  seaSurface: "photo-1518837695005-2083093ee35b", // havoverflate
  waveClose: "photo-1500375592092-40eb2168fd21", // bølge nært
  stavernBoat: "photo-1569841194745-1a51d7a9b05c", // robåt i havna, Stavern
  flagSunset: "photo-1520769669658-f07657f5a307", // norsk flagg, kveldssol
  nightSea: "photo-1534447677768-be436bb09401", // stille hav i dis (404)
  islandSunset: "photo-1586348943529-beaae6c28db9", // holme i solnedgang
  waveDark: "photo-1559827260-dc66d52bef19", // bølge i kveldslys
  fogForest: "photo-1418065460487-3e41a6c84dc5", // skog i tåke

  // — Hytter —
  cabinDusk: "photo-1542718610-a1d656d1884c",
  cabinRed: "photo-1518780664697-55e3ad937233",
  cabinLog: "photo-1449158743715-0a90ebb6d2d8",
  cabinAFrame: "photo-1601918774946-25832a4be0d6",
  pebbleCoast: "photo-1647550244131-76511ad3fd4a", // rullesteinskyst med fyr (Mølen-stemning)
  cabinForest: "photo-1595521624992-48a59aef95e3",

  // — Boliger —
  houseWhiteWood: "photo-1576941089067-2de3c901e126",
  houseWoodModern: "photo-1600573472592-401b489a3cdc",
  houseWoodModern2: "photo-1600566753190-17f0baa2a6c3",
  houseDarkModern: "photo-1600585154340-be6161a56a0c",
  houseLit: "photo-1568605114967-8130f3a36994",
  houseWhite: "photo-1572120360610-d971b9d7767c",
  houseWhitePorch: "photo-1570129477492-45c003edd2be",
  houseNew: "photo-1600047509807-ba8f99d2cdde",

  // — Interiør —
  kitchenScandi: "photo-1601628828688-632f38a5a7d0",
  livingWarm: "photo-1600210492486-724fe5c67fb0",
  livingOpen: "photo-1600607687939-ce8a6c25118c",
  chairYellow: "photo-1586023492125-27b2c045efd7",
  livingBright: "photo-1493809842364-78817add7ffb",
  stairsWhite: "photo-1502005229762-cf1b2da7c5d6",
  livingSofa: "photo-1505691938895-1758d7feb511",
  kitchenWhite: "photo-1484154218962-a197022b5858",
  apartmentBright: "photo-1522708323590-d24dbb6b0267",
  roomMinimal: "photo-1513694203232-719a280e022f",
} as const;

export type ImageKey = keyof typeof IMAGES;

/** Full URL for et bilde (Unsplash-id eller lokal sti). */
export function imgSrc(key: ImageKey, width = 2400): string {
  const v: string = IMAGES[key];
  if (v.startsWith("/")) return v;
  return `https://images.unsplash.com/${v}?auto=format&fit=crop&q=80&w=${width}`;
}

const BLUR = blur as Record<string, string>;
const FALLBACK =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCAxIDEnPjxyZWN0IHdpZHRoPScxJyBoZWlnaHQ9JzEnIGZpbGw9JyMxYTI4MzEnLz48L3N2Zz4=";

/** Liten base64-forhåndsvisning for next/image placeholder="blur". */
export function imgBlur(key: ImageKey): string {
  return BLUR[key] ?? FALLBACK;
}
