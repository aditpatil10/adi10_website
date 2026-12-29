import { createPortal } from 'react-dom'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import { getPost, formatDate } from '../content/posts'
import NotFound from './NotFound'

/* Scroll-linked reading progress hairline. Portaled to <body> so it escapes
   <main>'s z-10 stacking context and PageTransition's transform (which would
   otherwise become the containing block for this fixed element), keeping it
   pinned to the very top of the viewport above the fixed z-50 nav. */
function ReadingProgress() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return createPortal(
    <motion.div
      aria-hidden
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-dawn-400 via-aura-400 to-sky-soft"
    />,
    document.body,
  )
}

function WritingPost() {
  const { slug } = useParams()
  const post = slug ? getPost(slug) : undefined

  // Unknown slug: show the real 404 view rather than a normal-looking page.
  if (!post) return <NotFound />

  return (
    <PageTransition>
      <ReadingProgress />
      <article className="mx-auto max-w-[42rem] px-6 pt-36 pb-32 sm:pt-44">
        <Link
          to="/writings"
          className="inline-flex min-h-11 items-center rounded-sm text-sm text-mist-500 transition-colors hover:text-mist-100"
        >
          ← Writings
        </Link>

        <header className="mt-6 border-b border-white/[0.07] pb-10">
          <div className="flex items-center gap-3 text-xs tracking-[0.08em] text-mist-500">
            <span>{formatDate(post.date)}</span>
            <span className="h-1 w-1 rounded-full bg-mist-500" />
            <span>{post.readingTime}</span>
          </div>
          <h1 className="page-title mt-4">
            {post.title}
          </h1>
        </header>

        <div
          className="mt-10 space-y-6 text-[1.0625rem] leading-[1.85] text-mist-300 sm:text-[1.125rem]
            [&_a]:text-aura-300 [&_a]:underline [&_a]:decoration-aura-300/40 [&_a]:underline-offset-4 hover:[&_a]:decoration-aura-300
            [&_blockquote]:my-10 [&_blockquote]:border-l-2 [&_blockquote]:border-dawn-400/50 [&_blockquote]:pl-6 [&_blockquote]:font-display [&_blockquote]:text-[1.35rem] [&_blockquote]:leading-snug [&_blockquote]:font-light [&_blockquote]:text-mist-100 [&_blockquote]:italic
            [&_h2]:mt-14 [&_h2]:mb-2 [&_h2]:font-display [&_h2]:text-[1.7rem] [&_h2]:leading-tight [&_h2]:font-light [&_h2]:tracking-[-0.01em] [&_h2]:text-mist-100
            [&_hr]:my-12 [&_hr]:border-white/[0.08]
            [&_li]:ml-1 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6
            [&_strong]:font-medium [&_strong]:text-mist-100
            [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6"
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>
      </article>
    </PageTransition>
  )
}

export default WritingPost
