import { topics, topicBySlug } from '../data/topics';

/** Return the display title for a topic slug, falling back to the slug. */
export function topicTitle(slug: string): string {
  return topicBySlug(slug)?.title ?? slug;
}

/** Return the configured accent for a topic slug, with a safe fallback. */
export function accentOf(slug: string): string {
  return topicBySlug(slug)?.accent ?? 'green';
}

export { topics, topicBySlug };
