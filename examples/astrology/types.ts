/**
 * Vedic Astrology (Jyotish) — Ontology-Driven Domain Model
 *
 * Demonstrates multi-faceted classification (nature × gender × element),
 * const knowledge base data, and multi-dimensional scoring systems.
 * This is the primary example from the Ontology 101 skill documentation.
 */

// ─── Branded IDs ─────────────────────────────────────────

type GrahaId = string & { __brand: 'GrahaId' }
type RashiId = string & { __brand: 'RashiId' }
type NakshatraId = string & { __brand: 'NakshatraId' }

// ─── Enumerations ────────────────────────────────────────

type Element = 'fire' | 'earth' | 'air' | 'water'
type GrahaNature = 'benefic' | 'malefic' | 'neutral'
type GrahaGender = 'male' | 'female' | 'neutral'
type RashiModality = 'cardinal' | 'fixed' | 'mutable'

// ─── Core Entities ───────────────────────────────────────

/**
 * Graha (Planet) — multi-faceted, NOT hierarchical
 *
 * Nature, gender, and element are independent classification axes.
 * This is a key ontology pattern: when categories are orthogonal,
 * use multi-faceted properties instead of class hierarchy.
 *
 * NOT: BeneficMaleFireGraha extends Graha  (combinatorial explosion!)
 * YES: Graha with nature + gender + element fields
 */
interface Graha {
  id: GrahaId
  name: string
  sanskrit: string
  nature: GrahaNature        // axis 1
  gender: GrahaGender        // axis 2
  element: Element           // axis 3
  exaltationSign: RashiId
  debilitationSign: RashiId
  friendlyPlanets: GrahaId[]
  enemyPlanets: GrahaId[]
}

/** Rashi (Zodiac Sign) */
interface Rashi {
  id: RashiId
  name: string
  sanskrit: string
  number: number             // 1-12
  element: Element
  modality: RashiModality
  ruler: GrahaId             // which planet rules this sign
  degreesStart: number       // 0, 30, 60, ...
  degreesEnd: number
}

/** Nakshatra (Lunar Mansion) */
interface Nakshatra {
  id: NakshatraId
  name: string
  number: number             // 1-27
  ruler: GrahaId
  degreesStart: number
  degreesEnd: number
  deity: string
  symbol: string
}

// ─── Knowledge Base (Step 7: Instances) ──────────────────

const GRAHAS: readonly Graha[] = [
  {
    id: 'surya' as GrahaId,
    name: 'Sun',
    sanskrit: 'Surya',
    nature: 'malefic',
    gender: 'male',
    element: 'fire',
    exaltationSign: 'mesha' as RashiId,
    debilitationSign: 'tula' as RashiId,
    friendlyPlanets: ['chandra' as GrahaId, 'mangal' as GrahaId, 'guru' as GrahaId],
    enemyPlanets: ['shani' as GrahaId, 'shukra' as GrahaId],
  },
  {
    id: 'chandra' as GrahaId,
    name: 'Moon',
    sanskrit: 'Chandra',
    nature: 'benefic',
    gender: 'female',
    element: 'water',
    exaltationSign: 'vrishabha' as RashiId,
    debilitationSign: 'vrishchika' as RashiId,
    friendlyPlanets: ['surya' as GrahaId, 'budha' as GrahaId],
    enemyPlanets: [],
  },
  {
    id: 'mangal' as GrahaId,
    name: 'Mars',
    sanskrit: 'Mangal',
    nature: 'malefic',
    gender: 'male',
    element: 'fire',
    exaltationSign: 'makara' as RashiId,
    debilitationSign: 'karka' as RashiId,
    friendlyPlanets: ['surya' as GrahaId, 'chandra' as GrahaId, 'guru' as GrahaId],
    enemyPlanets: ['budha' as GrahaId],
  },
] satisfies readonly Graha[]

const RASHIS: readonly Rashi[] = [
  { id: 'mesha' as RashiId, name: 'Aries', sanskrit: 'Mesha', number: 1, element: 'fire', modality: 'cardinal', ruler: 'mangal' as GrahaId, degreesStart: 0, degreesEnd: 30 },
  { id: 'vrishabha' as RashiId, name: 'Taurus', sanskrit: 'Vrishabha', number: 2, element: 'earth', modality: 'fixed', ruler: 'shukra' as GrahaId, degreesStart: 30, degreesEnd: 60 },
  { id: 'mithuna' as RashiId, name: 'Gemini', sanskrit: 'Mithuna', number: 3, element: 'air', modality: 'mutable', ruler: 'budha' as GrahaId, degreesStart: 60, degreesEnd: 90 },
] satisfies readonly Rashi[]

// ─── Query Functions (Competency Question Answers) ───────

/** Q: "Which planet rules a given zodiac sign?" */
function getRuler(rashiId: RashiId): Graha | undefined {
  const rashi = RASHIS.find(r => r.id === rashiId)
  if (!rashi) return undefined
  return GRAHAS.find(g => g.id === rashi.ruler)
}

/** Q: "Is Mars friendly to Jupiter?" */
function areFriendly(a: GrahaId, b: GrahaId): boolean {
  const graha = GRAHAS.find(g => g.id === a)
  return graha?.friendlyPlanets.includes(b) ?? false
}

/** Q: "What element is dominant in a chart?" */
function getDominantElement(planetSigns: Map<GrahaId, RashiId>): Element {
  const counts: Record<Element, number> = { fire: 0, earth: 0, air: 0, water: 0 }
  for (const rashiId of planetSigns.values()) {
    const rashi = RASHIS.find(r => r.id === rashiId)
    if (rashi) counts[rashi.element]++
  }
  return (Object.entries(counts) as [Element, number][])
    .sort((a, b) => b[1] - a[1])[0][0]
}

export type { Graha, Rashi, Nakshatra, GrahaId, RashiId, NakshatraId, Element, GrahaNature }
export { GRAHAS, RASHIS, getRuler, areFriendly, getDominantElement }
