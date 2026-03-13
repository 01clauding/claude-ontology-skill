/**
 * E-Commerce Product Catalog — Ontology-Driven Domain Model
 *
 * Designed using Stanford's 7-step Ontology 101 methodology.
 * See README.md for competency questions and design rationale.
 */

// ─── Branded IDs (Gruber: Clarity) ───────────────────────

type ProductId = string & { __brand: 'ProductId' }
type CategoryId = string & { __brand: 'CategoryId' }
type SellerId = string & { __brand: 'SellerId' }
type TagId = string & { __brand: 'TagId' }
type VariantId = string & { __brand: 'VariantId' }

// ─── Enumerations (Step 3 → Step 4) ─────────────────────

/** Product lifecycle status (disjoint, exhaustive) */
type ProductStatus = 'draft' | 'published' | 'archived' | 'deleted'

/** Currency (Gruber: Minimal Encoding Bias — use strings, not numbers) */
type Currency = 'USD' | 'EUR' | 'CNY' | 'GBP'

// ─── Value Objects ───────────────────────────────────────

/** Money — always stored with currency (Gruber: Coherence) */
interface Money {
  amount: number    // in smallest unit (cents)
  currency: Currency
}

/** Price record with temporal validity */
interface PriceRecord {
  price: Money
  validFrom: string   // ISO8601
  validTo?: string    // ISO8601, null = current
}

// ─── Core Entities (Step 4: Class Hierarchy) ─────────────

/** Base entity with shared identity and timestamps */
interface BaseEntity {
  createdAt: string   // ISO8601
  updatedAt: string   // ISO8601
}

/**
 * Product — discriminated union for different product types
 * (Step 4: disjoint siblings → discriminated union)
 */
type Product = SimpleProduct | VariableProduct | BundleProduct

interface SimpleProduct extends BaseEntity {
  kind: 'simple'
  id: ProductId
  name: string
  description: string
  status: ProductStatus
  price: Money
  priceHistory: PriceRecord[]
  // Extrinsic (Step 5)
  sellerId: SellerId
  categoryId: CategoryId
  tagIds: TagId[]
}

interface VariableProduct extends BaseEntity {
  kind: 'variable'
  id: ProductId
  name: string
  description: string
  status: ProductStatus
  basePrice: Money
  variants: ProductVariant[]
  priceHistory: PriceRecord[]
  sellerId: SellerId
  categoryId: CategoryId
  tagIds: TagId[]
}

interface BundleProduct extends BaseEntity {
  kind: 'bundle'
  id: ProductId
  name: string
  description: string
  status: ProductStatus
  bundlePrice: Money
  itemIds: ProductId[]    // references to SimpleProduct
  discount: number        // percentage off sum of individual prices
  sellerId: SellerId
  categoryId: CategoryId
  tagIds: TagId[]
}

/** Variant for variable products (size, color, etc.) */
interface ProductVariant {
  id: VariantId
  sku: string
  attributes: Record<string, string>   // { size: 'M', color: 'red' }
  price: Money
  stock: number
}

// ─── Supporting Entities ─────────────────────────────────

/** Category — recursive hierarchy (Step 4: transitive relation) */
interface Category {
  id: CategoryId
  name: string
  parentId: CategoryId | null   // null = root category
  slug: string
}

interface Tag {
  id: TagId
  name: string
  slug: string
}

interface Seller {
  id: SellerId
  name: string
  verified: boolean
}

// ─── Instances (Step 7: Validate the model) ──────────────

const CATEGORIES: readonly Category[] = [
  { id: 'cat-electronics' as CategoryId, name: 'Electronics', parentId: null, slug: 'electronics' },
  { id: 'cat-phones' as CategoryId, name: 'Phones', parentId: 'cat-electronics' as CategoryId, slug: 'phones' },
  { id: 'cat-laptops' as CategoryId, name: 'Laptops', parentId: 'cat-electronics' as CategoryId, slug: 'laptops' },
] satisfies readonly Category[]

const SAMPLE_PRODUCTS: readonly Product[] = [
  {
    kind: 'simple',
    id: 'prod-001' as ProductId,
    name: 'USB-C Cable',
    description: 'High-quality braided USB-C cable, 2m',
    status: 'published',
    price: { amount: 1299, currency: 'USD' },
    priceHistory: [{ price: { amount: 1499, currency: 'USD' }, validFrom: '2025-01-01', validTo: '2025-06-01' }],
    sellerId: 'seller-001' as SellerId,
    categoryId: 'cat-electronics' as CategoryId,
    tagIds: ['tag-usb' as TagId, 'tag-cable' as TagId],
    createdAt: '2025-01-15T00:00:00Z',
    updatedAt: '2025-06-01T00:00:00Z',
  },
  {
    kind: 'variable',
    id: 'prod-002' as ProductId,
    name: 'Cotton T-Shirt',
    description: 'Organic cotton t-shirt, multiple sizes and colors',
    status: 'published',
    basePrice: { amount: 2499, currency: 'USD' },
    variants: [
      { id: 'var-001' as VariantId, sku: 'TSH-S-RED', attributes: { size: 'S', color: 'Red' }, price: { amount: 2499, currency: 'USD' }, stock: 50 },
      { id: 'var-002' as VariantId, sku: 'TSH-M-RED', attributes: { size: 'M', color: 'Red' }, price: { amount: 2499, currency: 'USD' }, stock: 100 },
      { id: 'var-003' as VariantId, sku: 'TSH-L-BLU', attributes: { size: 'L', color: 'Blue' }, price: { amount: 2699, currency: 'USD' }, stock: 30 },
    ],
    priceHistory: [],
    sellerId: 'seller-002' as SellerId,
    categoryId: 'cat-electronics' as CategoryId,  // would be 'cat-apparel' in real system
    tagIds: [],
    createdAt: '2025-03-01T00:00:00Z',
    updatedAt: '2025-03-01T00:00:00Z',
  },
] satisfies readonly Product[]

export type { Product, SimpleProduct, VariableProduct, BundleProduct, Category, Tag, Seller, ProductVariant, Money, PriceRecord, ProductStatus, Currency, ProductId, CategoryId, SellerId, TagId, VariantId }
export { CATEGORIES, SAMPLE_PRODUCTS }
