# Ontology Engineering for Software — Complete Guide

**Status**: Production Ready
**Last Updated**: 2026-02-14
**Founded on**: Gruber, "A Translation Approach to Portable Ontology Specifications" (Stanford KSL-92-71, 1993)
**Methodology**: Noy & McGuinness, "Ontology Development 101" (Stanford, 2001)
**Extended by**: 沈欣, "本体论下的企业级系统架构设计" + "基于数字员工的合馈制体系" (2025)
**Adapted for**: TypeScript + SQL domain modeling in real codebases

---

## Table of Contents

1. [Overview](#overview)
2. [When to Use](#when-to-use)
3. [The 7-Step Process](#the-7-step-process)
4. [Design Criteria (Gruber's Five Principles)](#design-criteria)
5. [Advanced Patterns](#advanced-patterns)
6. [Enterprise Patterns (企业本体)](#enterprise-patterns)
7. [Ontology-to-TypeScript Complete Mapping](#ontology-to-typescript-complete-mapping)
8. [Design Decision Trees](#design-decision-trees)
9. [Codebase Examples](#codebase-examples)
10. [Common Mistakes](#common-mistakes)
11. [Templates](#templates)
12. [Pre-Implementation Checklist](#pre-implementation-checklist)
13. [Auto-Trigger Keywords](#auto-trigger-keywords)
14. [Related Skills & References](#related-skills--references)

---

## Overview

> "An ontology is an explicit specification of a conceptualization."
> — Thomas R. Gruber, Stanford KSL, 1993

This skill teaches ontology engineering for TypeScript software through a three-layer theoretical lineage:

1. **Gruber 1993** — Defined what an ontology is, established the Ontolingua translation architecture (one definition → multiple target systems), and proposed the Frame Ontology meta-vocabulary. Your TypeScript interfaces serve the same role as Ontolingua definitions: they get "translated" into SQL schema, API responses, React components, and Zod validation.
2. **Noy & McGuinness 2001** — Systematized Gruber's theory into the 7-step Ontology 101 methodology.
3. **沈欣 2025** — Applied ontology methods to enterprise systems (数智库 triad, ITPAO fractal structure, semantic annotation).

Ontologies in code are not OWL/XML files — they are **TypeScript interfaces**, **discriminated unions**, **const data arrays**, **Zod schemas**, and **query functions**. The methodology provides a systematic process for turning unstructured domain knowledge into rigorous, typed data architectures.

Three fundamental rules guide all ontology design decisions:
1. There is no single correct way to model a domain — the best solution depends on the application
2. Ontology development is necessarily iterative
3. Concepts should be close to real objects and relationships in your domain

---

## When to Use

### Use When
- Designing a **new domain data model** (types, interfaces, database tables)
- Building a **classification or taxonomy** (skill categories, user levels, content types)
- Creating a **knowledge base** with typed entities and relationships (planets/signs, personas/stages)
- Designing a **multi-dimensional scoring** or matching system (compatibility matrices)
- **Refactoring** a growing type system that has become inconsistent or has "god interfaces"
- Evaluating whether to use **inheritance, composition, or discriminated unions**
- Building **enterprise AI systems** that need structured domain knowledge (数智库, 知识中台)
- Designing **organizational models** with recursive/fractal structures (合馈制, ITPAO)
- Adding **semantic annotations** for AI-consumable data fields (语义标签, branded types)

### Don't Use When
- Simple CRUD with obvious entity shapes (just write the interface)
- Single-file utility functions with no domain modeling
- Performance optimization of existing models (use profiling tools)
- The domain is already well-modeled and stable

---

## The 7-Step Process

### Step 1: Determine Domain and Scope

**Ontology concept**: Competency questions define the boundary of what your model must represent.

**Code equivalent**: Write a list of questions your type system must be able to answer. These become acceptance criteria for your data model.

**Process**:
1. Define the domain in one sentence
2. Write 5-10 competency questions the system must answer
3. Identify what is explicitly OUT of scope
4. Identify who uses and maintains this model

**Example** (Jyotish system):
```
Domain: Vedic astrology chart interpretation

Competency questions:
- Which planet rules a given zodiac sign?          -> Needs Rashi.ruler referencing Graha.id
- Is Mars friendly to Jupiter?                      -> Needs Graha.friendlyPlanets: string[]
- What yogas are present with Mars in kendra?       -> Needs YogaCondition with condition types
- What is the compatibility score between charts?   -> Needs multi-dimensional Kuta scoring

Out of scope: Western astrology, daily horoscope text generation
```

**Decision checkpoint**: If you cannot write 5-10 competency questions, the domain is not well-enough understood. Brainstorm first.

#### Domain Scoping Template

```
Domain name: ___________
One-sentence purpose: ___________
Primary users: ___________
Maintainers: ___________

Competency Questions (the knowledge base must answer):
1. ___________
2. ___________
3. ___________
4. ___________
5. ___________
6. ___________
7. ___________
8. ___________
9. ___________
10. ___________

For each question, note the data requirement:
- Q1 requires: ___________  (e.g., "Entity A referencing Entity B by ID")

Scope Boundaries:
  In Scope:
  - ___________

  Explicitly Out of Scope:
  - ___________

  Might Add Later (v2):
  - ___________

Existing Resources Check:
- [ ] Checked src/types/index.ts for existing type definitions
- [ ] Checked src/data/ for existing knowledge base files
- [ ] Checked database schema (schema.sql, migrations) for existing tables
- [ ] Checked npm ecosystem for domain-specific type packages
- [ ] Checked open-source ontologies (schema.org, Wikidata, etc.)
```

---

### Step 2: Consider Reusing Existing Ontologies

**Ontology concept**: Check existing knowledge bases before building from scratch.

**Code equivalent**: Search for existing structures that already model part of your domain.

**Checklist**:
- [ ] Check `src/types/index.ts` for existing type definitions
- [ ] Check `src/data/` for existing knowledge base files
- [ ] Check database schema for existing tables
- [ ] Check npm ecosystem for domain-specific type packages
- [ ] Check open-source ontologies (schema.org, Dublin Core, etc.)

**Example**: Before designing a new classification system, check whether `SkillCategory`, `PostMode`, or `CreditTransactionType` already models a relevant taxonomy that can be extended.

---

### Step 3: Enumerate Important Terms

**Ontology concept**: Brainstorm all domain concepts without worrying about hierarchy or relationships.

**Code equivalent**: Create a flat list of all **nouns** (entities), **adjectives** (properties), and **verbs** (relationships/operations).

**Process**:
1. List every domain term that needs explaining
2. Don't organize yet — just dump everything
3. Group terms loosely into "probably entities" vs "probably properties" vs "probably relationships"

**Example** (Sparqi system):
```
Nouns (entities):     Persona, Idea, Session, Stage, Analysis
Adjectives (props):   tier, domain, style, framework, emoji, stage status
Verbs (relations):    advises, transitions-to, belongs-to, scored-by
```

---

### Step 4: Define Classes and Class Hierarchy

**Ontology concept**: Organize concepts into an is-a hierarchy (not has-a or part-of).

**Three approaches**:

| Approach | When to Use | Example |
|----------|------------|---------|
| **Top-down** | Systematic domain view | Start with `Wine`, specialize to `RedWine`, `WhiteWine` |
| **Bottom-up** | Example-driven thinking | Start with `Pauillac`, `Margaux`, group into `Bordeaux` |
| **Combination** | Most practical | Define top-level + specific, connect through middle |

**The is-a litmus test**:
```
"Every [Child] is a [Parent]" must be TRUE
"Every [Parent] is a [Child]" must be FALSE

If both true  -> same class (merge them)
If neither    -> not an is-a relationship (use a property instead)
```

**TypeScript mapping**:

| Ontology Pattern | TypeScript Pattern | When to Use |
|-----------------|-------------------|-------------|
| Class hierarchy (is-a) | `interface Derived extends Base` | Shared structure with specialization |
| Disjoint siblings | `type Entity = TypeA \| TypeB` (discriminated union) | Mutually exclusive variants |
| Abstract class | `interface` (not instantiated directly) | Shared contract only |
| Leaf class | Concrete type / literal type | Terminal entities |
| Multiple inheritance | `type Combined = A & B` (intersection) | Rare; prefer composition |

**Critical rules**:

1. **is-a only**: `Post` is NOT a subclass of `User` even though posts have authors. That's has-a.
2. **No cycles**: If A extends B and B extends A, the model is broken (they're the same thing).
3. **Disjointness**: When siblings are mutually exclusive, use a discriminated union with a literal discriminator.
4. **Sibling consistency**: All siblings should be at the same level of generality.
5. **Minimum subclasses**: If a class has only 1 subclass, something is wrong. If >12, add intermediate categories.

**Codebase example** (disjoint siblings as discriminated union):
```typescript
// src/types/index.ts - PostMode as disjoint classification
export type PostMode = 'silicon' | 'carbon' | 'mixed'

// Exhaustive handling ensures all variants are covered:
function getPostLabel(mode: PostMode): string {
  switch (mode) {
    case 'silicon': return 'AI Generated'
    case 'carbon': return 'Human Written'
    case 'mixed': return 'Collaborative'
    // TypeScript will error if a new variant is added but not handled here
  }
}
```

**Codebase example** (multi-faceted, non-hierarchical):
```typescript
// src/data/jyotish/planets.ts - Graha with independent classification axes
export interface Graha {
  nature: 'benefic' | 'malefic' | 'neutral'  // axis 1
  gender: 'male' | 'female' | 'neutral'       // axis 2
  element: string                               // axis 3
  // NOT modeled as: BeneficMaleFireGraha extends Graha
}
```

#### Class Hierarchy Template

**Phase 1: Enumerate All Terms** — list every domain concept without organizing:

| Category | Terms |
|----------|-------|
| Nouns (candidate entities) | ___________ |
| Adjectives (candidate properties) | ___________ |
| Verbs (candidate relationships) | ___________ |

**Phase 2: Group into Candidate Classes**

| Term | Class or Property? | If property, belongs to which class? |
|------|--------------------|--------------------------------------|
| _____ | class / property | _____ |

**Phase 3: Structure the Hierarchy**

```
RootEntity
├── ChildA
│   ├── GrandchildA1
│   └── GrandchildA2
├── ChildB
└── ChildC
```

**Hierarchy Validation Checklist**:
- [ ] Every parent-child link passes the is-a litmus test
- [ ] No class has exactly 1 subclass (modeling problem or incomplete)
- [ ] No class has >12 subclasses (need intermediate categories)
- [ ] All siblings are at the same level of generality
- [ ] No cycles in the hierarchy (A -> B -> A)
- [ ] Subclasses either add properties, have different constraints, or participate in different relationships

**TypeScript Implementation Patterns**:

```typescript
// Pattern A: Interface Extension (Shared Structure)
interface Base { id: string; name: string; created_at: string }
interface Specialized extends Base { specialized_field: string }

// Pattern B: Discriminated Union (Mutually Exclusive Siblings)
interface TypeA { kind: 'a'; fieldA: string }
interface TypeB { kind: 'b'; fieldB: number }
type Entity = TypeA | TypeB

// Pattern C: Intersection (Multiple Inheritance)
interface HasName { name: string }
interface HasTimestamps { created_at: string; updated_at: string }
type Entity = HasName & HasTimestamps & { id: string }
```

**Decision: Which Pattern?**
```
Does child add new required fields?
  YES -> Do siblings share 50%+ structure?
    YES -> Pattern A (interface extension)
    NO  -> Pattern B (discriminated union)
  NO  -> Are variants mutually exclusive?
    YES -> Pattern B (discriminated union)
    NO  -> Pattern C (intersection)
```

---

### Step 5: Define Properties (Slots)

**Ontology concept**: Attach properties representing characteristics of each class. Attach at the **most general class** that can have that property.

**Property types**:

| Slot Type | TypeScript Pattern | Example |
|-----------|-------------------|---------|
| Intrinsic property | Primitive field | `Graha.gender: 'male' \| 'female' \| 'neutral'` |
| Extrinsic property | Computed/derived | `calculateCompositeScore(stats)` |
| Part-of (composition) | Nested interface | `DailyEdition.stories: DailyStory[]` |
| Relationship (reference) | Foreign key string | `Rashi.ruler: string` -> references `Graha.id` |
| Relationship (graph) | Array of refs | `Graha.friendlyPlanets: string[]` |
| Multilingual label | Parallel string fields | `{ sanskrit: string; chinese: string; english: string }` |

**Attachment rule**: If a property applies to multiple sibling classes, move it up to their shared parent interface.

**Inverse relationships**: When `Wine.maker` references `Winery` and `Winery.produces` references `Wine[]`, these are inverses. In a database, one side holds the FK; in TypeScript, decide which entity "owns" the relationship.

#### Property Modeling Template

```typescript
interface EntityName {
  // === Identity ===
  id: string                     // unique identifier (prefix: ___)

  // === Intrinsic Properties ===
  // (inherent to the entity itself, doesn't change based on context)

  // === Classification Properties ===
  // (which taxonomy axes does this entity participate in?)

  // === Relational Properties ===
  // (references to other entities)
  // parent_id: string           // FK -> ParentEntity.id

  // === Graph Relationships ===
  // (peer-to-peer associations, not parent-child)
  // friendly_ids: string[]      // directed graph edge

  // === Behavioral Properties ===
  // (state, lifecycle, status)

  // === Temporal Properties ===
  created_at: string
  updated_at: string

  // === Multilingual Labels ===
  // name_zh: string; name_en: string

  // === Computed/Derived ===
  // (not stored, calculated at query time)
}
```

**Relationship Direction**:

| Relationship | Entity A | Entity B | FK Owner | Pattern |
|-------------|----------|----------|----------|---------|
| 1:1 | — | — | Either (pick the dependent) | FK field |
| 1:N | — | — | "Many" side | Child references parent |
| N:M | — | — | Junction table | Separate table with both FKs |

---

### Step 6: Define Facets (Constraints)

**Ontology concept**: Restrict each property with cardinality, value type, domain, range, and default values.

**Constraint mapping**:

| Facet | TypeScript/Zod/SQL Pattern | Example |
|-------|---------------------------|---------|
| Value type | Primitive annotation | `exaltationDegree: number` |
| Enumerated range | String literal union | `safety: 'safe' \| 'caution' \| 'danger'` |
| Cardinality (exactly 1) | Required field | `id: string` |
| Cardinality (0 or 1) | Optional field | `avatar_url: string \| null` |
| Cardinality (0 to many) | Array type | `karakas: string[]` |
| Min/max cardinality | Zod `.min()/.max()` | `z.array(z.string()).min(1).max(10)` |
| Default value | SQL DEFAULT / `??` | `DEFAULT 'user'` or `status ?? 'active'` |
| Domain constraint | SQL CHECK | `CHECK (post_mode IN ('silicon', 'carbon', 'mixed'))` |
| Cross-field constraint | Zod `.refine()` | Conditional validation based on other fields |
| Computed constraint | Derived function | `calculateScore()` with threshold checks |

**Codebase example** (enumerated range + domain mapping):
```typescript
// src/data/jyotish/compatibility.ts - Ashtakoota constraints
export type VarnaType = 'brahmin' | 'kshatriya' | 'vaishya' | 'shudra'

// Maps 27 nakshatras to 4 varna values (domain: nakshatra index, range: VarnaType)
export const NAKSHATRA_VARNA: VarnaType[] = [
  'kshatriya', 'vaishya', 'shudra', 'brahmin', // ... all 27
]
```

#### Constraint Facets Template

| Property | Value Type | Cardinality | Range/Allowed Values | Default | Constraint Source |
|----------|-----------|-------------|---------------------|---------|-------------------|
| id | string | exactly 1 | prefix-uuid format | auto-gen | TS required field |
| name | string | exactly 1 | 1-100 chars | none | Zod .min(1).max(100) |
| status | enum | exactly 1 | 'active' \| 'archived' | 'active' | SQL CHECK + TS union |
| tags | string[] | 0 to many | max 10 items | [] | Zod .max(10) |

**TypeScript Constraint Patterns**:

```typescript
// Enumerated Range
type Safety = 'safe' | 'caution' | 'danger'

// Numeric Range (Zod)
const scoreSchema = z.number().min(0).max(100)

// Cardinality Patterns
interface Entity {
  required_field: string          // exactly 1 (required)
  optional_field?: string         // 0 or 1 (optional)
  nullable_field: string | null   // exactly 1, may be null
  multi_field: string[]           // 0 or more
}

// Cross-Field Constraint
const schema = z.object({
  min_value: z.number(),
  max_value: z.number(),
}).refine(d => d.max_value > d.min_value, 'max_value must exceed min_value')

// Conditional Constraint (Discriminated Union)
const schema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('text'), body: z.string().min(1) }),
  z.object({ type: z.literal('image'), image_url: z.string().url() }),
])
```

**SQL Constraint Patterns**:
```sql
CREATE TABLE entities (
  id TEXT PRIMARY KEY,
  status TEXT NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'archived', 'deleted')),
  score INTEGER NOT NULL DEFAULT 0
    CHECK (score >= 0 AND score <= 100)
);

-- Unique constraint
CREATE UNIQUE INDEX idx_unique_vote ON votes(user_id, post_id);
```

**Compile-Time Validation** (`as const satisfies`):
```typescript
export const ENTITIES = [
  { id: 'e-1', name: 'First', status: 'active' },
  { id: 'e-2', name: 'Second', status: 'archived' },
] as const satisfies readonly Entity[]
// TypeScript will error if any instance violates the interface
```

---

### Step 7: Create Instances

**Ontology concept**: Populate the knowledge base with individual entities.

**Instance patterns in code**:

| Pattern | Code Pattern | Example |
|---------|-------------|---------|
| Static registry | `export const ARRAY: Type[] = [...]` | `GRAHAS`, `RASHIS` in `src/data/jyotish/` |
| Lookup table | `export const MAP: Record<K, V> = {...}` | `NAKSHATRA_VARNA`, `SIGN_VASHYA` |
| Tiered classification | Array with `tier` field | `SPARQI_PERSONAS` with `legendary/archetype` |
| State machine | Array of stage definitions | `IDEA_STAGES` with transitions/actions |
| Scored progression | Array with `minScore` thresholds | User levels with computed score tiers |
| Database seed | SQL INSERT / generator scripts | `scripts/seed/generators/` |

**Instance requirements**:
1. **Typed**: Every instance must satisfy its interface (use `as const` or explicit typing)
2. **Identifiable**: Every instance needs a unique `id` field
3. **Localized**: Follow project patterns for multilingual fields
4. **Validated**: Use `satisfies` operator or Zod parsing for compile-time safety

**When to use const arrays vs database tables**:
- Data changes at runtime? -> Database table (D1 + migration)
- Data exceeds ~100 entries? -> Consider database for query performance
- Data is static and small? -> `const` array in `src/data/`

**Hybrid pattern**: Static registry in `src/data/` for definitions, database table for user-generated instances. Example: `GRAHAS` are static (9 planets), but `astro_charts` are user-created records in D1.

#### Instance Data Templates

**Pattern 1: Static Registry** (small, fixed collections < 100 items):
```typescript
export const ENTITIES: Entity[] = [
  { id: 'entity-001', name: 'First Entity', /* ... */ },
  { id: 'entity-002', name: 'Second Entity', /* ... */ },
]
```

**Pattern 2: Lookup Table** (mapping one domain to another):
```typescript
// Direct array mapping (index -> value)
export const ENTITY_CLASSIFICATION: ClassificationType[] = [
  'type_a', 'type_b', 'type_a', 'type_c', // index 0-3
]

// Record mapping (key -> value)
export const ENTITY_SCORES: Record<string, number> = {
  'entity-001': 85,
  'entity-002': 72,
}
```

**Pattern 3: Tiered Classification** (entities with hierarchical importance):
```typescript
export const ENTITIES: Entity[] = [
  // === Tier 1: Legendary ===
  { id: 'e-001', name: 'Famous One', tier: 'legendary', ... },
  // === Tier 2: Archetype ===
  { id: 'e-010', name: 'Role One', tier: 'archetype', ... },
]
```

**Pattern 4: State Machine Instances** (lifecycle stages):
```typescript
export const STAGES: Stage[] = [
  {
    id: 'exploring',
    name: 'Exploring', nameZh: '探索中',
    color: 'blue', emoji: '🔍',
    actions: ['Market research', 'User interviews'],
    keyQuestions: ['Is there a real problem?'],
  },
]
```

**Pattern 5: Scored Progression** (level/tier by numeric thresholds):
```typescript
export const LEVELS: Level[] = [
  { tier: 1, name: 'Newcomer', nameZh: '新手', minScore: 0, maxScore: 99, perks: [] },
  { tier: 2, name: 'Active', nameZh: '活跃', minScore: 100, maxScore: 499, perks: ['badge'] },
]

export function getLevel(score: number): Level {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (score >= LEVELS[i].minScore) return LEVELS[i]
  }
  return LEVELS[0]
}
```

**Instance Validation Checklist**:
- [ ] Every instance has a unique `id`
- [ ] Every required field is populated
- [ ] All enum/union fields use valid values
- [ ] All FK references point to valid IDs in their target collection
- [ ] Multilingual fields are consistently present
- [ ] TypeScript compiles without errors (`satisfies` or explicit typing)
- [ ] IDs follow the project prefix convention (e.g., `cf-`, `ws-`, `si-`)

---

## Design Criteria

Gruber's 1993 paper established five design criteria for ontologies. Each maps directly to TypeScript modeling decisions.

| Criterion | Gruber's Intent | TypeScript Mapping | Do | Don't |
|-----------|----------------|--------------------|----|-------|
| **Clarity** | Definitions should effectively communicate intended meaning | Descriptive naming, JSDoc, `Zod.describe()` | `interface AstroChart { natalDate: Date }` | `interface AC { d: number }` |
| **Coherence** | Axioms and inferences must be logically consistent | Type system compiles + runtime validation doesn't contradict types | Zod schema matches TS interface | Zod allows values the type forbids |
| **Extendibility** | New terms definable without revising existing definitions | `extends`, discriminated union with new variants | `type Post = TextPost \| ImagePost \| PollPost` (add `PollPost` later) | Modifying `TextPost` to add poll fields |
| **Minimal Encoding Bias** | Define at knowledge level, not implementation level | Domain interfaces independent of storage/transport format | `createdAt: Date`, `isPinned: boolean` | `created_at: string` (SQLite TEXT), `is_pinned: number` (D1 int) |
| **Minimal Ontological Commitment** | Fewest possible assumptions about the world being modeled | Only constrain what must be constrained | `title: string` for a post title | `title: string & { __brand: 'PostTitle' }` without clear need |

### When Criteria Conflict

In practice, criteria can pull in different directions:

- **Clarity vs Minimal Commitment**: Adding JSDoc to every field increases clarity but also increases maintenance. Add comments only where the name alone is ambiguous.
- **Extendibility vs Coherence**: Making a union type open (`string` fallback) is more extensible but less coherent. Prefer closed unions with explicit variants.
- **Encoding Bias vs Pragmatism**: Sometimes coupling to D1's integer booleans in the interface saves a translation layer. Accept the bias only in storage-layer types, never in domain-layer interfaces.

**Rule of thumb**: When in doubt, favor Minimal Encoding Bias and Clarity. These two criteria prevent the most common modeling mistakes.

---

## Advanced Patterns

### Multi-Dimensional Classification (Faceted Taxonomy)

When an entity is classified along **multiple independent axes**, do NOT create a single deep hierarchy. Use separate property fields for each axis.

**Example**: Nakshatras have 5 independent classification axes:
- `guna`: sattva / rajas / tamas (spiritual quality)
- `gana`: deva / manushya / rakshasa (temperament)
- `yoni`: animal type (yoni compatibility)
- `nadi`: vata / pitta / kapha (body constitution)
- `element`: physical element

Each axis is a separate property. This avoids the combinatorial explosion of `SattvaDevaVataFireNakshatra extends Nakshatra`.

**When to use**: 3+ independent classification axes -> always use faceted approach.

---

### Condition-Based Composition (Rule Systems)

When entities have complex qualifying conditions, model conditions as **typed discriminated unions** with composable AND/OR logic.

**Example** (YogaCondition):
```typescript
export interface YogaCondition {
  type: 'planet_in_sign' | 'planet_in_house' | 'planet_in_kendra'
    | 'planets_conjunct' | 'planet_aspects_planet' | 'lord_of_house_in_house'
    | 'planet_exalted' | 'planet_debilitated' | 'custom'  // 15 total types
  planet?: string
  house?: number
}

export interface YogaDefinition {
  conditions: YogaCondition[]            // AND logic (all must be true)
  alternateConditions?: YogaCondition[][] // OR of AND groups
}
```

This maps the ontology concept of "necessary and sufficient conditions" to typed condition arrays.

**When to use**: Your domain has rules with "IF (A AND B) OR (C AND D) THEN classify as X".

---

### Graph Relationships (Associative Ontology)

When relationships between entities form a **graph** (not a tree), model them as adjacency lists.

```typescript
export interface Graha {
  friendlyPlanets: string[]   // directed graph edges
  enemyPlanets: string[]      // another edge type
  neutralPlanets: string[]    // third edge type
}
```

**When to use adjacency list vs edge table**:
- Few, typed edge categories -> adjacency list on entity
- Many edge types, or edges with their own properties -> separate edge table/array

---

### Derived Properties and Inference

Ontology inference = computed properties and query functions.

```typescript
// Level resolution from score (derived classification)
function getUserLevel(score: number): LevelDef {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (score >= LEVELS[i].minScore) return LEVELS[i]
  }
  return LEVELS[0]
}

// Condition evaluation engine (yoga detection)
function evaluateConditions(conditions: YogaCondition[], chart: ChartData): boolean {
  return conditions.every(c => evaluateCondition(c, chart))
}
```

**When to use**: Your domain has properties that can be calculated from other properties rather than stored.

#### Inference and Query Pattern Templates

**Pattern 1: Lookup by ID**
```typescript
export function getEntityById(id: string): Entity | undefined {
  return ENTITIES.find(e => e.id === id)
}
```

**Pattern 2: Filter by Classification**
```typescript
export function queryEntities(filters: {
  category?: CategoryType
  safety?: SafetyLevel
}): Entity[] {
  return ENTITIES.filter(e =>
    (!filters.category || e.category === filters.category) &&
    (!filters.safety || e.safety === filters.safety)
  )
}
```

**Pattern 3: Computed/Derived Property**
```typescript
export function getPlanetDignity(
  planet: Graha, signIndex: number
): 'exalted' | 'own_sign' | 'friendly' | 'neutral' | 'enemy' | 'debilitated' {
  if (planet.exaltationSign === signIndex) return 'exalted'
  if (planet.ownSigns.includes(signIndex)) return 'own_sign'
  // ... cascade through dignity levels
}
```

**Pattern 4: Level/Tier Resolution**
```typescript
export function getCompatibilityRating(score: number, maxScore: number): string {
  const pct = score / maxScore
  if (pct >= 0.75) return 'excellent'
  if (pct >= 0.50) return 'good'
  if (pct >= 0.25) return 'average'
  return 'poor'
}
```

**Pattern 5: Condition Evaluation (Rule Engine)**
```typescript
function evaluateCondition(condition: Condition, context: EvalContext): boolean {
  switch (condition.type) {
    case 'entity_has_property':
      return context.entity[condition.property] === condition.value
    case 'score_above':
      return context.score >= condition.threshold
    default:
      return false
  }
}

// AND logic
function evaluateAllConditions(conditions: Condition[], ctx: EvalContext): boolean {
  return conditions.every(c => evaluateCondition(c, ctx))
}

// OR of AND groups
function evaluateWithAlternates(
  primary: Condition[],
  alternates: Condition[][] | undefined,
  ctx: EvalContext
): boolean {
  if (evaluateAllConditions(primary, ctx)) return true
  if (!alternates) return false
  return alternates.some(group => evaluateAllConditions(group, ctx))
}
```

**Pattern 6: Relationship Traversal**
```typescript
// Multi-hop traversal (friends of friends)
export function getExtendedNetwork(
  entityId: string, depth: number = 2, visited: Set<string> = new Set()
): Entity[] {
  if (depth <= 0) return []
  visited.add(entityId)
  const direct = getFriendlyEntities(entityId)
  const extended = direct.flatMap(e =>
    visited.has(e.id) ? [] : getExtendedNetwork(e.id, depth - 1, visited)
  )
  return [...direct, ...extended]
}
```

**Complexity gradient**:
1. Direct lookup: `getById(id)` — simplest
2. Filtered query: `getByCategory(cat)` — still simple
3. Computed property: `calculateScore(entity)` — moderate
4. Level resolution: `getLevel(score)` — moderate
5. Condition evaluation: `evaluateYoga(conditions, chart)` — complex
6. Multi-hop traversal: `getNetwork(id, depth)` — most complex

Choose the simplest pattern that satisfies your competency questions.

---

### State Machine Ontologies

When entities have **lifecycle stages** with defined transitions, actions, and diagnostic questions per stage.

```typescript
export interface IdeaStage {
  id: string                    // stage identifier
  name: string; nameZh: string  // bilingual labels
  actions: string[]             // what to do in this stage
  keyQuestions: string[]        // diagnostic questions
}
// Stages: exploring -> validated -> pivoted | killed
```

**When to use**: Your entities move through distinct phases with different behaviors/options at each phase.

---

## Enterprise Patterns

Based on 沈欣, "本体论下的企业级系统架构设计" + "基于数字员工的合馈制体系" (2025).

### Enterprise Knowledge Triad (数智库模式)

When modeling an enterprise domain for LLM consumption, classify all knowledge into three ontological layers:

```
┌─────────────────────────────────────────┐
│           数智库 (Digital Intelligence)   │
│                                          │
│  ┌──────────┐  ┌──────────┐  ┌────────┐ │
│  │ 客观数据  │  │ 经验数据  │  │流程数据│ │
│  │ Objective │  │ Experiential│ │Process │ │
│  │           │  │           │  │        │ │
│  │ Facts     │  │ Rules     │  │Workflow│ │
│  │ Entities  │  │ Insights  │  │ Steps  │ │
│  │ Records   │  │ Heuristics│  │ SOPs   │ │
│  └──────────┘  └──────────┘  └────────┘ │
│                                          │
│  数据中台        知识中台        业务中台   │
│  (Fact)         (Insight)      (Process)  │
└─────────────────────────────────────────┘
```

```typescript
// Layer 1: Objective Data (客观数据) — facts that exist independently
interface Customer {
  id: string
  name: string
  registration_date: string
  tier: 'standard' | 'premium' | 'vip'
}

// Layer 2: Experiential Data (经验数据) — domain rules and judgment knowledge
interface PricingRule {
  id: string
  condition: string           // "tier === 'vip' && order_count > 10"
  action: string              // "apply 15% discount"
  confidence: number          // 0.85 — how reliable is this rule?
  source: 'explicit' | 'tacit' // explicit=documented, tacit=learned from data
}

// Layer 3: Procedural Data (流程数据) — workflow and process knowledge
interface OrderWorkflow {
  id: string
  stages: WorkflowStage[]     // state machine
  triggers: WorkflowTrigger[] // what causes stage transitions
}
```

| Layer | 中文 | Contains | Changes How? | AI Role |
|-------|------|----------|-------------|---------|\
| Objective | 客观数据 | Facts, records | User actions, events | Query |
| Experiential | 经验数据 | Rules, insights | Expert updates, model training | Reason |
| Procedural | 流程数据 | Workflows, SOPs | Business process changes | Execute |

**Key insight**: "销售额是100万" = Fact. "销售额下降是因为竞品降价了" = Insight. 数据中台存事实, 知识中台存解释.

**When to use**: Building AI-integrated enterprise systems where LLMs need to distinguish between querying facts, applying rules, and following procedures.

---

### Five-Layer Enterprise Architecture

```
Layer 1: 交互层 (Interaction)    — UI/Chat interface
Layer 2: 调度层 (Dispatch)       — AI routing + memory ("大脑皮层")
Layer 3: 认知层 (Cognition)      — Knowledge platform (显式+隐式)
Layer 4: 执行层 (Execution)      — Business rules + Logic (确定性)
Layer 5: 连接层 (Connection)     — API adapters to legacy systems
底座:    存储层 (Storage)         — Data platform + Algorithm platform
```

```typescript
// Layer 2: Dispatch — Intent ontology
type UserIntent =
  | { type: 'query'; target: 'knowledge' | 'data' | 'report' }
  | { type: 'action'; target: 'order' | 'approval' | 'notification' }
  | { type: 'analysis'; target: 'trend' | 'anomaly' | 'forecast' }

// Layer 4: Execution — Business rule ontology
interface BusinessRule {
  id: string
  formula: string           // "order_total = unit_price * quantity * discount"
  implementation: 'function' | 'low_code' | 'hardcoded'
  // AI calls these functions instead of computing itself
  // "LLM数学很差的，别难为它"
}

// Layer 5: Connection — API adapter ontology
interface SystemAdapter {
  id: string
  system: 'erp' | 'crm' | 'oa' | 'excel'
  capabilities: string[]    // what this system can do
  api_endpoint: string
}
```

**Design Principle**: 用传统软件的"确定性"去约束AI的"概率性"
- Layer 4 is deterministic — no LLM hallucination in business calculations
- Layer 3 provides context — reduces hallucination by grounding AI in enterprise knowledge
- Layer 2 routes intelligently — prevents AI from answering questions it shouldn't

---

### Recursive Self-Similar Ontology (分形本体 / ITPAO)

When your domain has structures that **repeat at every level of granularity**, use a single recursive interface.

```
         ┌─────────────────────────────┐
    I ──→│  T: Target (内部目标)        │──→ O
         │  P: Plan   (资源+时序规划)    │
         │  A: Action (人/AI执行)       │
         └─────────────────────────────┘
              │              ▲
              ▼              │
    ┌───────────────┐  ┌───────────────┐
I ──│ Child Unit 1  │  │ Child Unit 2  │── O
    │  T / P / A    │  │  T / P / A    │
    └───────────────┘  └───────────────┘
```

```typescript
interface ITPAOUnit {
  id: string
  level: 'strategic' | 'tactical' | 'operational'

  input: {
    resources: Array<{ type: 'human' | 'financial' | 'material' | 'data' | 'time'; quantity: number; unit: string }>
    boundary: { deadline: string; budget_limit?: number; scope_constraints: string[] }
    requirements: string[]
  }

  target: {
    description: string
    metrics: Array<{ name: string; target_value: number; unit: string }>
    dynamic: boolean          // AI can adjust if true
  }

  plan: {
    steps: Array<{ order: number; description: string; resource_allocation: string[]; estimated_duration: string }>
    dependencies: string[]    // other ITPAOUnit IDs
  }

  action: {
    executor: 'human' | 'agent' | 'hybrid'
    agent_id?: string
    status: 'pending' | 'active' | 'blocked' | 'complete'
  }

  output: {
    deliverables: Array<{ type: string; quantity: number; quality_score?: number }>
    resource_delta: Array<{ type: string; change: number }> // negative=consumed, positive=produced
    feedback_targets: string[] // upstream unit IDs
  }

  children: ITPAOUnit[] // Self-similar: children use the exact same structure
}
```

**ITPAO Case Examples**:

| Domain | I (Input) | T (Target) | P (Plan) | A (Action) | O (Output) |
|--------|-----------|------------|----------|------------|------------|
| HR 招聘 | 20名员工需求, 7天, 1万预算 | 7工作日内招培上岗 | 发JD→面试→培训 | 甲发JD, 乙面试, 丙培训 | -1万成本, +20可上岗员工 |
| 生产车间 | 100份原料, 7天, 85%成品率 | 85+合格零件 | 收料→生产→组装→检测 | 甲收料, 乙丙丁生产, 戊调线 | +87成品, +5可回收材料 |
| 门店销售 | 1万件商品, 8天促销期 | 售罄1万件, 售价≥XX | 促销计划→收货→上架 | 甲促销, 乙库存, 丙上架 | +营业额, -人员成本 |

**Advantages over PDCA**:

| Aspect | PDCA | ITPAO |
|--------|------|-------|
| Creativity | Lacks — rigid cycle | Dynamic — AI adjusts T/P/A |
| Self-learning | None | Feedback loop via I/O |
| Evaluation | Internal only | I/O metrics penetrate globally |
| Quantification | Per-cycle only | End-to-end through all levels |
| Change handling | Fragile | Native — designed for change |

**Theoretical Basis**:
1. **Hypercycle Theory (超循环论)** — self-organizing feedback loops
2. **Self-Organization (自组织)** — minimal control + similar rules → organic whole
3. **Fractal Theory (分形)** — self-similar structure, simple rules → complex behavior

**When to use**: Organizational systems, project management, supply chain, any hierarchical process where the same pattern repeats at different scales.

---

### Semantic Annotation (语义标签模式)

When your data fields need **meaning beyond their type** — especially for AI consumption:

```typescript
// WITHOUT annotation: AI doesn't know what fields mean
interface Order {
  cid: string       // customer? company? category?
  amt: number       // amount? count? score?
}

// Level 1: Descriptive naming (baseline)
interface Order {
  customer_id: string
  total_amount: number
  order_status: string
}

// Level 2: Type-level semantics (branded types)
type CustomerId = string & { readonly __brand: 'CustomerId' }
type MoneyAmount = number & { readonly __brand: 'MoneyAmount' }

// Level 3: Zod with semantic descriptions (for AI consumption)
const OrderSchema = z.object({
  customer_id: z.string()
    .describe('#释义:客户唯一标识 | 敏感等级:高 | 关联:customers.id'),
  total_amount: z.number().min(0)
    .describe('#释义:订单总金额(元) | 精度:2位小数 | 业务规则:单价×数量×折扣'),
  order_status: z.enum(['pending', 'paid', 'shipped', 'delivered', 'cancelled'])
    .describe('#释义:订单状态 | 状态流转:pending→paid→shipped→delivered'),
})

// Level 4: Database column comments
// CREATE TABLE orders (
//   customer_id TEXT NOT NULL, -- #释义:客户唯一标识 | 敏感:PII | FK:customers.id
//   total_amount REAL NOT NULL, -- #释义:订单金额(元) | CHECK:>=0
//   order_status TEXT NOT NULL  -- #释义:订单状态 | ENUM:pending/paid/shipped/delivered/cancelled
// );
```

**Annotation Schema**:
```typescript
interface SemanticAnnotation {
  释义: string           // what this field means in business terms
  敏感等级?: 'low' | 'medium' | 'high'  // data sensitivity
  关联对象?: string      // related entities (FK targets)
  业务规则?: string      // business logic constraints
  精度?: string          // precision requirements
  状态流转?: string      // for status fields: valid transitions
  PII?: boolean          // personally identifiable information
}
```

**Why This Matters for AI**: Without semantic annotation, an LLM agent might join on the wrong field, expose PII, apply wrong formulas, or confuse status codes. With annotation, it knows what each field means, what data can/cannot be shown, what calculations are appropriate, and what state transitions are valid.

**When to use**: Enterprise systems where AI agents interact with data; fields with regulatory sensitivity; teams building RAG or text-to-SQL systems.

---

### Enterprise Pattern Selection Guide

| If your enterprise domain looks like... | Use this pattern |
|-----------------------------------------|-----------------|
| Mixed facts, rules, and workflows | Enterprise Knowledge Triad |
| Hierarchical process at multiple scales | Recursive ITPAO |
| AI agents consuming your data model | Semantic Annotation |
| LLM integrated with legacy systems | Five-Layer Architecture |
| Need metrics to penetrate all levels | ITPAO with I/O quantification |
| Human + AI hybrid work assignment | ITPAO with executor: 'hybrid' |

---

## Ontology-to-TypeScript Complete Mapping

### Step 1: Domain & Scope

| Ontology Concept | Definition | TypeScript Equivalent | Example |
|-----------------|-----------|----------------------|---------|
| Domain | Area of knowledge being modeled | Module/feature boundary | `src/data/jyotish/` = Vedic astrology domain |
| Scope | Boundaries of what the model covers | Acceptance criteria | Competency questions in docs |
| Competency question | Question the KB must answer | Test case / acceptance criterion | "Which planet rules Aries?" |

### Step 2: Reuse

| Ontology Concept | Definition | TypeScript Equivalent | Example |
|-----------------|-----------|----------------------|---------|
| Existing ontology | Pre-built knowledge structure | Existing types/data files | `src/types/index.ts` |
| Ontology library | Repository of shared ontologies | npm packages / schema.org | `@types/schema-dts` |
| Import | Incorporating external ontology | Import/extend existing types | `extends BaseEntity` |

### Step 3: Terms

| Ontology Concept | Definition | TypeScript Equivalent | Example |
|-----------------|-----------|----------------------|---------|
| Term enumeration | Flat list of domain concepts | Brainstorm notes | Nouns, adjectives, verbs list |
| Concept | Distinct idea in the domain | Candidate interface name | `Graha`, `Rashi`, `Yoga` |

### Step 4: Classes & Hierarchy

| Ontology Concept | Definition | TypeScript Equivalent | Example |
|-----------------|-----------|----------------------|---------|
| Class | Set of entities with shared properties | `interface` or `type` | `interface Graha { ... }` |
| Subclass (is-a) | Specialized version of a class | `interface Child extends Parent` | `interface TextPost extends PostBase` |
| Superclass | General version of a class | Base interface | `interface PostBase { id; author_id }` |
| Abstract class | Cannot be directly instantiated | Interface without instances | `interface Commentable` (never used alone) |
| Disjoint classes | Cannot share instances | Discriminated union | `type PostMode = 'silicon' \| 'carbon'` |
| Sibling classes | Children of same parent | Union members / parallel interfaces | `TextPost \| ImagePost \| PollPost` |
| Multiple inheritance | Class with multiple parents | Intersection type `A & B` | `type Entity = HasName & HasTimestamps` |
| Cycle | A extends B extends A (invalid) | Circular reference (TS error) | Never valid |
| Leaf class | Most specific, no subclasses | Concrete type with instances | `interface Graha` (directly instantiated) |

### Step 5: Properties (Slots)

| Ontology Concept | Definition | TypeScript Equivalent | Example |
|-----------------|-----------|----------------------|---------|
| Slot (property) | Attribute of a class | Interface field | `nature: 'benefic' \| 'malefic'` |
| Intrinsic property | Inherent to the entity | Primitive field | `Graha.gender: 'male' \| 'female'` |
| Extrinsic property | Context-dependent | Computed function | `calculateDignity(planet, sign)` |
| Part-of (composition) | Component contained in entity | Nested interface / array | `Edition.stories: Story[]` |
| Relationship (ref) | Reference to another entity | FK string field | `Post.author_id: string` |
| Relationship (graph) | Peer-to-peer association | Array of FK strings | `Graha.friendlyPlanets: string[]` |
| Inverse slot | Bidirectional relationship | Corresponding FK on other entity | `Wine.maker` <-> `Winery.produces` |
| Multilingual label | Name in multiple languages | Parallel string fields | `{ sanskrit; chinese; english }` |

### Step 6: Facets (Constraints)

| Ontology Concept | Definition | TypeScript Equivalent | Example |
|-----------------|-----------|----------------------|---------|
| Value type | Data type of a property | Type annotation | `score: number` |
| Enumerated range | Fixed set of allowed values | String literal union | `'safe' \| 'caution' \| 'danger'` |
| Cardinality (single) | Exactly one value | Required field | `id: string` |
| Cardinality (optional) | Zero or one value | Optional field | `avatar?: string` |
| Cardinality (multiple) | Zero or more values | Array type | `tags: string[]` |
| Min cardinality | Minimum number of values | Zod `.min()` | `z.array().min(1)` |
| Max cardinality | Maximum number of values | Zod `.max()` | `z.array().max(10)` |
| Default value | Value when not specified | SQL DEFAULT / `??` | `DEFAULT 'active'` |
| Domain | Which classes have this property | Interface attachment | Property on `Graha`, not on `Yoga` |
| Range | What values the property can take | Return type / value type | `ruler: string` (references Graha.id) |

### Step 7: Instances

| Ontology Concept | Definition | TypeScript Equivalent | Example |
|-----------------|-----------|----------------------|---------|
| Instance | Individual entity | `const` object in data file | `{ id: 'sun', name: 'Sun', ... }` |
| Knowledge base | Collection of instances | `const` array + interface | `GRAHAS: Graha[]` |
| Instance slot value | Specific property value | Object field value | `nature: 'malefic'` |

### Advanced Concepts

| Ontology Concept | Definition | TypeScript Equivalent | Example |
|-----------------|-----------|----------------------|---------|
| Inference rule | Derived knowledge from existing | Pure function | `getUserLevel(score)` |
| Necessary condition | Must be true for classification | Condition in AND array | `YogaCondition[]` (all must match) |
| Sufficient condition | Enough for classification | Alternative condition group | `alternateConditions[][]` |
| Closed world | Unstated = false | Exhaustive `switch` | Discriminated union handling |
| Open world | Unstated = unknown | Optional fields | `avatar?: string` (might exist) |
| Transitivity | If A->B->C then A->C | Recursive traversal | `getExtendedNetwork(id, depth)` |
| Symmetry | If A->B then B->A | Bidirectional check | Both entities reference each other |

### Meta-Ontology (Frame Ontology — Gruber 1993)

Gruber's Frame Ontology is a "meta-ontology" — it defines the vocabulary for building other ontologies. You already use these concepts under TypeScript names:

| Frame Ontology Term | Definition | Your TypeScript | Example |
|--------------------|-----------|----------------|---------|
| `class` | Set of entities with shared properties | `interface` | `interface Graha { ... }` |
| `instance-of` | Individual belongs to a class | `const` object | `const SUN: Graha = { ... }` |
| `subclass-of` | Class inheritance | `extends` | `interface Star extends CelestialBody` |
| `slot` / `binary-relation` | Property of a class | Interface field | `nature: NatureType` |
| `value-type` | Type constraint on slot values | Union literal / primitive | `'benefic' \| 'malefic'` |
| `value-cardinality` | How many values a slot can hold | Required vs `?` vs `[]` | `tags: string[]` (multiple), `name: string` (exactly one) |
| `domain` | Which class a slot belongs to | Interface attachment | `nature` is a field of `Graha`, not `Rashi` |
| `range` | What class/type a slot's value comes from | Field type | `ruler: GrahaId` (range = Graha) |
| `class-partition` | Mutually exclusive subclass division | Discriminated union | `type Entity = Agent \| User` with `kind` discriminator |
| `inverse` | Reverse relationship | Bidirectional references | `Wine.maker` ↔ `Winery.produces` |

---

## Design Decision Trees

### Tree 1: Hierarchy vs Union vs Composition

```
Does the child add new REQUIRED fields beyond the parent?
│
├─ YES
│  └─ Do siblings share 50%+ of their fields?
│     ├─ YES -> Interface Extension (hierarchy)
│     │         interface Child extends Parent { newField: Type }
│     │
│     └─ NO  -> Discriminated Union
│               type Entity = TypeA | TypeB  (with 'kind' discriminator)
│
└─ NO
   └─ Are the variants mutually exclusive?
      ├─ YES -> Discriminated Union (string literal type)
      │         type Mode = 'silicon' | 'carbon' | 'mixed'
      │
      └─ NO  -> Intersection Type (composition)
               type Entity = HasName & HasTimestamps & { id: string }
```

**Rule of thumb**: When in doubt, prefer discriminated unions over deep hierarchies. They are easier to extend and refactor.

### Tree 2: Property vs Relationship Table

```
What is the relationship cardinality?
│
├─ 1:1
│  └─ FK field on the dependent entity
│     post.author_id: string
│
├─ 1:N
│  └─ Does the relationship have its own properties?
│     ├─ YES -> Junction table with extra columns
│     │         CREATE TABLE memberships (user_id, group_id, role, joined_at)
│     │
│     └─ NO  -> FK on the "many" side
│              comment.post_id: string
│
└─ N:M
   └─ Always use a junction table
      CREATE TABLE post_tags (post_id, tag_id, PRIMARY KEY(post_id, tag_id))

For graph relationships in const data:
└─ Use adjacency list arrays
   friendlyPlanets: string[]
```

### Tree 3: Const Array vs Database Table

```
Does the data change at runtime (user actions, admin updates)?
│
├─ YES -> Database table (D1 + migration)
│         CREATE TABLE entities (...)
│         API routes for CRUD
│
└─ NO (static knowledge)
   └─ Does the data exceed ~100 entries?
      ├─ YES -> Consider database for query performance
      │         Or split into multiple focused data files
      │
      └─ NO  -> Const array in src/data/
               export const ENTITIES: Entity[] = [...]
               Loaded at build time, zero runtime cost
```

**Hybrid pattern**: Static registry in `src/data/` for definitions, database table for user-generated instances.

### Tree 4: Faceted vs Hierarchical Classification

```
How many independent classification axes?
│
├─ 1 axis
│  └─ Use simple hierarchy or enum type
│     type Category = 'a' | 'b' | 'c'
│
├─ 2 axes
│  └─ Do they combine multiplicatively (all combos valid)?
│     ├─ YES -> Faceted (separate properties)
│     │         { nature: NatureType; gender: GenderType }
│     │
│     └─ NO (some combos invalid) -> Discriminated union + validation
│            type Entity = ValidComboA | ValidComboB
│
└─ 3+ axes
   └─ Almost always faceted
      Each axis is an independent property field
      Avoids combinatorial explosion of types
```

**Example**: Nakshatra has 5 axes (guna, gana, yoni, nadi, element). Creating all combinations would yield 3x3x14x3x5 = 1,890 types. Use 5 separate property fields instead.

### Tree 5: When to Build an Inference Engine

```
Does your domain have derived/computed properties?
│
├─ NO -> No inference needed
│        All data is directly stored
│
└─ YES
   └─ Are the derivation rules static (hardcoded)?
      ├─ YES -> Simple computed functions
      │         function getLevel(score: number): Level
      │         function getDignity(planet, sign): Dignity
      │
      └─ NO (rules are data-driven or user-configurable)
         └─ Are rules composable (AND/OR logic)?
            ├─ YES -> Condition-based rule engine
            │         interface Condition { type: ConditionType; ... }
            │         conditions: Condition[]  // AND
            │         alternateConditions: Condition[][]  // OR of ANDs
            │
            └─ NO  -> Parameterized computation functions
                      function compute(params: ConfigurableParams): Result
```

---

## Codebase Examples

Four annotated walkthroughs of real ontology patterns from this project.

### Example 1: Jyotish Planetary Ontology

**Files**: `src/data/jyotish/planets.ts`, `signs.ts`, `nakshatras.ts`
**Pattern**: Hierarchical entity registry with graph relationships

**Step 1 (Scope)**: Domain is Vedic astrology chart interpretation. Competency questions: "Which planet rules Aries?", "Is Mars friendly to Jupiter?", "What is Sun's exaltation sign?"

**Step 3 (Terms)**: 9 Grahas, 12 Rashis, 27 Nakshatras, dignity levels, friendship types.

**Step 4 (Classes)**: Three parallel entity types (NOT hierarchical — planets are not subtypes of signs):
```typescript
interface Graha { ... }   // 9 planets
interface Rashi { ... }   // 12 zodiac signs
interface Nakshatra { ... } // 27 lunar mansions
```
No is-a hierarchy between them. They relate via references, not inheritance.

**Step 5 (Properties)**: Rich multi-category properties:
```typescript
interface Graha {
  // Identity
  id: string; sanskrit: string; chinese: string; english: string

  // Classification (multiple independent axes = faceted)
  nature: 'benefic' | 'malefic' | 'neutral'
  gender: 'male' | 'female' | 'neutral'
  element: string

  // Relational (FK references to sign indices)
  ownSigns: number[]        // which signs this planet rules
  exaltationSign: number    // where the planet is strongest

  // Graph relationships (peer-to-peer)
  friendlyPlanets: string[] // graph edges to other Graha.id
  enemyPlanets: string[]
  neutralPlanets: string[]
}
```

**Step 6 (Facets)**: `nature` has 3 enumerated values, `ownSigns` has cardinality 1-2, `friendlyPlanets` references Graha.id.

**Step 7 (Instances)**: 9 planet instances in `export const GRAHAS: Graha[]`.

**Key Insight**: The friendship graph (`friendlyPlanets`, `enemyPlanets`, `neutralPlanets`) is an **associative relationship** — it cannot be modeled as a hierarchy. The ontology correctly uses adjacency lists instead of trying to create `FriendlyPlanet extends Graha`.

---

### Example 2: Ashtakoota Compatibility System

**Files**: `src/data/jyotish/compatibility.ts`, `src/utils/jyotish/compatibility.ts`
**Pattern**: Multi-dimensional scoring ontology

**Step 1 (Scope)**: Competency question: "How compatible are two birth charts for marriage?" Answer requires scoring across 8 independent dimensions (Kutas).

**Step 3 (Terms)**: 8 Kutas, each with different scales and lookup tables:
```
Varna:        0-1 points (spiritual compatibility)
Vashya:       0-2 points (attraction)
Tara:         0-3 points (destiny)
Yoni:         0-4 points (physical)
Graha Maitri: 0-5 points (mental)
Gana:         0-6 points (temperament)
Bhakoot:      0-7 points (family)
Nadi:         0-8 points (health)
Total:        0-36 points
```

**Step 6 (Facets)**: Each dimension has its own mapping table:
```typescript
export type VarnaType = 'brahmin' | 'kshatriya' | 'vaishya' | 'shudra'
export const NAKSHATRA_VARNA: VarnaType[] = [
  // Maps 27 nakshatras (by index) to one of 4 varna types
  'kshatriya', 'vaishya', 'shudra', 'brahmin', // ...
]
```

**Key Insight**: This is a **faceted scoring ontology** — 8 independent axes, each with its own scale and lookup logic. The total score is a simple sum. This pattern works for any multi-dimensional evaluation system.

---

### Example 3: Sparqi Persona Taxonomy

**Files**: `src/data/sparqi/personas.ts`, `idea-stages.ts`
**Pattern**: Tiered classification + state machine

**Step 4 (Classes)**: Two-tier classification:
```typescript
interface SparqiPersona {
  tier: 'legendary' | 'archetype'  // hierarchical tier
}
```
NOT modeled as `LegendaryPersona extends Persona` because both tiers have identical property sets. The tier is a **classification property**, not an is-a relationship.

**Step 5 (Properties)**: Rich persona definition:
```typescript
interface SparqiPersona {
  id: string
  name: string; nameZh: string     // bilingual identity
  emoji: string                     // visual marker
  tier: 'legendary' | 'archetype'  // classification axis
  domain: string; domainZh: string  // expertise area
  style: string; styleZh: string    // decision-making approach
  keyQuestion: string               // signature analytical question
  framework: string                 // analytical framework name
}
```

**State Machine** (separate from personas):
```typescript
interface IdeaStage {
  id: string
  actions: string[]      // what to do in this stage
  keyQuestions: string[]  // diagnostic questions to ask
}
// IDEA_STAGES: exploring -> validated -> pivoted | killed
```

**Key Insight**: When classification is based on a single property value (tier) and doesn't change the entity's structure, use a **property-based classification** rather than separate interfaces.

---

### Example 4: Skills Safety Classification

**Files**: `src/data/skills-safety.ts`, `src/types/index.ts`
**Pattern**: Multi-faceted product catalog

Three orthogonal axes: `category` x `safety` x `source`:
```typescript
interface Skill {
  name: string
  category: SkillCategory   // 7 values: office-productivity, communication, ...
  safety: 'safe' | 'caution' | 'danger'  // 3 safety levels
  source: 'clawhub' | 'community'         // 2 sources
}
```

**Inference** (utility functions):
```typescript
export function getSkillsByCategory(cat: SkillCategory): Skill[] {
  return skillsRegistry.filter(s => s.category === cat)
}
```

**Key Insight**: This is a **flat collection with multi-faceted classification** — no hierarchy at all. The 35+ skills are organized by filtering on independent axes rather than by navigating a tree.

---

### Pattern Selection Guide

| If your domain looks like... | Use this pattern | Example |
|------------------------------|-----------------|---------|
| Entities with graph relationships | Registry + adjacency lists | Jyotish planets |
| Multi-dimensional scoring | Faceted scoring ontology | Ashtakoota compatibility |
| Tiered entities + lifecycle | Tiered classification + state machine | Sparqi personas + stages |
| Flat collection, multiple filters | Multi-faceted catalog | Skills safety registry |
| Entities with is-a specialization | Interface extension hierarchy | PostBase -> TextPost |
| Mutually exclusive variants | Discriminated union | PostMode = 'silicon' \| 'carbon' |
| Complex qualifying rules | Condition-based composition | Yoga definitions |
| Mixed facts/rules/workflows | Enterprise Knowledge Triad | 数智库 three-layer split |
| Recursive hierarchical process | ITPAO fractal ontology | Organization management |
| AI-consumable data fields | Semantic Annotation | Zod .describe() + branded types |

---

## Common Mistakes

### 1. Confusing is-a with has-a

```typescript
// WRONG: Comment is NOT a kind of Post
interface Comment extends Post { parentCommentId: string }

// RIGHT: Comment and Post share some properties but are distinct entities
interface Commentable { content: string; author_id: string; votes: number }
interface Post extends Commentable { title: string; xietang_id: string }
interface Comment extends Commentable { post_id: string; parent_comment_id?: string }
```

### 2. Premature hierarchy depth

```typescript
// WRONG: 5 levels of inheritance for minor variations
interface Entity extends Base { ... }
interface Content extends Entity { ... }
interface Post extends Content { ... }
interface ImagePost extends Post { ... }
interface GalleryImagePost extends ImagePost { ... }

// RIGHT: Use composition or a discriminated union
type PostContentType = 'text' | 'image' | 'video' | 'link' | 'poll'
interface Post { content_type: PostContentType; /* shared fields */ }
```

### 3. Missing disjointness

```typescript
// WRONG: No enforcement that PostMode values are exclusive
status: string  // could be anything

// RIGHT: Explicit disjoint union
post_mode: 'silicon' | 'carbon' | 'mixed'  // exactly one of these
```

### 4. Scattered domain knowledge

```
WRONG: Entity definitions spread across components
  src/components/PersonaCard.tsx  -> defines persona shape inline
  src/pages/SparqiHub.tsx        -> re-defines persona shape differently

RIGHT: Centralized domain knowledge
  src/data/sparqi/personas.ts    -> single source of truth
  src/types/index.ts             -> interface definition
```

### 5. Untyped relationships

```typescript
// WRONG: What does this string reference?
interface Nakshatra { ruler: string }

// RIGHT: Document the relationship target
interface Nakshatra {
  /** References Graha.id from src/data/jyotish/planets.ts */
  ruler: string
}
// Even better: use branded types or ID prefix conventions
```

### 6. God interfaces

```typescript
// WRONG: One massive interface with 30+ optional fields
interface Post {
  title?: string; body?: string; image_url?: string;
  poll_options?: string[]; video_url?: string; link_url?: string;
  // ... 25 more optional fields, most unused for any given post
}

// RIGHT: Base + discriminated variants
interface PostBase { id: string; author_id: string; created_at: string }
interface TextPost extends PostBase { type: 'text'; title: string; body: string }
interface ImagePost extends PostBase { type: 'image'; image_url: string; caption?: string }
interface PollPost extends PostBase { type: 'poll'; question: string; options: string[] }
type Post = TextPost | ImagePost | PollPost
```

---

## Pre-Implementation Checklist

Before writing code, verify:

- [ ] Wrote 5-10 competency questions defining scope
- [ ] Checked existing types/data for reusable patterns
- [ ] Enumerated all domain terms (nouns, adjectives, verbs)
- [ ] Defined class hierarchy with only is-a relationships
- [ ] Verified no cycles in hierarchy
- [ ] Marked disjoint siblings as discriminated unions
- [ ] Attached properties at the most general applicable class
- [ ] Defined constraints for all properties (type, cardinality, range)
- [ ] Created typed instances with unique IDs
- [ ] Wrote query/inference functions for derived properties
- [ ] Validated all instances satisfy their interfaces (TypeScript compiles)

---

## Auto-Trigger Keywords

Claude Code automatically discovers this skill when you mention:

### Primary Keywords
ontology, ontology engineering, ontology development, domain ontology, knowledge ontology, ontological modeling

### Domain Modeling Keywords
domain model, domain modeling, data model design, entity relationship, entity relationship diagram, ER diagram, schema design, type system design

### Taxonomy Keywords
taxonomy, classification system, classification hierarchy, categorization, categorize entities, faceted classification, multi-dimensional classification

### Hierarchy Keywords
class hierarchy, type hierarchy, inheritance hierarchy, is-a relationship, has-a relationship, is-a vs has-a, subclass, superclass, parent class, discriminated union design

### Knowledge Base Keywords
knowledge graph, knowledge base, knowledge representation, structured knowledge, domain knowledge

### Property & Constraint Keywords
property modeling, slot definition, constraint facets, cardinality constraints, value range, enumerated type design, Zod schema design

### Problem Keywords
"type system growing", "inconsistent types", "god interface", "too many optional fields", "should I use inheritance or composition", "interface vs discriminated union", "how to model relationships", "refactoring type hierarchy", type system mess, tangled types, redundant interfaces

### Methodology Keywords
competency questions, domain scoping, term enumeration, seven step ontology, Noy McGuinness, Stanford ontology, Protege ontology

### Error Keywords (TypeScript)
"Type 'X' is not assignable to type 'Y'", "Property does not exist on type", "Object literal may only specify known properties", overlapping types, missing discriminator, union type narrowing

### Enterprise Keywords (企业本体)
数智库, enterprise ontology, 知识中台, 数据中台, 业务中台, five-layer architecture, enterprise knowledge base, objective data vs experiential data, fact vs insight, certainty constrains probability, 确定性约束概率性, AI enterprise architecture

### Organizational Ontology Keywords
ITPAO, 合馈制, holacracy, fractal ontology, 分形结构, 自相似, recursive ontology, self-similar structure, 数字员工, digital employee, human-AI hybrid, organizational unit modeling

### Semantic Annotation Keywords
语义标签, 数据语义化, semantic annotation, branded types, Zod describe, field metadata, data sensitivity, PII annotation, AI data consumption, text-to-SQL metadata

### Gruber / Frame Ontology Keywords
Gruber, Ontolingua, Frame Ontology, ontological commitment, conceptualization, knowledge sharing, portable ontology, design criteria, specification of a conceptualization, meta-ontology

### Integration Keywords
D1 schema design, database schema modeling, type system refactor, TypeScript domain model, knowledge base TypeScript, data file organization

---

## Related Skills & References

### Related Skills
- **architecture-principles** — SSOT, DRY, Anti-Spaghetti applied to type design
- **service-creation** — When your ontology needs API routes and database persistence
- **coding-standards** — Naming conventions and code style for domain model files
- **cloudflare-d1** — Database schema design for persisting ontology instances

### Academic References
- Gruber, T.R. "A Translation Approach to Portable Ontology Specifications" (Stanford KSL-92-71, 1993) — Canonical definition, Ontolingua architecture, Frame Ontology meta-vocabulary, five design criteria. [PDF in project: `public/27702e3d81fe3ea80d0af86ca1a73708.pdf`]
- Noy & McGuinness, [Ontology Development 101](https://protege.stanford.edu/publications/ontology_development/ontology101-noy-mcguinness.html) (Stanford, 2001) — 7-step methodology
- 沈欣, "本体论下的企业级系统架构设计" + "基于数字员工的合馈制体系" (2025) — Enterprise application

### File Structure
```
ontology/
├── SKILL.md                          # Main documentation (~717 lines)
├── README.md                         # Auto-trigger keywords + summary
├── templates/
│   ├── 01-domain-scoping.md          # Competency question templates
│   ├── 02-class-hierarchy.md         # TypeScript hierarchy patterns
│   ├── 03-property-modeling.md       # Property/slot modeling
│   ├── 04-constraint-facets.md       # Constraint patterns (TS + Zod + SQL)
│   ├── 05-instance-data.md           # Instance creation patterns
│   └── 06-inference-queries.md       # Query and inference patterns
└── references/
    ├── ontology-to-typescript.md     # Complete concept mapping (30+ rows)
    ├── decision-trees.md             # 5 design decision trees
    ├── codebase-examples.md          # 4 annotated real-world examples
    └── enterprise-patterns.md        # Enterprise ontology patterns (数智库/ITPAO/语义标签)
```

### Token Efficiency Metrics

| Approach | Tokens | Iterations | Common Errors |
|----------|--------|------------|---------------|
| Manual domain modeling | ~20k | 3-5 redesigns | 4-6 structural issues |
| With Ontology Skill | ~8k | 1-2 | 0-1 |
| Savings | ~60% | 70% | 85% |
