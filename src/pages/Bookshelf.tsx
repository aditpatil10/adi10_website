import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import Reveal from '../components/Reveal'
import { books, categories, type Book, type BookCategory } from '../content/books'

/* How many books show per page; pagination appears only when a view exceeds this. */
const BOOKS_PER_PAGE = 6

type Filter = 'All' | BookCategory
const FILTERS: Filter[] = ['All', ...categories]

const EASE = [0.22, 1, 0.36, 1] as const

/* Pill styles shared by the category filters and the pagination controls. */
const PILL_BASE =
  'rounded-full text-sm tracking-[0.01em] transition-[background-color,border-color,color,box-shadow,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
const PILL_ACTIVE =
  'border border-transparent bg-gradient-to-r from-dawn-300 via-dawn-400 to-aura-400 font-medium text-night-950 shadow-[0_10px_30px_-12px_var(--color-aura-500)]'
const PILL_INACTIVE =
  'border border-white/[0.14] bg-white/[0.03] text-mist-300 enabled:hover:border-aura-300/40 enabled:hover:bg-aura-500/10 enabled:hover:text-mist-100'

/* Fixed-width 2:3 frame. self-start keeps a taller text column from
   stretching this flex item; children are taken out of flow so an image's
   intrinsic size cannot change the box. */
const FRAME =
  'relative aspect-[2/3] w-20 shrink-0 self-start overflow-hidden rounded-md sm:w-24'

/* Typographic stand-in for books without a cover image. */
function FallbackCover({ book }: { book: Book }) {
  return (
    <div
      role="img"
      aria-label={`Cover of ${book.title} by ${book.author}`}
      className={`${FRAME} border border-dawn-300/20 bg-night-900`}
    >
      <div className="absolute inset-0 flex flex-col justify-between px-1.5 py-2 sm:px-2 sm:py-2.5">
        {/* Soft dawn and aura glows */}
        <span
          aria-hidden
          className="absolute -top-6 -right-6 h-16 w-16 rounded-full bg-aura-500/25 blur-xl"
        />
        <span
          aria-hidden
          className="absolute -bottom-8 -left-6 h-16 w-16 rounded-full bg-dawn-400/20 blur-xl"
        />
        <span aria-hidden className="relative h-px w-5 shrink-0 bg-gradient-to-r from-dawn-300 to-aura-300" />
        <span
          aria-hidden
          className="relative font-display text-[0.64rem] leading-[1.12] font-light text-balance text-mist-100 sm:text-[0.78rem]"
        >
          {book.title}
        </span>
        <span
          aria-hidden
          className="relative shrink-0 font-display text-[0.5rem] leading-tight tracking-[0.07em] text-dawn-300/80 uppercase sm:text-[0.58rem]"
        >
          {book.author}
        </span>
      </div>
    </div>
  )
}

function Cover({ book }: { book: Book }) {
  if (!book.cover) return <FallbackCover book={book} />
  return (
    <div className={`${FRAME} bg-night-900 ring-1 ring-white/10`}>
      <img
        src={book.cover}
        alt={`Cover of ${book.title} by ${book.author}`}
        width={360}
        height={540}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-contain"
      />
    </div>
  )
}

function Bookshelf() {
  const [filter, setFilter] = useState<Filter>('All')
  const [currentPage, setCurrentPage] = useState(1)
  const reduce = useReducedMotion()

  const filtered = filter === 'All' ? books : books.filter((b) => b.category === filter)
  const totalPages = Math.max(1, Math.ceil(filtered.length / BOOKS_PER_PAGE))
  // Clamp in case the list ever shrinks beneath the current page.
  const page = Math.min(Math.max(currentPage, 1), totalPages)
  const start = (page - 1) * BOOKS_PER_PAGE
  const visible = filtered.slice(start, start + BOOKS_PER_PAGE)
  const rangeStart = filtered.length === 0 ? 0 : start + 1
  const rangeEnd = start + visible.length

  const selectFilter = (f: Filter) => {
    setFilter(f)
    setCurrentPage(1)
  }

  const goToPage = (next: number) => {
    const target = Math.min(Math.max(next, 1), totalPages)
    if (target === page) return
    setCurrentPage(target)
    const prefersReduced =
      reduce ||
      (typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
    // Scroll to the very top so the page heading stays clear of the fixed header.
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
  }

  return (
    <PageTransition>
      <section className="mx-auto max-w-5xl px-6 pt-36 pb-32 sm:pt-44">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Reading</p>
          <h1 className="page-title mt-5">
            <span className="text-aurora">Bookshelf</span>
          </h1>
          <p className="lede mt-6">
            The books that shaped how I think about mind, reality, and freedom.
            Each one left a line or two behind; these are the ones I keep
            coming back to.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            role="group"
            aria-label="Filter books by category"
            className="mt-12 flex flex-wrap gap-2.5"
          >
            {FILTERS.map((f) => {
              const active = f === filter
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectFilter(f)}
                  className={`min-h-10 px-4 ${PILL_BASE} ${active ? PILL_ACTIVE : PILL_INACTIVE}`}
                >
                  {f}
                </button>
              )
            })}
          </div>
        </Reveal>

        <p className="sr-only" aria-live="polite">
          {totalPages > 1
            ? `Showing ${rangeStart} to ${rangeEnd} of ${filtered.length} books`
            : `Showing ${filtered.length} ${filtered.length === 1 ? 'book' : 'books'}`}
          {filter === 'All' ? '' : ` in ${filter}`}
          {totalPages > 1 ? `, page ${page} of ${totalPages}` : ''}
        </p>

        <LayoutGroup>
          <motion.ul layout={!reduce} className="mt-10 grid gap-5 md:grid-cols-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((book) => (
                <motion.li
                  key={book.title}
                  layout={!reduce}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <article className="surface group flex h-full items-start gap-5 rounded-[1.25rem] p-5 transition-[transform,border-color,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-aura-300/25 hover:bg-night-900/80 sm:gap-6 sm:p-6">
                    <Cover book={book} />
                    <div className="min-w-0">
                      <p className="text-[0.7rem] tracking-[0.16em] text-aura-300 uppercase">
                        {book.category}
                      </p>
                      <h2 className="mt-2 font-display text-[1.3rem] leading-[1.2] font-light tracking-[-0.01em] text-mist-100 transition-colors duration-500 group-hover:text-dawn-300 sm:text-[1.45rem]">
                        {book.title}
                      </h2>
                      <p className="mt-1 text-sm text-mist-500">{book.author}</p>
                      <p className="mt-3 text-[0.95rem] leading-[1.7] text-mist-300">
                        {book.takeaway}
                      </p>
                    </div>
                  </article>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>

        {totalPages > 1 && (
          <nav
            aria-label="Bookshelf pagination"
            className="mt-12 flex flex-col items-center gap-4"
          >
            <ul className="flex flex-wrap items-center justify-center gap-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => goToPage(page - 1)}
                  disabled={page === 1}
                  aria-label="Previous page"
                  className={`min-h-11 px-5 ${PILL_BASE} ${PILL_INACTIVE} disabled:cursor-not-allowed disabled:opacity-40`}
                >
                  <span aria-hidden>‹ </span>Previous
                </button>
              </li>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => {
                const active = n === page
                return (
                  <li key={n}>
                    <button
                      type="button"
                      onClick={() => goToPage(n)}
                      aria-current={active ? 'page' : undefined}
                      aria-label={active ? `Page ${n}` : `Go to page ${n}`}
                      className={`min-h-11 min-w-11 px-3 tabular-nums ${PILL_BASE} ${active ? PILL_ACTIVE : PILL_INACTIVE}`}
                    >
                      {n}
                    </button>
                  </li>
                )
              })}
              <li>
                <button
                  type="button"
                  onClick={() => goToPage(page + 1)}
                  disabled={page === totalPages}
                  aria-label="Next page"
                  className={`min-h-11 px-5 ${PILL_BASE} ${PILL_INACTIVE} disabled:cursor-not-allowed disabled:opacity-40`}
                >
                  Next<span aria-hidden> ›</span>
                </button>
              </li>
            </ul>
            <p aria-hidden className="text-xs tracking-[0.12em] text-mist-500 uppercase tabular-nums">
              Showing {rangeStart}-{rangeEnd} of {filtered.length}
            </p>
          </nav>
        )}
      </section>
    </PageTransition>
  )
}

export default Bookshelf
