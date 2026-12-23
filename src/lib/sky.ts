/*
 * The sky maths behind the astrolabe. Everything here is real: the plate is
 * laid out for Durban and the star pointers sit where the stars are.
 *
 * Projection: stereographic, centred on the south celestial pole, because
 * that is the pole you can see from South Africa.
 */

export const DURBAN = { lat: -29.86, lon: 31.02 };

const RAD = Math.PI / 180;

/** Radius of the celestial equator when the plate edge (Tropic of Cancer) is 1. */
export const R_EQUATOR = 1 / Math.tan((90 + 23.44) * 0.5 * RAD);

/** Distance from the centre of the plate for a declination in degrees. */
export const radiusForDec = (dec: number) => R_EQUATOR * Math.tan((90 + dec) * 0.5 * RAD);

export type Star = { name: string; ra: number; dec: number };

export const STARS: Star[] = [
  { name: "Sirius", ra: 101.3, dec: -16.7 },
  { name: "Canopus", ra: 96.0, dec: -52.7 },
  { name: "Rigel", ra: 78.6, dec: -8.2 },
  { name: "Betelgeuse", ra: 88.8, dec: 7.4 },
  { name: "Aldebaran", ra: 69.0, dec: 16.5 },
  { name: "Achernar", ra: 24.4, dec: -57.2 },
  { name: "Fomalhaut", ra: 344.4, dec: -29.6 },
  { name: "Antares", ra: 247.4, dec: -26.4 },
  { name: "Spica", ra: 201.3, dec: -11.2 },
  { name: "Acrux", ra: 186.6, dec: -63.1 },
  { name: "Rigil Kentaurus", ra: 219.9, dec: -60.8 },
  { name: "Regulus", ra: 152.1, dec: 12.0 },
  { name: "Procyon", ra: 114.8, dec: 5.2 },
  { name: "Altair", ra: 297.7, dec: 8.9 },
  { name: "Peacock", ra: 306.4, dec: -56.7 },
  { name: "Alphard", ra: 141.9, dec: -8.7 },
  { name: "Arcturus", ra: 213.9, dec: 19.2 },
  { name: "Suhail", ra: 137.0, dec: -43.4 },
  { name: "Alnair", ra: 332.1, dec: -47.0 },
  { name: "Diphda", ra: 10.9, dec: -18.0 },
  { name: "Rasalhague", ra: 263.7, dec: 12.6 },
];

/** Local sidereal time in degrees. Good to a fraction of a degree. */
export function siderealDegrees(date: Date, lon = DURBAN.lon) {
  const days = date.getTime() / 86400000 + 2440587.5 - 2451545;
  return (((280.46062 + 360.98564737 * days + lon) % 360) + 360) % 360;
}

/** Plate position for a star, before the star map is turned to the time of night. */
export function platePosition(star: Star): [number, number] {
  const a = -star.ra * RAD;
  const r = radiusForDec(star.dec);
  return [-r * Math.sin(a), r * Math.cos(a)];
}
