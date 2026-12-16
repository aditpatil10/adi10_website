import { useEffect } from 'react'
import { canonicalUrl, metaForPath } from '../seo/meta'

/**
 * Keep document.title and the meta description in sync on client-side
 * navigation. The full head (canonical, OG, JSON-LD) is baked into each
 * prerendered HTML file at build time; crawlers read that.
 */
export function useRouteMeta(pathname: string) {
  useEffect(() => {
    const meta = metaForPath(pathname)
    document.title = meta.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', meta.description)
    // Keep the canonical honest after in-app navigation (JS-rendering crawlers).
    if (!meta.noindex)
      document
        .querySelector('link[rel="canonical"]')
        ?.setAttribute('href', canonicalUrl(meta.path))
  }, [pathname])
}
