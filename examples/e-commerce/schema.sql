-- E-Commerce Product Catalog — SQL Schema
-- Designed using Ontology 101 Step 6 (Three-Layer Constraints)
-- Aligned with types.ts TypeScript definitions

CREATE TABLE categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK(length(name) <= 200),
  parent_id TEXT REFERENCES categories(id),
  slug TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE sellers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK(length(name) <= 200),
  verified INTEGER NOT NULL DEFAULT 0,  -- boolean: 0/1
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE tags (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK(length(name) <= 100),
  slug TEXT NOT NULL UNIQUE
);

CREATE TABLE products (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK(kind IN ('simple', 'variable', 'bundle')),
  name TEXT NOT NULL CHECK(length(name) <= 500),
  description TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft', 'published', 'archived', 'deleted')),
  -- Price (stored as smallest unit)
  price_amount INTEGER,           -- null for variable products
  price_currency TEXT CHECK(price_currency IN ('USD', 'EUR', 'CNY', 'GBP')),
  -- Bundle specific
  discount_percent REAL CHECK(discount_percent >= 0 AND discount_percent <= 100),
  -- Relationships
  seller_id TEXT NOT NULL REFERENCES sellers(id),
  category_id TEXT NOT NULL REFERENCES categories(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE product_variants (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  sku TEXT NOT NULL UNIQUE,
  attributes_json TEXT NOT NULL DEFAULT '{}',  -- JSON: { size: 'M', color: 'red' }
  price_amount INTEGER NOT NULL,
  price_currency TEXT NOT NULL CHECK(price_currency IN ('USD', 'EUR', 'CNY', 'GBP')),
  stock INTEGER NOT NULL DEFAULT 0 CHECK(stock >= 0),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE product_tags (
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  tag_id TEXT NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (product_id, tag_id)
);

CREATE TABLE price_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  price_amount INTEGER NOT NULL,
  price_currency TEXT NOT NULL CHECK(price_currency IN ('USD', 'EUR', 'CNY', 'GBP')),
  valid_from TEXT NOT NULL,
  valid_to TEXT,  -- null = current price
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE bundle_items (
  bundle_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  item_id TEXT NOT NULL REFERENCES products(id),
  PRIMARY KEY (bundle_id, item_id)
);

-- Indexes for common queries (from competency questions)
CREATE INDEX idx_products_seller ON products(seller_id);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_status ON products(status);
CREATE INDEX idx_variants_product ON product_variants(product_id);
CREATE INDEX idx_price_history_product ON price_history(product_id);
