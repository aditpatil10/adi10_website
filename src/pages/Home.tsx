import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition'
import Reveal from '../components/Reveal'
import heroAvif1280 from '../assets/hero/times-square-1280.avif'
import heroAvif1920 from '../assets/hero/times-square-1920.avif'
import heroAvif2400 from '../assets/hero/times-square-2400.avif'
import heroWebp1280 from '../assets/hero/times-square-1280.webp'
import heroWebp1920 from '../assets/hero/times-square-1920.webp'
import heroWebp2400 from '../assets/hero/times-square-2400.webp'

const heroAvifSet = `${heroAvif1280} 1280w, ${heroAvif1920} 1920w, ${heroAvif2400} 2400w`
const heroWebpSet = `${heroWebp1280} 1280w, ${heroWebp1920} 1920w, ${heroWebp2400} 2400w`
const EASE = [0.22, 1, 0.36, 1] as const

const gateways = [
  {
    index: '01',
    to: '/writings',
    title: 'Writings',
    body: 'Reflections on meditation, consciousness, and the space between logic and silence.',
  },
  {
    index: '02',
    to: '/practices',
    title: 'Practices',
    body: 'Techniques, resources, and a breathing guide to sit with, starting right now.',
  },
  {
    index: '03',
    to: '/about',
    title: 'About',
    body: 'The person behind the page: a developer learning to watch his own mind.',
  },
]

function Home() {
  return (
    <PageTransition>
      {/* Hero: Adit's own photo fills the first screen and dissolves into
          the site-wide night backdrop below it. On mobile, a top/bottom
          split keeps the middle (subject's face) clear of text; on desktop
          it's a single left-aligned block. */}
      <section className="relative isolate">
        <motion.div
          aria-hidden
          initial={{ scale: 1.06, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.4, ease: EASE }}
          className="absolute inset-x-0 top-0 -z-10 h-[112svh] transform-gpu overflow-hidden [mask-image:linear-gradient(to_bottom,black_62%,transparent)]"
        >
          <picture>
            <source type="image/avif" srcSet={heroAvifSet} sizes="100vw" />
            <img
              src={heroWebp1920}
              srcSet={heroWebpSet}
              sizes="100vw"
              alt=""
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-[center_35%]"
            />
          </picture>
          {/* Legibility: darker on the left for the text, gentle elsewhere */}
          <div className="absolute inset-0 bg-gradient-to-r from-night-950/90 via-night-950/55 to-night-950/20" />
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night-950/70 to-transparent" />
          {/* Extra bottom darkening on mobile, where the intro text sits */}
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-night-950/90 via-night-950/40 to-transparent sm:hidden" />
        </motion.div>

        <div className="mx-auto flex min-h-svh max-w-5xl flex-col justify-between px-6 pt-28 pb-14 sm:justify-center sm:pt-32 sm:pb-20">
          {/* Top group: eyebrow + headline */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="eyebrow mb-6 text-mist-300"
            >
              Developer · Consciousness Explorer · Traveler
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: EASE }}
              className="max-w-4xl font-display text-[clamp(2.5rem,1.4rem+5vw,4.75rem)] leading-[1.02] font-light tracking-[-0.022em] drop-shadow-[0_2px_24px_rgba(0,0,0,0.55)]"
            >
              Building systems by day,
              <br />
              <span className="text-aurora">dissolving the self by dawn.</span>
            </motion.h1>
          </div>

          {/* Bottom group: intro + actions */}
          <div className="mt-auto sm:mt-10">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.25, ease: EASE }}
              className="max-w-[34rem] font-lede text-lg leading-[1.65] font-light text-mist-100 drop-shadow-[0_1px_12px_rgba(0,0,0,0.85)] sm:text-[1.3rem]"
            >
              I&rsquo;m Adit, a software developer drawn to the oldest open
              question there is: what is this awareness, and who is looking?
              <span className="hidden sm:inline">
                {' '}
                This is where I think out loud about consciousness, meditation,
                and the quiet that underlies a noisy mind.
              </span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: EASE }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <Link to="/writings" className="btn-primary">
                Read the writings
              </Link>
              <Link to="/practices" className="btn-ghost backdrop-blur-sm">
                Try a breath
              </Link>
            </motion.div>

            {/* Scroll cue */}
            <motion.div
              aria-hidden
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-10 hidden text-[0.7rem] tracking-[0.3em] text-mist-300 uppercase sm:mt-20 sm:block"
            >
              ↓ Explore
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gateways */}
      <section className="mx-auto max-w-5xl px-6 pt-6 pb-28 sm:pt-10 sm:pb-32">
        <Reveal>
          <div className="mb-8 flex items-center gap-5 sm:mb-10">
            <p className="eyebrow shrink-0 text-mist-300">Explore</p>
            <span
              aria-hidden
              className="h-px flex-1 bg-gradient-to-r from-white/12 to-transparent"
            />
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {gateways.map((g, i) => (
            <Reveal key={g.to} delay={i * 0.08} className="h-full">
              <Link
                to={g.to}
                className="surface group flex h-full flex-col overflow-hidden rounded-[1.25rem] border-white/10 p-7 transition-[transform,border-color,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-aura-300/30 hover:bg-night-900/80 sm:p-8"
              >
                {/* Hairline of dawn light along the top edge on hover */}
                <span
                  aria-hidden
                  className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-dawn-300/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-[1.65rem] leading-tight font-light tracking-[-0.01em] text-mist-100">
                    {g.title}
                  </h2>
                  <span
                    aria-hidden
                    className="font-nav text-sm font-semibold tracking-[0.22em] text-mist-500 transition-colors duration-500 group-hover:text-dawn-300"
                  >
                    {g.index}
                  </span>
                </div>
                <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-mist-300">
                  {g.body}
                </p>
                <span className="mt-7 inline-flex items-center gap-2 text-sm text-aura-300 transition-colors duration-500 group-hover:text-dawn-300">
                  Enter
                  <span
                    aria-hidden
                    className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </PageTransition>
  )
}

export default Home
