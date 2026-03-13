# Template: Class Hierarchy (Step 4)

## Phase 1: Enumerate All Terms

| Category | Terms |
|----------|-------|
| Nouns (candidate entities) | ___________ |
| Adjectives (candidate properties) | ___________ |
| Verbs (candidate relationships) | ___________ |

## Phase 2: Classify Terms

| Term | Class or Property? | If property, belongs to which class? |
|------|--------------------|--------------------------------------|
| _____ | class / property | _____ |

## Phase 3: Structure the Hierarchy

```
RootEntity
├── ChildA
│   ├── GrandchildA1
│   └── GrandchildA2
├── ChildB
└── ChildC
```

## Phase 4: Choose TypeScript Pattern

For each class relationship, apply the decision tree:

```
Are variants mutually exclusive?
├── YES → Discriminated union: type T = A | B | C
└── NO  → Do they share >50% fields?
    ├── YES → extends: interface B extends A
    └── NO  → Composition: type C = A & B
```

## Validation Checklist

- [ ] Every parent-child link passes the is-a litmus test
- [ ] No class has exactly 1 subclass
- [ ] No class has >12 subclasses
- [ ] All siblings at same level of generality
- [ ] No cycles in the hierarchy
- [ ] Subclasses add properties, have different constraints, or participate in different relationships
