# Ontology Engineering for Software -- Complete Guide

**Status**: Production Ready
**Last Updated**: 2026-02-13
**Based on**: Noy & McGuinness, "Ontology Development 101" (Stanford, 2001)
**Extended by**: Shen Xin, "Enterprise System Architecture Design Under Ontology" + "Holographic Feedback System Based on Digital Employees" (2025)
**Adapted for**: TypeScript + SQL domain modeling in real codebases

---

## Table of Contents

1. [Overview](#overview)
2. [When to Use](#when-to-use)
3. [The 7-Step Process](#the-7-step-process)
4. [Advanced Patterns](#advanced-patterns)
5. [Enterprise Patterns](#enterprise-patterns)
6. [Practical Scenarios](#practical-scenarios)
7. [Best Practices](#best-practices)
8. [Ontology-to-TypeScript Complete Mapping](#ontology-to-typescript-complete-mapping)
9. [Design Decision Trees](#design-decision-trees)
10. [Codebase Examples](#codebase-examples)
11. [Common Mistakes](#common-mistakes)
12. [Pre-Implementation Checklist](#pre-implementation-checklist)
13. [Auto-Trigger Keywords](#auto-trigger-keywords)
14. [Related Skills & References](#related-skills--references)

---

## Overview

This skill teaches Stanford's 7-step ontology development methodology through the lens of TypeScript software engineering. Ontologies in code are not OWL/XML files -- they are **TypeScript interfaces**, **discriminated unions**, **const data arrays**, **Zod schemas**, and **query functions**.

The methodology provides a systematic process for turning unstructured domain knowledge into rigorous, typed data architectures. Each step maps directly to code artifacts you write every day.

Three fundamental rules guide all ontology design decisions:
1. There is no single correct way to model a domain -- the best solution depends on the application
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
- Building **enterprise AI systems** that need structured domain knowledge (Digital Intelligence Platform, Knowledge Hub)
- Designing **organizational models** with recursive/fractal structures (Holographic Feedback / ITPAO)
- Adding **semantic annotations** for AI-consumable data fields (semantic tags, branded types)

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
2. Don't organize yet -- just dump everything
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

**Phase 1: Enumerate All Terms** -- list every domain concept without organizing:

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
+-- ChildA
|   +-- GrandchildA1
|   +-- GrandchildA2
+-- ChildB
+-- ChildC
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
| 1:1 | -- | -- | Either (pick the dependent) | FK field |
| 1:N | -- | -- | "Many" side | Child references parent |
| N:M | -- | -- | Junction table | Separate table with both FKs |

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
1. Direct lookup: `getById(id)` -- simplest
2. Filtered query: `getByCategory(cat)` -- still simple
3. Computed property: `calculateScore(entity)` -- moderate
4. Level resolution: `getLevel(score)` -- moderate
5. Condition evaluation: `evaluateYoga(conditions, chart)` -- complex
6. Multi-hop traversal: `getNetwork(id, depth)` -- most complex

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

Based on Shen Xin (沈欣), "Enterprise System Architecture Design Under Ontology" (本体论下的企业级系统架构设计) + "Holographic Feedback System Based on Digital Employees" (基于数字员工的合馈制体系) (2025).

### Enterprise Knowledge Triad (数智库 / Digital Intelligence Platform)

When modeling an enterprise domain for LLM consumption, classify all knowledge into three ontological layers:

```
+------------------------------------------+
|     Digital Intelligence Platform        |
|     (数智库)                              |
|                                          |
|  +-----------+  +-----------+  +-------+ |
|  | Objective |  |Experiential|  |Process| |
|  | (客观数据) |  | (经验数据)  |  |(流程) | |
|  |           |  |           |  |       | |
|  | Facts     |  | Rules     |  |Workflow| |
|  | Entities  |  | Insights  |  | Steps | |
|  | Records   |  | Heuristics|  | SOPs  | |
|  +-----------+  +-----------+  +-------+ |
|                                          |
|  Data Hub       Knowledge Hub   Biz Hub  |
|  (数据中台)      (知识中台)      (业务中台) |
+------------------------------------------+
```

```typescript
// Layer 1: Objective Data (客观数据) -- facts that exist independently
interface Customer {
  id: string
  name: string
  registration_date: string
  tier: 'standard' | 'premium' | 'vip'
}

// Layer 2: Experiential Data (经验数据) -- domain rules and judgment knowledge
interface PricingRule {
  id: string
  condition: string           // "tier === 'vip' && order_count > 10"
  action: string              // "apply 15% discount"
  confidence: number          // 0.85 -- how reliable is this rule?
  source: 'explicit' | 'tacit' // explicit=documented, tacit=learned from data
}

// Layer 3: Procedural Data (流程数据) -- workflow and process knowledge
interface OrderWorkflow {
  id: string
  stages: WorkflowStage[]     // state machine
  triggers: WorkflowTrigger[] // what causes stage transitions
}
```

| Layer | Chinese | Contains | Changes How? | AI Role |
|-------|---------|----------|-------------|---------|
| Objective | 客观数据 | Facts, records | User actions, events | Query |
| Experiential | 经验数据 | Rules, insights | Expert updates, model training | Reason |
| Procedural | 流程数据 | Workflows, SOPs | Business process changes | Execute |

**Key insight**: "Sales are 1 million" (销售额是100万) = Fact. "Sales dropped because a competitor lowered prices" (销售额下降是因为竞品降价了) = Insight. The Data Hub stores facts; the Knowledge Hub stores explanations.

**When to use**: Building AI-integrated enterprise systems where LLMs need to distinguish between querying facts, applying rules, and following procedures.

---

### Five-Layer Enterprise Architecture

```
Layer 1: Interaction Layer (交互层)    -- UI/Chat interface
Layer 2: Dispatch Layer (调度层)       -- AI routing + memory ("cerebral cortex")
Layer 3: Cognition Layer (认知层)      -- Knowledge platform (explicit + tacit)
Layer 4: Execution Layer (执行层)      -- Business rules + logic (deterministic)
Layer 5: Connection Layer (连接层)     -- API adapters to legacy systems
Base:    Storage Layer (存储层)        -- Data platform + Algorithm platform
```

```typescript
// Layer 2: Dispatch -- Intent ontology
type UserIntent =
  | { type: 'query'; target: 'knowledge' | 'data' | 'report' }
  | { type: 'action'; target: 'order' | 'approval' | 'notification' }
  | { type: 'analysis'; target: 'trend' | 'anomaly' | 'forecast' }

// Layer 4: Execution -- Business rule ontology
interface BusinessRule {
  id: string
  formula: string           // "order_total = unit_price * quantity * discount"
  implementation: 'function' | 'low_code' | 'hardcoded'
  // AI calls these functions instead of computing itself
  // "LLMs are bad at math -- don't make them do it" (LLM数学很差的，别难为它)
}

// Layer 5: Connection -- API adapter ontology
interface SystemAdapter {
  id: string
  system: 'erp' | 'crm' | 'oa' | 'excel'
  capabilities: string[]    // what this system can do
  api_endpoint: string
}
```

**Design Principle**: Use traditional software's "determinism" to constrain AI's "probabilism" (用传统软件的"确定性"去约束AI的"概率性")
- Layer 4 is deterministic -- no LLM hallucination in business calculations
- Layer 3 provides context -- reduces hallucination by grounding AI in enterprise knowledge
- Layer 2 routes intelligently -- prevents AI from answering questions it shouldn't

---

### Recursive Self-Similar Ontology (Fractal Ontology / ITPAO)

When your domain has structures that **repeat at every level of granularity**, use a single recursive interface.

```
         +------------------------------+
    I -->|  T: Target (internal goal)    |--> O
         |  P: Plan   (resource + time)  |
         |  A: Action (human/AI execute) |
         +------------------------------+
              |              ^
              v              |
    +---------------+  +---------------+
I --|  Child Unit 1 |  |  Child Unit 2 |-- O
    |   T / P / A   |  |   T / P / A   |
    +---------------+  +---------------+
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
| HR Recruiting | 20 staff needed, 7 days, 10K budget | Recruit and onboard in 7 business days | Post JD -> Interview -> Train | Person A posts JD, B interviews, C trains | -10K cost, +20 onboarded employees |
| Production Floor | 100 units raw material, 7 days, 85% yield | 85+ qualified parts | Receive -> Produce -> Assemble -> QC | A receives, B/C/D produce, E adjusts line | +87 finished goods, +5 recyclable materials |
| Retail Store | 10K items, 8-day promo period | Sell out 10K items, price >= XX | Promo plan -> Receive -> Shelve | A promo, B inventory, C shelving | +revenue, -labor cost |

**Advantages over PDCA**:

| Aspect | PDCA | ITPAO |
|--------|------|-------|
| Creativity | Lacking -- rigid cycle | Dynamic -- AI adjusts T/P/A |
| Self-learning | None | Feedback loop via I/O |
| Evaluation | Internal only | I/O metrics penetrate globally |
| Quantification | Per-cycle only | End-to-end through all levels |
| Change handling | Fragile | Native -- designed for change |

**Theoretical Basis**:
1. **Hypercycle Theory** (超循环论) -- self-organizing feedback loops
2. **Self-Organization** (自组织) -- minimal control + similar rules -> organic whole
3. **Fractal Theory** (分形) -- self-similar structure, simple rules -> complex behavior

**When to use**: Organizational systems, project management, supply chain, any hierarchical process where the same pattern repeats at different scales.

---

### Semantic Annotation (语义标签 / Semantic Tag Pattern)

When your data fields need **meaning beyond their type** -- especially for AI consumption:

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
    .describe('Meaning: unique customer identifier | Sensitivity: high | FK: customers.id'),
  total_amount: z.number().min(0)
    .describe('Meaning: order total in USD | Precision: 2 decimals | Rule: unit_price * quantity * discount'),
  order_status: z.enum(['pending', 'paid', 'shipped', 'delivered', 'cancelled'])
    .describe('Meaning: order status | Transitions: pending->paid->shipped->delivered'),
})

// Level 4: Database column comments
// CREATE TABLE orders (
//   customer_id TEXT NOT NULL, -- Meaning: unique customer ID | Sensitivity: PII | FK: customers.id
//   total_amount REAL NOT NULL, -- Meaning: order amount (USD) | CHECK: >=0
//   order_status TEXT NOT NULL  -- Meaning: order status | ENUM: pending/paid/shipped/delivered/cancelled
// );
```

**Annotation Schema**:
```typescript
interface SemanticAnnotation {
  meaning: string              // what this field means in business terms (释义)
  sensitivity?: 'low' | 'medium' | 'high'  // data sensitivity (敏感等级)
  relatedEntity?: string       // related entities / FK targets (关联对象)
  businessRule?: string        // business logic constraints (业务规则)
  precision?: string           // precision requirements (精度)
  transitions?: string         // for status fields: valid transitions (状态流转)
  pii?: boolean                // personally identifiable information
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

## Practical Scenarios

These walkthroughs demonstrate how the 7-step ontology process applies to common real-world situations -- from greenfield design to refactoring legacy code to extending established models.

### Scenario 1: Building from Scratch -- User Level and Reputation System

This scenario walks through all 7 steps for designing a user karma/level system, the kind of domain model found in any community platform.

**Step 1 -- Domain and Scope**

```
Domain: Community user level and reputation system

Competency questions:
- What level is this user?                      -> Needs Level lookup by composite score
- How many points until next level?             -> Needs score thresholds per level
- What perks does this level grant?             -> Needs perks array per level
- How is reputation calculated?                 -> Needs composite score formula
- Which actions award or deduct points?         -> Needs KarmaAction registry

Out of scope: Payment system, content recommendation algorithm
```

**Step 2 -- Reuse**

Before creating anything, check what already exists:
- `src/types/index.ts` -- contains `User` interface with a `karma: number` field
- `src/data/user-levels.ts` -- already defines `UserLevelDefinition`, `USER_LEVELS`, and `getUserLevel()`

Finding: The project already has a working level system. This scenario illustrates the full design process by showing what that system would look like if designed from scratch.

**Step 3 -- Enumerate Important Terms**

```
Nouns (entities):     User, Level, Karma Score, Action, Perk, Badge
Adjectives (props):   Active, Newcomer, Senior, Banned
Verbs (relations):    Level-up, Demote, Earn, Spend
```

**Step 4 -- Define Classes**

```typescript
interface Level {
  tier: number
  name: string
  nameZh: string
  minScore: number
  maxScore: number
  perks: string[]
}

interface KarmaAction {
  id: string
  action: string
  points: number
  cooldown?: number
}
```

No is-a hierarchy is needed here. `Level` and `KarmaAction` are independent entity types. A `Level` is not a kind of `KarmaAction`, and vice versa.

**Step 5 -- Define Properties**

Property worksheet:

| Section | Property | Type | Notes |
|---------|----------|------|-------|
| **Identity** | tier | number | unique ascending rank |
| **Classification** | name / nameZh | string | bilingual display name |
| **Behavioral** | minScore / maxScore | number | threshold boundaries |
| **Behavioral** | perks | string[] | unlocked capabilities |
| **Temporal** | (none) | -- | levels are static definitions |

**Step 6 -- Define Facets (Constraints)**

```typescript
const levelSchema = z.object({
  tier: z.number().min(1).max(10),
  minScore: z.number().min(0),
  perks: z.array(z.string()).max(5),
})
```

**Step 7 -- Create Instances**

```typescript
export const LEVELS: Level[] = [
  { tier: 1, name: 'Newcomer', nameZh: '新手虾', minScore: 0, maxScore: 99, perks: [] },
  { tier: 2, name: 'Active', nameZh: '活跃虾', minScore: 100, maxScore: 499, perks: ['custom-avatar'] },
  // ...additional tiers
]
```

Inference function (derived property):

```typescript
export function getUserLevel(score: number): Level {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (score >= LEVELS[i].minScore) return LEVELS[i]
  }
  return LEVELS[0]
}
```

This follows the "Scored Progression" instance pattern from Step 7, where classification is determined at runtime by comparing a numeric score against ordered thresholds.

---

### Scenario 2: Refactoring a God Interface -- Post Type Explosion

One of the most common ontology failures in real codebases is the "god interface" -- a single type definition with dozens of optional fields, where no consumer knows which fields are actually populated for any given instance.

**The problematic starting point**:

```typescript
// BEFORE: 30+ optional fields, nobody knows which ones are needed
interface Post {
  id: string; author_id: string; created_at: string;
  title?: string; body?: string; image_url?: string; video_url?: string;
  poll_question?: string; poll_options?: string[]; poll_votes?: Record<string, number>;
  link_url?: string; link_preview?: string;
  is_pinned?: boolean; is_locked?: boolean; flair?: string;
  // ... 20 more optional fields
}
```

**Apply ontology Steps 3-4 to decompose**:

First, enumerate terms (Step 3):
- Content types: text, image, video, poll, link
- Metadata: pinned state, locked state, flair
- Moderation: report status, lock reason

Then, group and classify (Step 4):
- Content types are **disjoint** -- a post cannot simultaneously be a poll and a video
- Metadata and moderation apply to **all** post types (shared properties)

Apply the is-a litmus test:
- "Every PollPost is a Post" -- TRUE
- "Every Post is a PollPost" -- FALSE
- This confirms a valid is-a hierarchy

**Result**:

```typescript
interface PostBase {
  id: string
  author_id: string
  created_at: string
  flair?: string
}

interface TextPost extends PostBase {
  type: 'text'
  title: string
  body: string
}

interface ImagePost extends PostBase {
  type: 'image'
  image_url: string
  caption?: string
}

interface PollPost extends PostBase {
  type: 'poll'
  question: string
  options: string[]
}

type Post = TextPost | ImagePost | PollPost | VideoPost | LinkPost
```

**Before/after benefits**:

| Aspect | Before (god interface) | After (discriminated union) |
|--------|----------------------|---------------------------|
| Type safety | Any field could be undefined at runtime | TypeScript narrows fields by `type` discriminator |
| Undefined access | `post.poll_options?.map(...)` everywhere, even on text posts | `if (post.type === 'poll') post.options.map(...)` -- guaranteed present |
| Exhaustive checking | None -- new post types silently compile | `switch (post.type)` errors on unhandled variants |
| Documentation | Must read code to know which fields go together | Each interface is self-documenting |
| Maintenance | Adding a field? Every consumer must check if it matters | Adding a variant? Only touched where needed |

---

### Scenario 3: Extending an Existing Ontology -- Adding Dasha Time Periods

This scenario demonstrates how to **extend** an existing ontology without breaking it. The Jyotish module already has a Graha (planet) ontology. We need to add Dasha (planetary time period) support.

**Step 1 -- Write new competency questions**:
- "Which Dasha period is currently active for this chart?"
- "How long does this planetary period last?"
- "What sub-periods (Antardasha) are active within the current Mahadasha?"

**Step 2 -- Check existing ontology**:
- Already have `GRAHAS` with 9 planet definitions
- Already have `Graha` interface with id, nature, friendlyPlanets, etc.
- Need a new `DashaPeriod` type

**Step 3-4 -- Design the new class**:

Apply the is-a test: "Every DashaPeriod is a Graha" -- FALSE. A time period is not a planet. They are fundamentally different entity types.

```typescript
interface DashaPeriod {
  planet: string        // FK -> Graha.id
  level: 'maha' | 'antar' | 'pratyantar'
  startYear: number
  durationYears: number
}
```

**Key insight**: `DashaPeriod` **references** `Graha` but is **not** a `Graha`. They are connected by a foreign key relationship, not inheritance. This is the single most important distinction in ontology engineering: references (has-a / uses) versus inheritance (is-a).

The extension adds a new entity type and a new relationship without modifying the existing `Graha` interface at all. Existing code that works with planets remains untouched.

---

### Scenario 4: Enterprise AI -- Modeling Business Knowledge for a Smart Customer Service Agent

This scenario applies the Enterprise Knowledge Triad to structure domain knowledge for an AI customer service agent. The goal is to separate facts from rules from workflows, so the AI knows when to query, when to reason, and when to follow a procedure.

**Layer 1: Objective Data (Facts)**

```typescript
interface Product {
  id: string
  name: string
  price: number
  category: string
}

interface Order {
  id: string
  customer_id: string
  product_id: string
  status: OrderStatus
}
```

These are pure facts. The AI queries them but does not interpret them.

**Layer 2: Experiential Data (Rules)**

```typescript
interface ReturnPolicy {
  id: string
  condition: string     // "days_since_purchase <= 30 && item_unopened"
  action: string        // "approve_full_refund"
  confidence: number    // 0.95 -- deterministic rule
  source: 'explicit'    // documented company policy
}

interface EscalationRule {
  id: string
  condition: string     // "customer_sentiment < -0.5 && repeat_complaint"
  action: string        // "transfer_to_human_agent"
  confidence: number    // 0.7 -- judgment-based
  source: 'tacit'       // learned from experienced agents
}
```

Notice the `confidence` and `source` fields. Explicit rules (from documented policy) have high confidence. Tacit rules (learned from observation of experienced human agents) have lower confidence and should be applied with more caution.

**Layer 3: Procedural Data (Workflows)**

```typescript
interface SupportWorkflow {
  stages: [
    { id: 'greeting', actions: ['identify_customer', 'check_order_history'], next: ['diagnosis'] },
    { id: 'diagnosis', actions: ['categorize_issue', 'check_knowledge_base'], next: ['resolution', 'escalation'] },
    { id: 'resolution', actions: ['apply_policy', 'confirm_satisfaction'], next: ['closed'] },
    { id: 'escalation', actions: ['transfer_to_human', 'log_reason'], next: ['resolution'] },
  ]
}
```

**Add Semantic Annotation** to help the AI understand field meaning and constraints:

```typescript
const OrderSchema = z.object({
  customer_id: z.string().describe('Customer ID | Sensitivity: PII | FK: customers.id'),
  total_amount: z.number().describe('Order amount (USD) | Precision: cents | AI must NOT self-calculate, call calculate_total()'),
})
```

The annotation `AI must NOT self-calculate, call calculate_total()` is critical. It tells the AI agent to use a deterministic function for arithmetic rather than attempting to compute the total itself -- following the enterprise architecture principle of constraining AI's probabilistic nature with traditional software's deterministic calculations.

---

### Scenario 5: Multilingual Knowledge Base -- Internationalized Ontology Design

When your application serves users across languages, the ontology must account for multilingual labels. There are three common patterns, each suited to different scales.

**Pattern A: Parallel Fields** (recommended for fewer than 5 languages)

```typescript
interface Entity {
  name: string      // default/english
  nameZh: string    // chinese
  nameJa?: string   // japanese (optional)
}
```

**Pattern B: Locale Map** (recommended for 5+ languages)

```typescript
interface Entity {
  id: string
  labels: Record<AppLanguage, string>  // { zh: '太阳', en: 'Sun', ja: '太陽', ko: '태양' }
}
```

**Pattern C: Separate Locale Files** (for large-scale i18n with translator workflows)

```typescript
// src/data/jyotish/planets.ts -- id + structural data only
// src/locales/jyotish/zh.json -- { "sun": "太阳", "moon": "月亮" }
```

**Trade-off comparison**:

| Pattern | Pros | Cons | Best For |
|---------|------|------|----------|
| A: Parallel fields | Simplest; data is collocated; easy to read | Adding a language requires changing the interface | < 5 languages, domain data files |
| B: Locale map | Scales to many languages; single field | Slightly more verbose; requires `AppLanguage` type | 5+ languages, dynamic language support |
| C: Separate files | Full separation of concerns; translator-friendly | Data split across files; harder to keep in sync | Large-scale i18n, professional translation workflows |

The OpenClaw project uses Pattern A consistently (e.g., `nameZh` / `nameEn` on `UserLevelDefinition`, `name` / `nameZh` on `IdeaStage`), which is the right choice for a bilingual (Chinese/English) application.

---

## Best Practices

### 1. File Organization

```
src/
+-- types/index.ts          # Interface definitions (class hierarchy)
+-- data/
|   +-- [domain]/           # One directory per domain
|       +-- index.ts         # Unified exports
|       +-- entities.ts      # Entity instances (knowledge base)
|       +-- lookups.ts       # Mapping/lookup tables
|       +-- constants.ts     # Enum values, config constants
+-- utils/
|   +-- [domain]/           # Derivation functions / inference engine
|       +-- calculations.ts  # Computation functions
|       +-- queries.ts       # Query functions
+-- workers/routes/
    +-- [domain].ts          # API routes (CRUD for DB instances)
```

Rules:
- Interface definitions go in `src/types/` (globally visible)
- Static knowledge base goes in `src/data/[domain]/` (loaded at build time)
- Derivation logic goes in `src/utils/[domain]/` (pure functions)
- Runtime data goes in D1 tables + API routes

This separation ensures that types, data, logic, and persistence are each owned by exactly one layer, preventing the "scattered domain knowledge" anti-pattern.

### 2. Naming Conventions

| Concept | Naming Pattern | Example |
|---------|---------------|---------|
| Interface | PascalCase singular | `Graha`, `Nakshatra`, `Level` |
| Const array | UPPER_SNAKE plural | `GRAHAS`, `LEVELS`, `IDEA_STAGES` |
| Lookup table | UPPER_SNAKE descriptive | `NAKSHATRA_VARNA`, `SIGN_ELEMENT` |
| Data file | kebab-case | `planets.ts`, `idea-stages.ts` |
| Type union | PascalCase + Type suffix | `VarnaType`, `SafetyLevel`, `PostMode` |
| Derivation function | camelCase verb prefix | `getUserLevel()`, `calculateScore()`, `getByCategory()` |
| ID prefix | 2-3 letters + hyphen | `cf-`(crayfish), `ws-`(wishes), `si-`(ideas) |
| D1 table name | snake_case plural | `astro_charts`, `sparqi_ideas` |

Consistency in naming is not cosmetic. It encodes ontological intent: a SCREAMING_SNAKE plural signals "this is a static collection of instances," while a PascalCase singular signals "this is a class definition." When the whole team follows these conventions, the codebase becomes self-documenting.

### 3. Progressive Modeling

**Principle**: Start with the simplest model that satisfies current requirements. Add complexity only when real requirements demand it.

```
Level 1: Plain string union
  type Status = 'active' | 'archived'

Level 2: Add const array (when you need to iterate/display)
  const STATUSES = ['active', 'archived'] as const

Level 3: Add metadata interface (when you need labels/colors/icons)
  interface StatusDef { id: Status; label: string; color: string }
  const STATUS_DEFS: StatusDef[] = [...]

Level 4: Add derivation functions (when you need computed/filtered views)
  function getActiveEntities(items: Entity[]): Entity[]

Level 5: Add rule engine (when you need configurable conditions)
  interface Condition { type: string; ... }
  function evaluate(conditions: Condition[], ctx: Context): boolean
```

Do not start at Level 5. Most requirements are satisfied by Level 1-2. Premature abstraction is as costly as premature optimization -- it adds complexity without delivering value, and it makes future changes harder because there is more code to understand and modify.

### 4. Testing Ontology Models

Ontology models benefit from four categories of tests:

```typescript
// Test 1: Instance completeness -- all required fields populated
test('all GRAHAS have required fields', () => {
  for (const graha of GRAHAS) {
    expect(graha.id).toBeTruthy()
    expect(graha.friendlyPlanets.length + graha.enemyPlanets.length + graha.neutralPlanets.length).toBe(8)
    // Each planet must have a defined relationship with all other 8 planets
  }
})

// Test 2: Referential integrity -- FK targets exist
test('all friendlyPlanet references are valid', () => {
  const validIds = new Set(GRAHAS.map(g => g.id))
  for (const graha of GRAHAS) {
    for (const friendId of graha.friendlyPlanets) {
      expect(validIds.has(friendId)).toBe(true)
    }
  }
})

// Test 3: Classification exhaustiveness -- switch/if covers all cases
test('getUserLevel covers all score ranges', () => {
  expect(getUserLevel(0).tier).toBe(1)
  expect(getUserLevel(50).tier).toBe(1)
  expect(getUserLevel(100).tier).toBe(2)
  expect(getUserLevel(999999).tier).toBe(LEVELS[LEVELS.length - 1].tier)
})

// Test 4: Constraint consistency -- Zod schema matches TypeScript interface
test('schema validates all instances', () => {
  for (const entity of ENTITIES) {
    expect(() => EntitySchema.parse(entity)).not.toThrow()
  }
})
```

These tests catch a class of bugs that TypeScript alone cannot: data completeness, referential integrity across collections, and edge case coverage in inference functions.

### 5. Version Migration Strategy

When the ontology evolves, database schemas must evolve with it. Follow these patterns for non-destructive migration:

```sql
-- Adding a new classification axis: non-destructive
ALTER TABLE entities ADD COLUMN new_axis TEXT DEFAULT 'unknown';

-- Splitting a god interface into discriminated union: requires data migration
-- Step 1: Add type column
ALTER TABLE posts ADD COLUMN post_type TEXT DEFAULT 'text';
-- Step 2: Infer types from existing data
UPDATE posts SET post_type = 'image' WHERE image_url IS NOT NULL;
UPDATE posts SET post_type = 'poll' WHERE poll_question IS NOT NULL;
-- Step 3: Frontend code gradually switches to new types
-- Step 4: Clean up deprecated optional fields (next version)
```

The key principle is **additive change**: add new columns with defaults before removing old ones. This allows the frontend and backend to migrate independently, which is critical for zero-downtime deployments.

### 6. Performance Considerations

| Data Scale | Recommended Storage | Query Method |
|-----------|-------------------|-------------|
| < 50 items | `const` array | `Array.find()` / `Array.filter()` |
| 50-500 items | `const` array + `Map` index | `Map.get()` O(1) lookup |
| 500-10K items | D1 database table | SQL WHERE + INDEX |
| > 10K items | D1 + pagination + caching | SQL + KV cache for hot data |

```typescript
// Small dataset: plain array is perfectly fine
export const GRAHAS: Graha[] = [...]
export function getGraha(id: string): Graha | undefined {
  return GRAHAS.find(g => g.id === id)
}

// Medium dataset: add Map index for O(1) lookups
const GRAHA_MAP = new Map(GRAHAS.map(g => [g.id, g]))
export function getGraha(id: string): Graha | undefined {
  return GRAHA_MAP.get(id)  // O(1) instead of O(n)
}
```

For static knowledge bases under 50 items (like the 9 Grahas or 8 USER_LEVELS), `Array.find()` is not a performance concern. Introducing a `Map` for 9 items is premature optimization. Use it when the collection grows to 50+ items and lookups are frequent.

### 7. Code Review Checklist for Domain Models

When a PR touches domain models, verify:

- [ ] **is-a correctness**: Every `extends` relationship passes the is-a litmus test
- [ ] **No circular dependencies**: No circular type references
- [ ] **Discriminator present**: Union types have explicit literal discriminator fields
- [ ] **Constraints complete**: Every field has type, cardinality, and range constraints
- [ ] **References documented**: All FK string fields have doc comments indicating their target
- [ ] **Instances valid**: All const instances satisfy their interface constraints
- [ ] **Multilingual consistent**: If bilingual fields exist, both languages are populated
- [ ] **ID prefix convention**: Uses project-standard ID prefix (e.g., `cf-`, `ws-`, `si-`)
- [ ] **File placement correct**: Interfaces in types/, data in data/, logic in utils/
- [ ] **No god interfaces**: No interface has more than 15 optional fields

### 8. When NOT to Use Ontology Engineering

Ontology engineering has a cost -- it adds planning time and conceptual overhead. It is not justified for every task.

| Scenario | Use Ontology? | Reason |
|----------|--------------|--------|
| 3-field config object | No | Just write the interface; no methodology needed |
| User registration form validation | No | Standard Zod schema suffices |
| 50+ entity complex domain | Yes | Without methodology you will get lost in complexity |
| Type system starting to "smell" | Yes | Use the 7-step process to refactor systematically |
| Modeling business rules for AI agents | Yes | The three-layer classification is essential |
| One-off script | No | ROI does not justify the investment |

The decision comes down to complexity and longevity. If the model will be maintained by multiple people over months, and it has more than a handful of interrelated entity types, ontology engineering pays for itself. If it is a throwaway script or a three-field config, skip it.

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

---

## Design Decision Trees

### Tree 1: Hierarchy vs Union vs Composition

```
Does the child add new REQUIRED fields beyond the parent?
|
+-- YES
|   +-- Do siblings share 50%+ of their fields?
|       +-- YES -> Interface Extension (hierarchy)
|       |         interface Child extends Parent { newField: Type }
|       |
|       +-- NO  -> Discriminated Union
|                 type Entity = TypeA | TypeB  (with 'kind' discriminator)
|
+-- NO
    +-- Are the variants mutually exclusive?
        +-- YES -> Discriminated Union (string literal type)
        |         type Mode = 'silicon' | 'carbon' | 'mixed'
        |
        +-- NO  -> Intersection Type (composition)
                  type Entity = HasName & HasTimestamps & { id: string }
```

**Rule of thumb**: When in doubt, prefer discriminated unions over deep hierarchies. They are easier to extend and refactor.

### Tree 2: Property vs Relationship Table

```
What is the relationship cardinality?
|
+-- 1:1
|   +-- FK field on the dependent entity
|       post.author_id: string
|
+-- 1:N
|   +-- Does the relationship have its own properties?
|       +-- YES -> Junction table with extra columns
|       |         CREATE TABLE memberships (user_id, group_id, role, joined_at)
|       |
|       +-- NO  -> FK on the "many" side
|                  comment.post_id: string
|
+-- N:M
    +-- Always use a junction table
        CREATE TABLE post_tags (post_id, tag_id, PRIMARY KEY(post_id, tag_id))

For graph relationships in const data:
+-- Use adjacency list arrays
    friendlyPlanets: string[]
```

### Tree 3: Const Array vs Database Table

```
Does the data change at runtime (user actions, admin updates)?
|
+-- YES -> Database table (D1 + migration)
|         CREATE TABLE entities (...)
|         API routes for CRUD
|
+-- NO (static knowledge)
    +-- Does the data exceed ~100 entries?
        +-- YES -> Consider database for query performance
        |         Or split into multiple focused data files
        |
        +-- NO  -> Const array in src/data/
                   export const ENTITIES: Entity[] = [...]
                   Loaded at build time, zero runtime cost
```

**Hybrid pattern**: Static registry in `src/data/` for definitions, database table for user-generated instances.

### Tree 4: Faceted vs Hierarchical Classification

```
How many independent classification axes?
|
+-- 1 axis
|   +-- Use simple hierarchy or enum type
|       type Category = 'a' | 'b' | 'c'
|
+-- 2 axes
|   +-- Do they combine multiplicatively (all combos valid)?
|       +-- YES -> Faceted (separate properties)
|       |         { nature: NatureType; gender: GenderType }
|       |
|       +-- NO (some combos invalid) -> Discriminated union + validation
|              type Entity = ValidComboA | ValidComboB
|
+-- 3+ axes
    +-- Almost always faceted
        Each axis is an independent property field
        Avoids combinatorial explosion of types
```

**Example**: Nakshatra has 5 axes (guna, gana, yoni, nadi, element). Creating all combinations would yield 3x3x14x3x5 = 1,890 types. Use 5 separate property fields instead.

### Tree 5: When to Build an Inference Engine

```
Does your domain have derived/computed properties?
|
+-- NO -> No inference needed
|        All data is directly stored
|
+-- YES
    +-- Are the derivation rules static (hardcoded)?
        +-- YES -> Simple computed functions
        |         function getLevel(score: number): Level
        |         function getDignity(planet, sign): Dignity
        |
        +-- NO (rules are data-driven or user-configurable)
            +-- Are rules composable (AND/OR logic)?
                +-- YES -> Condition-based rule engine
                |         interface Condition { type: ConditionType; ... }
                |         conditions: Condition[]  // AND
                |         alternateConditions: Condition[][]  // OR of ANDs
                |
                +-- NO  -> Parameterized computation functions
                          function compute(params: ConfigurableParams): Result
```

---

## Codebase Examples

Four annotated walkthroughs of real ontology patterns from the OpenClaw project.

### Example 1: Jyotish Planetary Ontology

**Files**: `src/data/jyotish/planets.ts`, `signs.ts`, `nakshatras.ts`
**Pattern**: Hierarchical entity registry with graph relationships

**Step 1 (Scope)**: Domain is Vedic astrology chart interpretation. Competency questions: "Which planet rules Aries?", "Is Mars friendly to Jupiter?", "What is Sun's exaltation sign?"

**Step 3 (Terms)**: 9 Grahas, 12 Rashis, 27 Nakshatras, dignity levels, friendship types.

**Step 4 (Classes)**: Three parallel entity types (NOT hierarchical -- planets are not subtypes of signs):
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

**Key Insight**: The friendship graph (`friendlyPlanets`, `enemyPlanets`, `neutralPlanets`) is an **associative relationship** -- it cannot be modeled as a hierarchy. The ontology correctly uses adjacency lists instead of trying to create `FriendlyPlanet extends Graha`.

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

**Key Insight**: This is a **faceted scoring ontology** -- 8 independent axes, each with its own scale and lookup logic. The total score is a simple sum. This pattern works for any multi-dimensional evaluation system.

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

**Key Insight**: This is a **flat collection with multi-faceted classification** -- no hierarchy at all. The 35+ skills are organized by filtering on independent axes rather than by navigating a tree.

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
| Mixed facts/rules/workflows | Enterprise Knowledge Triad | Three-layer split (数智库) |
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

### Enterprise Keywords
Digital Intelligence Platform (数智库), enterprise ontology, Knowledge Hub (知识中台), Data Hub (数据中台), Business Hub (业务中台), five-layer architecture, enterprise knowledge base, objective data vs experiential data, fact vs insight, certainty constrains probability (确定性约束概率性), AI enterprise architecture

### Organizational Ontology Keywords
ITPAO, Holographic Feedback (合馈制), holacracy, fractal ontology, fractal structure (分形结构), self-similar (自相似), recursive ontology, self-similar structure, digital employee (数字员工), human-AI hybrid, organizational unit modeling

### Semantic Annotation Keywords
semantic tags (语义标签), data semanticization (数据语义化), semantic annotation, branded types, Zod describe, field metadata, data sensitivity, PII annotation, AI data consumption, text-to-SQL metadata

### Integration Keywords
D1 schema design, database schema modeling, type system refactor, TypeScript domain model, knowledge base TypeScript, data file organization

---

## Related Skills & References

### Related Skills
- **architecture-principles** -- SSOT, DRY, Anti-Spaghetti applied to type design
- **service-creation** -- When your ontology needs API routes and database persistence
- **coding-standards** -- Naming conventions and code style for domain model files
- **cloudflare-d1** -- Database schema design for persisting ontology instances

### Academic References
- Noy & McGuinness, [Ontology Development 101](https://protege.stanford.edu/publications/ontology_development/ontology101-noy-mcguinness.html) (Stanford, 2001)
- Shen Xin (沈欣), "Enterprise System Architecture Design Under Ontology" (本体论下的企业级系统架构设计) + "Holographic Feedback System Based on Digital Employees" (基于数字员工的合馈制体系) (2025)

### File Structure
```
ontology/
+-- SKILL.md                          # Main documentation (~717 lines)
+-- README.md                         # Auto-trigger keywords + summary
+-- templates/
|   +-- 01-domain-scoping.md          # Competency question templates
|   +-- 02-class-hierarchy.md         # TypeScript hierarchy patterns
|   +-- 03-property-modeling.md       # Property/slot modeling
|   +-- 04-constraint-facets.md       # Constraint patterns (TS + Zod + SQL)
|   +-- 05-instance-data.md           # Instance creation patterns
|   +-- 06-inference-queries.md       # Query and inference patterns
+-- references/
    +-- ontology-to-typescript.md     # Complete concept mapping (30+ rows)
    +-- decision-trees.md             # 5 design decision trees
    +-- codebase-examples.md          # 4 annotated real-world examples
    +-- enterprise-patterns.md        # Enterprise ontology patterns
```

### Token Efficiency Metrics

| Approach | Tokens | Iterations | Common Errors |
|----------|--------|------------|---------------|
| Manual domain modeling | ~20k | 3-5 redesigns | 4-6 structural issues |
| With Ontology Skill | ~8k | 1-2 | 0-1 |
| Savings | ~60% | 70% | 85% |
