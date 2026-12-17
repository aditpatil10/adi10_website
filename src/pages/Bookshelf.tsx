import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import Reveal from '../components/Reveal'
import { books, categories, type Book, type BookCategory } from '../content/books'

type Filter = 'All' | BookCategory
const FILTERS: Filter[] = ['All', ...categories]

const EASE = [0.22, 1, 0.36, 1] as const

/* Shared 2:3 frame so covers of slightly different ratios look uniform. */
const FRAME =
  'relative aspect-[2/3] w-[5.5rem] shrink-0 overflow-hidden rounded-md sm:w-28'

/* Typographic stand-in for books without a cover image. */
function FallbackCover({ book }: { book: Book }) {
  return (
    <div
      role="img"
      aria-label={`Cover of ${book.title} by ${book.author}`}
      className={`${FRAME} flex flex-col justify-between border border-dawn-300/20 bg-night-900 p-2.5 sm:p-3`}
    >
      {/* Soft dawn and aura glows */}
      <span
        aria-hidden
        className="absolute -top-6 -right-6 h-16 w-16 rounded-full bg-aura-500/25 blur-xl"
      />
      <span
        aria-hidden
        className="absolute -bottom-8 -left-6 h-16 w-16 rounded-full bg-dawn-400/20 blur-xl"
      />
      <span aria-hidden className="relative h-px w-6 bg-gradient-to-r from-dawn-300 to-aura-300" />
      <span
        aria-hidden
        className="relative font-display text-[0.95rem] leading-[1.15] font-light text-mist-100 sm:text-[1.05rem]"
      >
        {book.title}
      </span>
      <span
        aria-hidden
        className="relative font-display text-[0.6rem] tracking-[0.08em] text-dawn-300/80 uppercase sm:text-[0.65rem]"
      >
        {book.author}
      </span>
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
        className="h-full w-full object-cover"
      />
    </div>
  )
}

function Bookshelf() {
  const [filter, setFilter] = useState<Filter>('All')
  const reduce = useReducedMotion()
  const visible = filter === 'All' ? books : books.filter((b) => b.category === filter)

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
                  onClick={() => setFilter(f)}
                  className={`min-h-10 rounded-full px-4 text-sm tracking-[0.01em] transition-[background-color,border-color,color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active
                      ? 'border border-transparent bg-gradient-to-r from-dawn-300 via-dawn-400 to-aura-400 font-medium text-night-950 shadow-[0_10px_30px_-12px_var(--color-aura-500)]'
                      : 'border border-white/[0.14] bg-white/[0.03] text-mist-300 hover:border-aura-300/40 hover:bg-aura-500/10 hover:text-mist-100'
                  }`}
                >
                  {f}
                </button>
              )
            })}
          </div>
        </Reveal>

        <p className="sr-only" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? 'book' : 'books'}
          {filter === 'All' ? '' : ` in ${filter}`}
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
                  <article className="surface group flex h-full gap-5 rounded-[1.25rem] p-5 transition-[transform,border-color,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-aura-300/25 hover:bg-night-900/80 sm:gap-6 sm:p-6">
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
      </section>
    </PageTransition>
  )
}

export default Bookshelf
