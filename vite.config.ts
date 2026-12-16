import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import {
  NOT_FOUND,
  allRoutes,
  canonicalUrl,
  headTags,
  metaForPath,
} from './src/seo/meta'

const DIST = resolve(__dirname, 'dist')
const HEAD_MARKER = '<!--app-head-->'
const HEAD_START = '<!--seo:start-->'
const HEAD_END = '<!--seo:end-->'

/** Wrap a route's head tags in markers so the build can swap them per route. */
const headBlock = (pathname: string) =>
  `${HEAD_START}\n    ${headTags(metaForPath(pathname))}\n    ${HEAD_END}`

/** Replace the (home) SEO block of the built index.html with another route's. */
function withHead(html: string, tags: string): string {
  const start = html.indexOf(HEAD_START)
  const end = html.indexOf(HEAD_END)
  if (start < 0 || end < 0) throw new Error('SEO head markers missing from index.html')
  return `${html.slice(0, start)}${HEAD_START}\n    ${tags}\n    ${html.slice(end)}`
}

function writeDist(rel: string, contents: string) {
  const file = resolve(DIST, rel)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, contents)
}

/**
 * Injects the home page head (title, description, canonical, Open Graph,
 * Twitter, JSON-LD) into index.html, in dev and build alike.
 */
function seoHead(): Plugin {
  return {
    name: 'seo-head',
    transformIndexHtml(html) {
      return html.replace(HEAD_MARKER, headBlock('/'))
    },
  }
}

/**
 * GitHub Pages has no server-side routing. Copying index.html to 404.html lets
 * unknown deep links be served the SPA, which then routes client-side (and
 * shows the NotFound view). The 404 copy carries noindex metadata.
 */
function spaFallback(): Plugin {
  return {
    name: 'spa-404-fallback',
    apply: 'build',
    closeBundle() {
      const index = readFileSync(resolve(DIST, 'index.html'), 'utf8')
      writeDist('404.html', withHead(index, headTags(NOT_FOUND)))
    },
  }
}

/**
 * Prerender a static HTML entry per real route so GitHub Pages answers 200
 * with route-specific metadata: both `/about.html` (served for `/about`
 * without a redirect) and `/about/index.html` (served for `/about/`). Also
 * writes sitemap.xml. The app shell itself is unchanged; React renders on load.
 */
function staticRoutes(): Plugin {
  return {
    name: 'static-routes',
    apply: 'build',
    closeBundle() {
      const index = readFileSync(resolve(DIST, 'index.html'), 'utf8')
      const routes = allRoutes()

      for (const route of routes) {
        if (route.path === '/') continue
        const html = withHead(index, headTags(route))
        const rel = route.path.slice(1)
        writeDist(`${rel}.html`, html)
        writeDist(`${rel}/index.html`, html)
      }

      // lastmod only where it is meaningful (post publish dates).
      const urls = routes
        .map((r) => {
          const lastmod = r.post ? `\n    <lastmod>${r.post.date}</lastmod>` : ''
          return `  <url>\n    <loc>${canonicalUrl(r.path)}</loc>${lastmod}\n  </url>`
        })
        .join('\n')
      writeDist(
        'sitemap.xml',
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // Served from the custom domain https://aditpatil.com/ (CNAME), so root base.
  base: '/',
  plugins: [react(), tailwindcss(), seoHead(), spaFallback(), staticRoutes()],
  build: {
    rolldownOptions: {
      output: {
        // Long-lived vendor chunks: they change far less often than app code.
        codeSplitting: {
          groups: [
            {
              name: 'react',
              test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler|cookie|set-cookie-parser)[\\/]/,
            },
            { name: 'motion', test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/ },
          ],
        },
      },
    },
  },
})
