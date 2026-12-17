import { lazy, Suspense, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import Background from './components/Background'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import RouteFallback from './components/RouteFallback'
import { useRouteMeta } from './lib/useRouteMeta'
import Home from './pages/Home'

// Non-home routes are split into their own chunks so the landing page never
// downloads react-markdown, the breathing tool, or the travel gallery.
const loadAbout = () => import('./pages/About')
const loadWritings = () => import('./pages/Writings')
const loadWritingPost = () => import('./pages/WritingPost')
const loadBookshelf = () => import('./pages/Bookshelf')
const loadPractices = () => import('./pages/Practices')
const loadNotFound = () => import('./pages/NotFound')
const About = lazy(loadAbout)
const Writings = lazy(loadWritings)
const WritingPost = lazy(loadWritingPost)
const Bookshelf = lazy(loadBookshelf)
const Practices = lazy(loadPractices)
const NotFound = lazy(loadNotFound)

/* Warm the other route chunks once the page is idle, so navigation is instant. */
function prefetchRoutes() {
  for (const load of [loadAbout, loadWritings, loadWritingPost, loadBookshelf, loadPractices, loadNotFound])
    void load().catch(() => {})
}

/* Brief intro only on the first visit of a browser session. */
const LOADER_KEY = 'intro-seen'
function shouldShowLoader(): boolean {
  try {
    if (window.sessionStorage.getItem(LOADER_KEY)) return false
    window.sessionStorage.setItem(LOADER_KEY, '1')
  } catch {
    /* storage unavailable: still show it, it is brief */
  }
  return true
}
const LOADER_MS = 450

function App() {
  const location = useLocation()
  const [loading, setLoading] = useState(shouldShowLoader)
  useRouteMeta(location.pathname)

  useEffect(() => {
    // The app renders underneath immediately; the intro is a short,
    // non-blocking overlay that never waits on network or window load.
    if (!loading) return
    const id = window.setTimeout(() => setLoading(false), LOADER_MS)
    return () => window.clearTimeout(id)
    // Runs once on mount only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const idle = (cb: () => void) => {
      if (typeof window.requestIdleCallback === 'function')
        window.requestIdleCallback(cb, { timeout: 4000 })
      else window.setTimeout(cb, 2500)
    }
    const start = () => idle(prefetchRoutes)
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => window.removeEventListener('load', start)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col overflow-x-clip">
        <a
          href="#main"
          className="skip-link"
          onClick={(e) => {
            // Move focus without touching the router's URL.
            e.preventDefault()
            document.getElementById('main')?.focus()
          }}
        >
          Skip to content
        </a>
        <AnimatePresence>{loading && <Loader />}</AnimatePresence>
        <Background />
        <ScrollToTop />
        <Nav />

        <main
          id="main"
          tabIndex={-1}
          className="relative z-10 flex-1 focus:outline-none"
        >
          <AnimatePresence mode="wait">
            <Suspense key={location.pathname} fallback={<RouteFallback />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/writings" element={<Writings />} />
              <Route path="/writings/:slug" element={<WritingPost />} />
              <Route path="/bookshelf" element={<Bookshelf />} />
              <Route path="/practices" element={<Practices />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            </Suspense>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
