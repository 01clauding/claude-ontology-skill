# Template: Inference & Queries (Beyond Step 7)

## Purpose

After creating instances, verify your model supports the queries implied by your competency questions from Step 1.

## Query Mapping

For each competency question, write the corresponding query:

| Competency Question | Query Method | Implementation |
|--------------------|-------------|----------------|
| Q1: "Which X has property Y?" | Filter/Find | `entities.filter(e => e.prop === value)` |
| Q2: "How many X belong to Y?" | Count | `entities.filter(e => e.parentId === id).length` |
| Q3: "What is the relationship between X and Y?" | Join/Lookup | `SELECT ... JOIN ... WHERE` |

## TypeScript Query Patterns

```typescript
// Direct lookup
function getById(id: string): Entity | undefined {
  return ENTITIES.find(e => e.id === id)
}

// Filtered collection
function getByCategory(cat: Category): Entity[] {
  return ENTITIES.filter(e => e.category === cat)
}

// Relationship traversal
function getRelated(entityId: string): RelatedEntity[] {
  const entity = getById(entityId)
  if (!entity) return []
  return entity.relatedIds.map(id => RELATED.find(r => r.id === id)).filter(Boolean)
}

// Aggregation
function getScore(entityId: string): number {
  const items = getByParent(entityId)
  return items.reduce((sum, i) => sum + i.score, 0) / items.length
}
```

## Validation

- [ ] Every competency question from Step 1 has a corresponding query
- [ ] Every query returns correct results for test instances
- [ ] No query requires data not captured in the model (if so → revise model)
- [ ] Performance is acceptable for expected data volumes
