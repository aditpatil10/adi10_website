import stillness from './posts/stillness-between-thoughts.md?raw'
import consciousness from './posts/consciousness-and-code.md?raw'
import { postMeta, type PostMeta } from './postMeta'

export { formatDate } from './postMeta'

export type Post = PostMeta & { content: string }

/* Markdown bodies, keyed by slug. Metadata lives in postMeta.ts. */
const bodies: Record<string, string> = {
  'consciousness-and-code': consciousness,
  'stillness-between-thoughts': stillness,
}

export const posts: Post[] = postMeta.map((m) => ({
  ...m,
  content: bodies[m.slug] ?? '',
}))

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug)
}
