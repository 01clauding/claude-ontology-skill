# Template: Constraint Facets (Step 6)

## Three-Layer Constraint Alignment

For each property, define constraints at all three layers:

| Property | TypeScript (compile) | Zod (runtime) | SQL (storage) |
|----------|---------------------|---------------|---------------|
| _____ | `string` | `z.string().min(1)` | `TEXT NOT NULL` |
| _____ | `number` | `z.number().min(0)` | `REAL NOT NULL CHECK(x >= 0)` |

## Constraint Types Reference

| Type | TypeScript | Zod | SQL |
|------|-----------|-----|-----|
| Required | Non-optional field | No `.optional()` | `NOT NULL` |
| Optional | `field?: Type` | `.optional()` | Nullable |
| Cardinality 0..N | `T[]` | `.array()` | Separate table |
| Cardinality 1..N | `[T, ...T[]]` | `.array().min(1)` | Separate table + CHECK |
| Value range | Branded type | `.min()` / `.max()` | `CHECK(...)` |
| Value domain | Union literal | `.enum([...])` | `CHECK(IN ...)` |
| Uniqueness | — | — | `UNIQUE` |
| Default | `= value` | `.default(value)` | `DEFAULT value` |

## Template

```typescript
// Layer 1: TypeScript
interface Entity {
  id: string
  name: string          // required
  description?: string  // optional
  status: 'active' | 'inactive'  // domain constraint
  score: number         // range constrained in Zod/SQL
}

// Layer 2: Zod
const EntitySchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  status: z.enum(['active', 'inactive']),
  score: z.number().min(0).max(100),
})

// Layer 3: SQL
// CREATE TABLE entities (
//   id TEXT PRIMARY KEY,
//   name TEXT NOT NULL CHECK(length(name) <= 200),
//   description TEXT,
//   status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','inactive')),
//   score REAL NOT NULL DEFAULT 0 CHECK(score >= 0 AND score <= 100)
// );
```
