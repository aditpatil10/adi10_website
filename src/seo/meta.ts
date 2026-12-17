/**
 * Per-route SEO metadata, shared by the client (document.title / description
 * on navigation) and the build-time prerender in vite.config.ts, which bakes
 * the full head (canonical, Open Graph, Twitter, JSON-LD) into static HTML.
 * Keep this module free of DOM and bundler-only imports so Node can load it.
 */
import { postMeta, type PostMeta } from '../content/postMeta'

export const SITE_URL = 'https://aditpatil.com'
export const SITE_NAME = 'Adit Patil'
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`
export const OG_IMAGE_ALT =
  'Adit Patil: developer, consciousness explorer, traveler, over a night sky of stars and aurora'

const SAME_AS = [
  'https://www.instagram.com/aditpatil10/',
  'https://www.linkedin.com/in/aditpatil10/',
  'https://github.com/aditpatil10',
]

export type RouteMeta = {
  path: string // canonical path, e.g. "/writings/foo"
  title: string
  description: string
  type: 'website' | 'article'
  post?: PostMeta
  noindex?: boolean
}

const HOME: RouteMeta = {
  path: '/',
  title: 'Adit Patil · Mind & Code',
  description:
    'Adit Patil, developer and a curious explorer of meditation and consciousness. Writings and practices on the inner life.',
  type: 'website',
}

const PAGES: RouteMeta[] = [
  HOME,
  {
    path: '/about',
    title: 'About · Adit Patil',
    description:
      'A developer learning to watch his own mind: meditation as a first-person laboratory for consciousness, and travel as meditation with the eyes open.',
    type: 'website',
  },
  {
    path: '/writings',
    title: 'Writings · Adit Patil',
    description:
      'Slow, unhurried essays on meditation, consciousness, and the overlap between a contemplative life and a developer’s one.',
    type: 'website',
  },
  {
    path: '/bookshelf',
    title: 'Bookshelf · Adit Patil',
    description:
      'Books that shaped how I think about mind, reality, and freedom: consciousness, philosophy, science, and habits, each with a short takeaway.',
    type: 'website',
  },
  {
    path: '/practices',
    title: 'Practices · Adit Patil',
    description:
      'Sit for a few breaths. A guided breathing tool (coherent 5-5, box 4-4-4-4, calm 4-7-8) with soft bells and nature sounds, plus simple meditation practices.',
    type: 'website',
  },
]

export const NOT_FOUND: RouteMeta = {
  path: '/404',
  title: 'Page not found · Adit Patil',
  description: HOME.description,
  type: 'website',
  noindex: true,
}

function postRoute(p: PostMeta): RouteMeta {
  return {
    path: `/writings/${p.slug}`,
    title: `${p.title} · Adit Patil`,
    description: p.excerpt,
    type: 'article',
    post: p,
  }
}

/** Every real, indexable route (used for prerendering and the sitemap). */
export function allRoutes(): RouteMeta[] {
  return [...PAGES, ...postMeta.map(postRoute)]
}

/** Metadata for a pathname, or the 404 metadata for unknown paths. */
export function metaForPath(pathname: string): RouteMeta {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return allRoutes().find((r) => r.path === clean) ?? NOT_FOUND
}

export function canonicalUrl(path: string): string {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
}

/** JSON-LD graph: Person + WebSite everywhere, plus BlogPosting on posts. */
export function jsonLd(meta: RouteMeta): object {
  const person = {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    jobTitle: 'Software Developer',
    sameAs: SAME_AS,
  }
  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description: HOME.description,
    inLanguage: 'en',
    publisher: { '@id': person['@id'] },
  }
  const graph: object[] = [person, website]
  if (meta.post) {
    const url = canonicalUrl(meta.path)
    graph.push({
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: meta.post.title,
      description: meta.post.excerpt,
      datePublished: meta.post.date,
      dateModified: meta.post.date,
      url,
      mainEntityOfPage: url,
      image: OG_IMAGE,
      inLanguage: 'en',
      author: { '@id': person['@id'] },
      publisher: { '@id': person['@id'] },
      isPartOf: { '@id': website['@id'] },
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

const esc = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

/** The full set of <head> tags for a route, as an HTML string. */
export function headTags(meta: RouteMeta): string {
  const url = canonicalUrl(meta.path)
  const t = esc(meta.title)
  const d = esc(meta.description)
  const lines = [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    meta.noindex
      ? `<meta name="robots" content="noindex" />`
      : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:type" content="${meta.type}" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    meta.noindex ? '' : `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(OG_IMAGE_ALT)}" />`,
    meta.post
      ? `<meta property="article:published_time" content="${meta.post.date}" />`
      : '',
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${t}" />`,
    `<meta name="twitter:description" content="${d}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    `<meta name="twitter:image:alt" content="${esc(OG_IMAGE_ALT)}" />`,
    // "<" escaped so post text can never close the script element early.
    `<script type="application/ld+json">${JSON.stringify(jsonLd(meta)).replace(/</g, '\\u003c')}</script>`,
  ]
  return lines.filter(Boolean).join('\n    ')
}
