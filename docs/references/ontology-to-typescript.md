# Ontology → TypeScript Complete Mapping

This is the comprehensive reference table mapping ontology concepts to their TypeScript equivalents.

## Core Concepts

| Ontology Concept | TypeScript Equivalent | Example |
|-----------------|----------------------|---------|
| Class | `interface` / `type` | `interface User { ... }` |
| Subclass (is-a) | Discriminated union variant | `{ kind: 'admin'; permissions: string[] }` |
| Property (slot) | Interface field | `title: string` |
| Facet (constraint) | Zod schema / branded type | `z.string().min(1).max(200)` |
| Instance | `const` data / seed row | `{ id: 'surya', name: 'Sun' }` |
| Enumeration | String literal union | `'draft' \| 'published' \| 'archived'` |
| Relation | Foreign key / ID reference | `authorId: UserId` |
| Cardinality 0..1 | Optional field | `bio?: string` |
| Cardinality 1..1 | Required field | `title: string` |
| Cardinality 0..N | Array | `tags: string[]` |
| Cardinality 1..N | Non-empty tuple | `[T, ...T[]]` |

## Advanced Concepts

| Ontology Concept | TypeScript Equivalent | Example |
|-----------------|----------------------|---------|
| Domain | Interface that owns property | `Post.title` (not global `title`) |
| Range | Property value type | `createdAt: ISO8601String` |
| Inverse relation | Bidirectional ID refs | `Post.authorId ↔ User.postIds` |
| Transitive relation | Recursive type / graph | `Category.parentId: CategoryId \| null` |
| Disjoint classes | Discriminated union | `type Mode = 'silicon' \| 'carbon'` |
| Covering axiom | Exhaustive switch | All variants handled in `switch` |
| Closed world | Runtime validation (Zod) | Only known values accepted |
| Open world | Optional / extensible | `metadata?: Record<string, unknown>` |

## Structural Patterns

| Ontology Concept | TypeScript Equivalent | Example |
|-----------------|----------------------|---------|
| Annotation | JSDoc / branded type name | `/** @semantic Revenue */` |
| Ontology import | Module import | `import type { User } from './types'` |
| Class equivalence | Type alias | `type Author = User` |
| Property restriction | Narrowed type | `Pick<User, 'id' \| 'name'>` |
| Value partition | Exhaustive enum | `type Status = 'a' \| 'b' \| 'c'` |
| Qualified cardinality | Conditional type | `HasItems extends { items: [T, ...T[]] }` |
| Knowledge base | `const` data module | `export const PLANETS = [...] as const` |
| Inference / query | Pure function | `function getRuler(sign: Sign): Planet` |

## Enterprise Extensions (Shen Xin 2025)

| Concept | TypeScript Equivalent | Example |
|---------|----------------------|---------|
| Semantic tag | Branded type + JSDoc | `type Revenue = number & { __semantic: 'revenue' }` |
| Digital Intelligence Triad | Service + Data + Knowledge modules | `src/{services,data,knowledge}/` |
| ITPAO fractal | Recursive org interface | `interface Team { subTeams: Team[] }` |
| Holographic feedback | Observer pattern | Event-driven property updates |
