# Design Decision Trees

Five decision trees for common domain modeling choices.

## 1. Union vs Extends vs Composition

```
Are the variants mutually exclusive?
├── YES → Discriminated union
│         type Content = Post | Moment | Draft
│         Pro: Exhaustive switch, clear intent
│         Con: More boilerplate per variant
│
└── NO  → Do they share >50% of fields?
    ├── YES → Interface extension
    │         interface Post extends BaseEntity { title: string }
    │         Pro: DRY, clear hierarchy
    │         Con: Deep hierarchies become rigid
    │
    └── NO  → Intersection composition
              type Post = Identity & Timestamps & Authored & { title: string }
              Pro: Flexible, mix-and-match
              Con: Less discoverable, no natural hierarchy
```

## 2. Enum vs String Literal vs Const Object

```
Does each value need associated data (name, icon, config)?
├── YES → Const object array
│         const STATUSES = [
│           { id: 'draft', label: 'Draft', icon: '📝', color: 'gray' },
│           { id: 'published', label: 'Published', icon: '✅', color: 'green' },
│         ] as const
│         type StatusId = typeof STATUSES[number]['id']
│
└── NO  → Are all values known at compile time?
    ├── YES → String literal union
    │         type Status = 'draft' | 'published' | 'archived'
    │         Pro: Simple, exhaustive checking
    │
    └── NO  → Branded string type
              type StatusId = string & { __brand: 'StatusId' }
              Use when values come from database / external system
```

## 3. Intrinsic vs Extrinsic Property

```
Does the property make sense without any other entity?
├── YES → Intrinsic — put directly on interface
│         interface Post {
│           title: string      // Post's own title
│           status: Status     // Post's own status
│         }
│
└── NO  → It's a relationship (extrinsic)
    → References a single entity?
    ├── YES → Foreign key field
    │         authorId: UserId      // one author
    │         categoryId: CategoryId // one category
    │
    └── NO  → Array or junction
              tagIds: TagId[]       // many tags
              // or junction table in SQL
```

## 4. Optional vs Required vs Default

```
Must every instance have this value?
├── YES → Required field
│         title: string          // every post has a title
│
└── NO  → Is there a sensible default?
    ├── YES → Required with default
    │         status: Status = 'draft'  // Zod: .default('draft')
    │         // SQL: DEFAULT 'draft'
    │
    └── NO  → Is it meaningful to omit?
        ├── YES → Optional field
        │         bio?: string           // not all users have bios
        │         publishedAt?: string   // drafts don't have this
        │
        └── NO  → Nullable
                  parentId: string | null  // null = root node
```

## 5. Single Table vs Separate Tables (SQL)

```
Are the entities in a discriminated union?
├── YES → Do variants share >70% of columns?
│   ├── YES → Single table with kind discriminator
│   │         CREATE TABLE content (kind TEXT, title TEXT, media_url TEXT, ...)
│   │         Pro: Simple JOINs, one index
│   │         Con: Many nullable columns
│   │
│   └── NO  → Separate tables per variant
│             CREATE TABLE posts (title TEXT NOT NULL, ...)
│             CREATE TABLE moments (media_url TEXT NOT NULL, ...)
│             Pro: No nulls, tight constraints
│             Con: UNION queries needed
│
└── NO  → Standard separate tables with foreign keys
```
