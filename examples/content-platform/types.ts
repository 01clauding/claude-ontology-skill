/**
 * Content Platform (CMS/Blog) — Ontology-Driven Domain Model
 *
 * Demonstrates discriminated unions for content types,
 * role-based access via union literals, and temporal modeling.
 */

// ─── Branded IDs ─────────────────────────────────────────

type UserId = string & { __brand: 'UserId' }
type PostId = string & { __brand: 'PostId' }
type CommentId = string & { __brand: 'CommentId' }
type CommunityId = string & { __brand: 'CommunityId' }
type TagId = string & { __brand: 'TagId' }

// ─── Enumerations ────────────────────────────────────────

/** Content authorship mode (disjoint) */
type PostMode = 'human' | 'ai' | 'collaborative'

/** User role (disjoint, ordered by privilege) */
type UserRole = 'guest' | 'member' | 'moderator' | 'admin'

/** Content status lifecycle */
type ContentStatus = 'draft' | 'review' | 'published' | 'archived' | 'deleted'

// ─── Core Entities ───────────────────────────────────────

interface User {
  id: UserId
  username: string
  displayName: string
  role: UserRole
  bio?: string
  avatarUrl?: string
  createdAt: string
}

/**
 * Content — discriminated union (Step 4)
 *
 * Post, Moment, and Draft are mutually exclusive content types.
 * Each has different required fields but shares identity + metadata.
 */
type Content = Post | Moment | Draft

interface Post {
  kind: 'post'
  id: PostId
  title: string
  body: string              // rich text (HTML or Markdown)
  excerpt?: string
  status: ContentStatus
  mode: PostMode
  // Extrinsic
  authorId: UserId
  communityId: CommunityId
  tagIds: TagId[]
  // Metadata
  viewCount: number
  likeCount: number
  commentCount: number
  createdAt: string
  updatedAt: string
  publishedAt?: string
}

interface Moment {
  kind: 'moment'
  id: PostId
  mediaUrl: string
  caption?: string
  status: ContentStatus
  mode: PostMode
  authorId: UserId
  communityId: CommunityId
  likeCount: number
  createdAt: string
}

interface Draft {
  kind: 'draft'
  id: PostId
  title: string
  body: string
  status: 'draft' | 'review'   // drafts can only be draft or review
  mode: PostMode
  authorId: UserId
  communityId?: CommunityId    // may not have community yet
  createdAt: string
  updatedAt: string
}

/** Comment — flat structure with optional parent for threading */
interface Comment {
  id: CommentId
  body: string
  authorId: UserId
  postId: PostId
  parentId: CommentId | null   // null = top-level, else reply
  createdAt: string
  updatedAt: string
}

interface Community {
  id: CommunityId
  name: string
  slug: string
  description: string
  memberCount: number
  createdAt: string
}

interface Tag {
  id: TagId
  name: string
  slug: string
  postCount: number
}

// ─── Instances (Step 7) ──────────────────────────────────

const SAMPLE_CONTENT: readonly Content[] = [
  {
    kind: 'post',
    id: 'post-001' as PostId,
    title: 'Getting Started with Ontology Engineering',
    body: '<p>An introduction to Stanford Ontology 101...</p>',
    excerpt: 'Learn the 7-step process for systematic domain modeling.',
    status: 'published',
    mode: 'human',
    authorId: 'user-001' as UserId,
    communityId: 'comm-tech' as CommunityId,
    tagIds: ['tag-ontology' as TagId, 'tag-typescript' as TagId],
    viewCount: 1234,
    likeCount: 89,
    commentCount: 12,
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-01-15T10:00:00Z',
    publishedAt: '2025-01-15T12:00:00Z',
  },
  {
    kind: 'moment',
    id: 'post-002' as PostId,
    mediaUrl: '/images/whiteboard-session.jpg',
    caption: 'Domain modeling whiteboard session',
    status: 'published',
    mode: 'human',
    authorId: 'user-002' as UserId,
    communityId: 'comm-tech' as CommunityId,
    likeCount: 45,
    createdAt: '2025-01-16T14:30:00Z',
  },
  {
    kind: 'draft',
    id: 'post-003' as PostId,
    title: 'Advanced Ontology Patterns',
    body: 'Work in progress...',
    status: 'draft',
    mode: 'collaborative',
    authorId: 'user-001' as UserId,
    createdAt: '2025-01-17T09:00:00Z',
    updatedAt: '2025-01-17T11:00:00Z',
  },
] satisfies readonly Content[]

export type { Content, Post, Moment, Draft, User, Comment, Community, Tag, PostMode, UserRole, ContentStatus }
export { SAMPLE_CONTENT }
