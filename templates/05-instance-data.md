# Template: Instance Data (Step 7)

## Purpose

Instances validate your type system. If real data doesn't fit → revise the types, not the data.

## Instance Creation Template

```typescript
// Step 1: Define the type
interface Entity {
  id: string
  name: string
  category: 'type_a' | 'type_b' | 'type_c'
  score: number
}

// Step 2: Create instances
const ENTITIES: readonly Entity[] = [
  { id: 'ent-001', name: 'First Entity',  category: 'type_a', score: 85 },
  { id: 'ent-002', name: 'Second Entity', category: 'type_b', score: 42 },
  { id: 'ent-003', name: 'Third Entity',  category: 'type_c', score: 97 },
] as const satisfies readonly Entity[]

// Step 3: Validate
// - Does every instance compile? If not → type is too strict
// - Can you express all real-world entities? If not → type is incomplete
// - Are there instances that "feel wrong" but compile? → type is too loose
```

## Validation Checklist

- [ ] At least 3 instances per type created
- [ ] All instances pass TypeScript compilation
- [ ] Instances cover all union variants / enum values
- [ ] Edge cases tested (empty strings, zero values, max lengths)
- [ ] Instances match real-world domain knowledge
- [ ] No instance "feels wrong" despite compiling (type too loose?)

## Seed Data Template (SQL)

```sql
INSERT INTO entities (id, name, category, score) VALUES
  ('ent-001', 'First Entity',  'type_a', 85),
  ('ent-002', 'Second Entity', 'type_b', 42),
  ('ent-003', 'Third Entity',  'type_c', 97);
```
