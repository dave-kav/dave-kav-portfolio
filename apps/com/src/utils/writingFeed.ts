import { WritingFeed } from '../types/blog';

/**
 * Loads the post list generated at build time (see scripts/fetch-writing.mjs).
 * Throws when the file is missing or the build couldn't reach Substack.
 */
export async function fetchWritingFeed(signal?: AbortSignal): Promise<WritingFeed> {
  const response = await fetch(`${import.meta.env.BASE_URL}writing.json`, { signal });
  if (!response.ok) {
    throw new Error(`Failed to load posts (HTTP ${response.status})`);
  }
  const data = (await response.json()) as WritingFeed;
  if (!data.ok || !Array.isArray(data.posts) || data.posts.length === 0) {
    throw new Error('No posts available');
  }
  return data;
}
