/** A post as written to public/writing.json by scripts/fetch-writing.mjs. */
export interface WritingPost {
  id: string;
  title: string;
  link: string;
  /** ISO 8601, or null when the feed date was unreadable. */
  pubDate: string | null;
  /** Plain text, already stripped of HTML at build time. */
  excerpt: string;
}

export interface WritingFeed {
  ok: boolean;
  fetchedAt: string;
  posts: WritingPost[];
}
