import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition'
import Reveal from '../components/Reveal'
import { postMeta as posts, formatDate } from '../content/postMeta'

function Writings() {
  return (
    <PageTransition>
      <section className="mx-auto max-w-3xl px-6 pt-36 pb-32 sm:pt-44">
        <Reveal>
          <p className="eyebrow">
            Writings
          </p>
          <h1 className="page-title mt-5">
            Notes from the{' '}
            <span className="text-aurora">inner exploration.</span>
          </h1>
          <p className="lede mt-6">
            Slow, unhurried essays on meditation, consciousness, and the
            overlap between a contemplative life and a developer&rsquo;s one.
          </p>
        </Reveal>

        <div className="mt-16 border-b border-white/[0.07]">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <Link
                to={`/writings/${post.slug}`}
                className="group relative -mx-4 block rounded-2xl px-4 py-9 transition-colors duration-500 hover:bg-white/[0.025] sm:-mx-6 sm:px-6"
              >
                {/* Divider sits inside the padded row so hover fill never clips it */}
                <span
                  aria-hidden
                  className="absolute inset-x-4 top-0 h-px bg-white/[0.07] sm:inset-x-6"
                />
                <div className="flex items-center gap-3 text-xs tracking-[0.08em] text-mist-500">
                  <span>{formatDate(post.date)}</span>
                  <span className="h-1 w-1 rounded-full bg-mist-500" />
                  <span>{post.readingTime}</span>
                </div>
                <h2 className="mt-3 font-display text-[1.65rem] leading-[1.2] font-light tracking-[-0.01em] text-mist-100 transition-colors duration-500 group-hover:text-dawn-300 sm:text-[1.9rem]">
                  {post.title}
                </h2>
                <p className="mt-3 max-w-[36rem] leading-[1.75] text-mist-300">
                  {post.excerpt}
                </p>
                <span className="mt-4 inline-block text-sm text-aura-300 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:opacity-100 group-focus-visible:opacity-100 sm:opacity-0">
                  Read →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </PageTransition>
  )
}

export default Writings
