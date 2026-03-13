# Template: Property Modeling (Step 5)

## Property Classification

For each property, determine if it's intrinsic or extrinsic:

| Property | Intrinsic/Extrinsic | Rationale |
|----------|-------------------|-----------|
| _____ | intrinsic | Belongs to entity itself |
| _____ | extrinsic | Comes from a relationship |

## Decision Rule

```
Does the property make sense without any other entity?
├── YES → Intrinsic: put on the interface directly
│         title, name, status, createdAt
└── NO  → Extrinsic (relationship)
    → References single entity?
    ├── YES → Foreign key: authorId: UserId
    └── NO  → Array of IDs or junction table
```

## Property Placement Rule

Attach a property to the **most general class** that has it:
- If ALL instances share it → base class
- If only SOME instances → subclass or variant

## Interface Template

```typescript
interface EntityName {
  // Identity
  id: string

  // Intrinsic properties
  name: string
  status: 'active' | 'inactive'
  createdAt: string

  // Extrinsic (relationships via ID)
  ownerId: string       // → Owner entity
  categoryId: string    // → Category entity
  tagIds: string[]      // → Tag entities (0..N)
}
```
