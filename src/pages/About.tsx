import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import Reveal from '../components/Reveal'
import portrait480Avif from '../assets/portrait/adit-480.avif'
import portrait960Avif from '../assets/portrait/adit-960.avif'
import portrait480Webp from '../assets/portrait/adit-480.webp'
import portrait960Webp from '../assets/portrait/adit-960.webp'
import lakeRainier from '../assets/travel/lake-rainier.jpg'
import mountainHike from '../assets/travel/mountain-hike.jpg'
import iceCave from '../assets/travel/ice-cave.jpg'
import scubaDiving from '../assets/travel/scuba-diving.jpg'
import lavaCave from '../assets/travel/lava-cave.jpg'
import forestMeditation from '../assets/travel/forest-meditation.jpg'

const aspects = [
  {
    src: mountainHike,
    label: 'The Mountaineer',
    title: 'Drawn upward, toward the quiet at altitude.',
    body: 'There’s a clarity that only arrives after the climb, where the air thins, the chatter falls away, and the view does the thinking for you. The summits keep teaching me the same lesson the cushion does: effort, then surrender.',
  },
  {
    src: scubaDiving,
    label: 'The Diver',
    title: 'At home in the weightless deep.',
    body: 'Underwater, breath becomes everything; slow it down and the whole world slows with you. Diving is the closest the body comes to meditation: suspended, silent, and acutely awake to a realm that runs on entirely different rules.',
  },
  {
    src: lakeRainier,
    label: 'The Free Spirit',
    title: 'Arms open to whatever the day offers.',
    body: 'Some moments don’t need a meaning. Floating beneath a mountain on a still afternoon, I’m reminded that joy is mostly a matter of paying attention, of letting the present be enough, exactly as it is.',
  },
  {
    src: iceCave,
    label: 'The Adventurer',
    title: 'Walking into places that humble me.',
    body: 'Inside a glacier, time feels geological and you feel briefly, gratefully small. I chase these encounters with awe on purpose; they’re the fastest way I know to dissolve the sense of being the center of anything.',
  },
  {
    src: forestMeditation,
    label: 'The Meditator',
    title: 'Coming back, again and again, to stillness.',
    body: 'Beneath all the motion and the miles, this is the center of gravity. A log, a forest, a few unhurried breaths: the same practice I carry everywhere, and the lens through which I’ve come to see the rest of my life.',
  },
  {
    src: lavaCave,
    label: 'The Explorer',
    title: 'Endlessly curious about what’s around the next bend.',
    body: 'Caves, code, consciousness: they scratch the same itch. I’m happiest at the edge of the known, headlamp on, following a question into the dark just to see where it goes.',
  },
]

const timeline = [
  {
    year: 'Now',
    text: 'Developing software by day, sitting in meditation by dawn, and writing about where the two meet.',
  },
  {
    year: 'The turn',
    text: 'A first silent retreat reframed everything. The mind, observed closely, stopped looking like “me”.',
  },
  {
    year: 'Beginnings',
    text: 'Came for the focus and the calm. Stayed for the much stranger questions underneath.',
  },
]

function About() {
  return (
    <PageTransition>
      <section className="mx-auto max-w-3xl px-6 pt-36 pb-24 sm:pt-44">
        <Reveal>
          <p className="eyebrow">
            About
          </p>
          <h1 className="page-title mt-5">
            A developer learning to{' '}
            <span className="text-aurora">watch his own mind.</span>
          </h1>
        </Reveal>

        {/* Portrait + opening */}
        <div className="mt-14 flex flex-col items-center gap-10 sm:flex-row sm:items-start sm:gap-12">
          <Reveal delay={0.1} className="shrink-0">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              {/* Aura glow behind the portrait */}
              <div className="absolute -inset-4 transform-gpu rounded-full bg-gradient-to-br from-dawn-400/30 via-aura-400/30 to-sky-soft/20 blur-2xl" />
              {/* Thin dawn-to-aura ring around the portrait */}
              <div className="relative rounded-full bg-gradient-to-br from-dawn-300/60 via-white/10 to-aura-400/60 p-px">
                <picture>
                  <source
                    type="image/avif"
                    srcSet={`${portrait480Avif} 480w, ${portrait960Avif} 960w`}
                    sizes="(min-width: 640px) 280px, 240px"
                  />
                  <img
                    src={portrait480Webp}
                    srcSet={`${portrait480Webp} 480w, ${portrait960Webp} 960w`}
                    sizes="(min-width: 640px) 280px, 240px"
                    alt="Adit Patil"
                    width={480}
                    height={360}
                    decoding="async"
                    className="block h-44 w-44 rounded-full object-cover shadow-[0_0_50px_-12px_var(--color-aura-500)] sm:h-52 sm:w-52"
                  />
                </picture>
              </div>
            </motion.div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="max-w-[36rem] space-y-6 text-[1.0625rem] leading-[1.8] text-mist-300 sm:text-lg">
              <p>
              I&rsquo;m Adit Patil. By trade I build software: systems, logic,
              the satisfying click of a problem solved. But the thread running
              through my life isn&rsquo;t really code. It&rsquo;s attention:
              where it goes, what it&rsquo;s made of, and what happens when it
              turns back on itself.
            </p>
            <p>
              Meditation started as a way to quiet a busy head. It became
              something stranger and more interesting: a direct, first-person
              laboratory for the questions philosophers argue about in the
              third person. This site is my notebook for that exploration:
              honest, unfinished, and written as much for me as for you.
            </p>
            <p className="border-l border-dawn-400/40 pl-5 font-display text-xl leading-snug font-light text-mist-100 italic sm:text-[1.35rem]">
              I don&rsquo;t have answers. I have a practice, a curiosity, and a
              willingness to keep looking.
            </p>
            </div>
          </Reveal>
        </div>

        {/* Mini timeline */}
        <div className="mt-20 border-b border-white/[0.07]">
          {timeline.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.1}>
              <div className="flex flex-col gap-1.5 border-t border-white/[0.07] py-6 sm:flex-row sm:gap-8">
                <div className="shrink-0 font-display text-[0.95rem] text-aura-300 italic sm:w-28">
                  {t.year}
                </div>
                <p className="leading-relaxed text-mist-300">{t.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Traveler */}
      <section className="mx-auto max-w-5xl px-6 pt-8 pb-36">
        <Reveal>
          <p className="eyebrow">
            The wanderer
          </p>
          <h2 className="section-title mt-5">
            The same curiosity, turned{' '}
            <span className="text-aurora">outward.</span>
          </h2>
          <p className="lede mt-6">
            When I&rsquo;m not sitting still, I&rsquo;m usually somewhere far
            from home: under the sea, inside a glacier, or on a ridge at first
            light. Travel is just meditation with the eyes open: the same act of
            paying full attention to a world that&rsquo;s always larger than I
            expected.
          </p>
        </Reveal>

        <div className="mt-20 space-y-20 sm:space-y-32">
          {aspects.map((a, i) => {
            const imageRight = i % 2 === 1
            return (
              <div
                key={a.label}
                className="grid items-center gap-8 sm:grid-cols-2 sm:gap-14"
              >
                {/* Image */}
                <motion.figure
                  initial={{ opacity: 0, x: imageRight ? 24 : -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className={`group relative overflow-hidden rounded-[1.75rem] border border-white/[0.08] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] ${
                    imageRight ? 'sm:order-2' : ''
                  }`}
                >
                  {/* Aura glow */}
                  <div className="absolute -inset-1 -z-10 bg-gradient-to-br from-dawn-400/20 via-aura-400/20 to-sky-soft/10 blur-xl" />
                  <img
                    src={a.src}
                    alt={a.label}
                    loading="lazy"
                    className="h-full max-h-[28rem] w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </motion.figure>

                {/* Text */}
                <motion.div
                  initial={{ opacity: 0, x: imageRight ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{
                    duration: 0.8,
                    delay: 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={imageRight ? 'sm:order-1' : ''}
                >
                  <p className="eyebrow text-aura-300">
                    {a.label}
                  </p>
                  <h3 className="mt-4 font-display text-[1.6rem] leading-[1.2] font-light tracking-[-0.01em] text-mist-100 sm:text-[2rem]">
                    {a.title}
                  </h3>
                  <p className="mt-5 max-w-[34rem] leading-[1.8] text-mist-300">{a.body}</p>
                </motion.div>
              </div>
            )
          })}
        </div>
      </section>
    </PageTransition>
  )
}

export default About
