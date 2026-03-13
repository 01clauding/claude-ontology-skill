# Enterprise Ontology Patterns

Extended patterns from Shen Xin (2025) for enterprise AI systems.

## Digital Intelligence Triad (数智库三元组)

Every enterprise knowledge entity consists of three layers:

```
Service Layer (服务)  ← what the entity does
  ↕
Data Layer (数据)     ← what the entity knows
  ↕
Knowledge Layer (知识) ← how the entity reasons
```

### TypeScript Implementation

```typescript
// Service: API endpoints and business logic
// src/services/product-service.ts
interface ProductService {
  getById(id: ProductId): Promise<Product>
  search(query: SearchQuery): Promise<Product[]>
  calculatePrice(id: ProductId, context: PricingContext): Promise<Money>
}

// Data: Structured storage
// src/data/products.ts
interface Product {
  id: ProductId
  name: string
  categoryId: CategoryId
  // ... all Step 5 properties
}

// Knowledge: Domain rules and reasoning
// src/knowledge/pricing-rules.ts
interface PricingRule {
  condition: (product: Product, context: PricingContext) => boolean
  apply: (basePrice: Money, context: PricingContext) => Money
}

const PRICING_RULES: readonly PricingRule[] = [
  { condition: (p, ctx) => ctx.isMember, apply: (price) => applyDiscount(price, 0.1) },
  { condition: (p, ctx) => ctx.quantity >= 10, apply: (price) => applyDiscount(price, 0.15) },
]
```

## ITPAO Fractal Structure

Recursive organizational model where each level mirrors the same structure:

```
Individual → Team → Product → Architecture → Organization
     ↕          ↕        ↕           ↕              ↕
   (Each level has: goals, metrics, feedback loops, knowledge base)
```

### TypeScript Implementation

```typescript
interface OrganizationalUnit {
  id: string
  name: string
  level: 'individual' | 'team' | 'product' | 'architecture' | 'organization'
  parentId: string | null
  children: OrganizationalUnit[]  // fractal: same type at every level

  // Every level has the same capability structure
  goals: Goal[]
  metrics: Metric[]
  knowledgeBase: KnowledgeEntry[]
}
```

## Semantic Annotation

Adding machine-readable meaning to data fields for AI consumption:

```typescript
// Branded types as semantic tags
type Revenue = number & { __semantic: 'revenue'; __unit: 'CNY' }
type CustomerCount = number & { __semantic: 'customer_count' }
type ChurnRate = number & { __semantic: 'churn_rate'; __unit: 'percent' }

interface BusinessMetrics {
  /** @semantic Monthly recurring revenue in CNY */
  mrr: Revenue
  /** @semantic Total active customers */
  activeCustomers: CustomerCount
  /** @semantic Monthly churn rate as percentage */
  churnRate: ChurnRate
}

// AI can now reason about these fields semantically,
// not just by field name
```
