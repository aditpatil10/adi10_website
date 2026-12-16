/**
 * Post metadata only (no markdown bodies), so it can be shared by the app and
 * by the build-time prerender step in vite.config.ts.
 */
export type PostMeta = {
  slug: string
  title: string
  date: string // ISO calendar date, YYYY-MM-DD
  readingTime: string
  excerpt: string
}

export const postMeta: PostMeta[] = [
  {
    slug: 'consciousness-and-code',
    title: 'Consciousness & Code',
    date: '2026-06-20',
    readingTime: '3 min',
    excerpt:
      'I spend my days building systems out of logic, and my mornings dissolving the one who builds them. Lately I suspect they are the same inquiry.',
  },
  {
    slug: 'stillness-between-thoughts',
    title: 'The Stillness Between Thoughts',
    date: '2026-06-08',
    readingTime: '2 min',
    excerpt:
      'There is a gap between two thoughts. Meditation, at its simplest, is the slow art of lingering in that gap.',
  },
]

/**
 * Format a YYYY-MM-DD date for display. `new Date('2026-06-20')` is UTC
 * midnight, which renders as the previous day west of UTC, so format in UTC.
 */
export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}
