import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { NavLink, Link, useLocation } from 'react-router-dom'

const links = [
  { to: '/about', label: 'About' },
  { to: '/writings', label: 'Writings' },
  { to: '/bookshelf', label: 'Bookshelf' },
  { to: '/practices', label: 'Practices' },
]

const EASE = [0.22, 1, 0.36, 1] as const

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on Escape and hand focus back to the toggle.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Close the mobile menu after any navigation (incl. back/forward).
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  const solid = scrolled || open

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE }}
      className="fixed inset-x-0 top-0 z-50"
    >
      {/* Backing glass fades in on scroll (opacity only, no layout change). */}
      <div
        aria-hidden
        className={`absolute inset-0 border-b border-white/[0.06] ${open ? 'bg-night-950/95' : 'bg-night-950/75'} backdrop-blur-xl transition-opacity duration-500 ${
          solid ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <nav
        aria-label="Primary"
        className="relative mx-auto flex h-16 max-w-5xl items-center justify-between px-6 sm:h-[4.5rem]"
      >
        <Link
          to="/"
          className="group -mx-1 rounded-md px-1 font-nav text-[1.45rem] leading-none font-semibold tracking-[0.16em] text-mist-100 uppercase sm:text-2xl"
        >
          <span className="bg-gradient-to-r from-dawn-300 to-aura-300 bg-clip-text text-transparent">
            Adit
          </span>
          <span className="text-mist-300 transition-colors duration-300 group-hover:text-mist-100">
            {' '}
            Patil
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `group relative block rounded-full px-3 py-2 font-nav text-base font-semibold tracking-[0.16em] uppercase lg:px-4 lg:text-[1.05rem] lg:tracking-[0.2em] transition-colors duration-300 ${
                    isActive
                      ? 'text-mist-100'
                      : 'text-mist-300 hover:text-mist-100'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    {isActive ? (
                      /* Active underline slides between links (shared layoutId) */
                      <motion.span
                        aria-hidden
                        layoutId="nav-active-pill"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 380, damping: 34 }
                        }
                        className="pointer-events-none absolute inset-x-3 bottom-1 h-px bg-gradient-to-r from-dawn-400 to-aura-400 lg:inset-x-4"
                      />
                    ) : (
                      /* Hover underline grows from the center */
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-x-3 bottom-1 h-px origin-center scale-x-0 bg-gradient-to-r from-dawn-400 to-aura-400 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 lg:inset-x-4"
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile toggle: 44px tap target */}
        <button
          ref={toggleRef}
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          className="-mr-2.5 flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-full md:hidden"
        >
          <span
            className={`h-px w-6 bg-mist-100 transition-transform duration-300 ${open ? 'translate-y-[7px] rotate-45' : ''}`}
          />
          <span
            className={`h-px w-6 bg-mist-100 transition-opacity duration-300 ${open ? 'opacity-0' : ''}`}
          />
          <span
            className={`h-px w-6 bg-mist-100 transition-transform duration-300 ${open ? '-translate-y-[7px] -rotate-45' : ''}`}
          />
        </button>
      </nav>

      {/* Mobile menu: inert (unfocusable, hidden from AT) while closed */}
      <motion.div
        id="mobile-menu"
        inert={!open}
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="relative overflow-hidden md:hidden"
      >
        <ul className="px-6 pt-1 pb-5">
          {links.map((l, i) => (
            <motion.li
              key={l.to}
              initial={false}
              animate={{ opacity: open ? 1 : 0, y: open ? 0 : -6 }}
              transition={{ duration: 0.4, delay: open ? 0.05 + i * 0.05 : 0, ease: EASE }}
              className="border-t border-white/[0.06] first:border-t-0"
            >
              <NavLink
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-12 items-center justify-between font-nav text-xl font-semibold tracking-[0.2em] uppercase transition-colors ${
                    isActive ? 'text-mist-100' : 'text-mist-300 hover:text-mist-100'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    <span
                      aria-hidden
                      className={`h-1.5 w-1.5 rounded-full bg-gradient-to-br from-dawn-300 to-aura-400 transition-opacity ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </motion.header>
  )
}

export default Nav
