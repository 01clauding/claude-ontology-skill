# Example: E-Commerce Product Catalog

Demonstrates the 7-step ontology process applied to an e-commerce product catalog domain.

## Step 1: Competency Questions

1. "What categories does a product belong to?" → `Product.categoryId: CategoryId`
2. "Can a product have variants (size/color)?" → `ProductVariant` discriminated union
3. "What's the price history?" → `PriceRecord[]` with timestamps
4. "Is a product published or draft?" → `status: ProductStatus`
5. "Who is the seller?" → `Product.sellerId: SellerId`
6. "What tags describe this product?" → `Product.tagIds: TagId[]`

## Files

- `types.ts` — TypeScript interfaces and types
- `schema.sql` — SQL CREATE TABLE statements
