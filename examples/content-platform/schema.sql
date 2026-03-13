-- Content Platform — SQL Schema (aligned with types.ts)

CREATE TABLE users (
  id TEXT PRIMARY KEY,
  username TEXT NOT NULL UNIQUE CHECK(length(username) <= 50),
  display_name TEXT NOT NULL CHECK(length(display_name) <= 100),
  role TEXT NOT NULL DEFAULT 'member' CHECK(role IN ('guest', 'member', 'moderator', 'admin')),
  bio TEXT,
  avatar_url TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE communities (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK(length(name) <= 100),
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  member_count INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE tags (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK(length(name) <= 50),
  slug TEXT NOT NULL UNIQUE,
  post_count INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE content (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK(kind IN ('post', 'moment', 'draft')),
  title TEXT,
  body TEXT,
  excerpt TEXT,
  media_url TEXT,
  caption TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft', 'review', 'published', 'archived', 'deleted')),
  mode TEXT NOT NULL DEFAULT 'human' CHECK(mode IN ('human', 'ai', 'collaborative')),
  author_id TEXT NOT NULL REFERENCES users(id),
  community_id TEXT REFERENCES communities(id),
  view_count INTEGER NOT NULL DEFAULT 0,
  like_count INTEGER NOT NULL DEFAULT 0,
  comment_count INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  published_at TEXT
);

CREATE TABLE content_tags (
  content_id TEXT NOT NULL REFERENCES content(id) ON DELETE CASCADE,
  tag_id TEXT NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (content_id, tag_id)
);

CREATE TABLE comments (
  id TEXT PRIMARY KEY,
  body TEXT NOT NULL CHECK(length(body) <= 5000),
  author_id TEXT NOT NULL REFERENCES users(id),
  post_id TEXT NOT NULL REFERENCES content(id) ON DELETE CASCADE,
  parent_id TEXT REFERENCES comments(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX idx_content_author ON content(author_id);
CREATE INDEX idx_content_community ON content(community_id);
CREATE INDEX idx_content_status ON content(status);
CREATE INDEX idx_comments_post ON comments(post_id);
