/**
 * Extended Jyotish Knowledge Base — Nakshatras (Lunar Mansions)
 *
 * Demonstrates large const data arrays as ontology instances (Step 7).
 * 27 nakshatras, each with ruler planet, deity, and symbol.
 */

import type { NakshatraId, GrahaId } from './types'

interface Nakshatra {
  id: NakshatraId
  name: string
  number: number
  ruler: GrahaId
  degreesStart: number
  degreesEnd: number
  deity: string
  symbol: string
}

const NAKSHATRAS: readonly Nakshatra[] = [
  { id: 'ashvini' as NakshatraId, name: 'Ashvini', number: 1, ruler: 'ketu' as GrahaId, degreesStart: 0, degreesEnd: 13.33, deity: 'Ashvini Kumaras', symbol: 'Horse head' },
  { id: 'bharani' as NakshatraId, name: 'Bharani', number: 2, ruler: 'shukra' as GrahaId, degreesStart: 13.33, degreesEnd: 26.67, deity: 'Yama', symbol: 'Yoni' },
  { id: 'krittika' as NakshatraId, name: 'Krittika', number: 3, ruler: 'surya' as GrahaId, degreesStart: 26.67, degreesEnd: 40, deity: 'Agni', symbol: 'Razor/Flame' },
  { id: 'rohini' as NakshatraId, name: 'Rohini', number: 4, ruler: 'chandra' as GrahaId, degreesStart: 40, degreesEnd: 53.33, deity: 'Brahma', symbol: 'Ox cart' },
  { id: 'mrigashira' as NakshatraId, name: 'Mrigashira', number: 5, ruler: 'mangal' as GrahaId, degreesStart: 53.33, degreesEnd: 66.67, deity: 'Soma', symbol: 'Deer head' },
  { id: 'ardra' as NakshatraId, name: 'Ardra', number: 6, ruler: 'rahu' as GrahaId, degreesStart: 66.67, degreesEnd: 80, deity: 'Rudra', symbol: 'Teardrop' },
  { id: 'punarvasu' as NakshatraId, name: 'Punarvasu', number: 7, ruler: 'guru' as GrahaId, degreesStart: 80, degreesEnd: 93.33, deity: 'Aditi', symbol: 'Bow & quiver' },
  { id: 'pushya' as NakshatraId, name: 'Pushya', number: 8, ruler: 'shani' as GrahaId, degreesStart: 93.33, degreesEnd: 106.67, deity: 'Brihaspati', symbol: 'Flower' },
  { id: 'ashlesha' as NakshatraId, name: 'Ashlesha', number: 9, ruler: 'budha' as GrahaId, degreesStart: 106.67, degreesEnd: 120, deity: 'Nagas', symbol: 'Serpent' },
] satisfies readonly Nakshatra[]

export type { Nakshatra }
export { NAKSHATRAS }
