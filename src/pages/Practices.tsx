import PageTransition from '../components/PageTransition'
import Reveal from '../components/Reveal'
import BreathingTimer from '../components/BreathingTimer'
import QuoteCard from '../components/QuoteCard'

const resources = [
  {
    title: 'Begin with the breath',
    body: 'No app, no posture rules. Sit, follow ten breaths, lose count, start again. The losing and returning is the practice.',
  },
  {
    title: 'Body scan',
    body: 'Move attention slowly from the crown of the head to the soles of the feet, dissolving the boundary between “sensation” and “self”.',
  },
  {
    title: 'Open awareness',
    body: 'Drop the object entirely. Let sounds, thoughts, and feelings arise and pass without managing any of them. Rest as the knowing itself.',
  },
  {
    title: 'Self-inquiry',
    body: 'Ask quietly, “Who is aware right now?” Don’t answer with words; turn attention back toward its own source and wait.',
  },
]

function Practices() {
  return (
    <PageTransition>
      <section className="mx-auto max-w-3xl px-6 pt-36 pb-14 sm:pt-44">
        <Reveal>
          <p className="eyebrow">
            Practices
          </p>
          <h1 className="page-title mt-5">
            Sit with me for{' '}
            <span className="text-aurora">a few breaths.</span>
          </h1>
          <p className="lede mt-6">
            The mind settles fastest through the body. Choose a rhythm below and
            let the orb pace your breathing: in as it grows, out as it shrinks.
          </p>
        </Reveal>
      </section>

      {/* Breathing tool */}
      <Reveal>
        <section className="mx-auto max-w-3xl px-6 pb-16">
          <div className="surface rounded-[1.75rem] bg-night-900/60 px-5 py-12 backdrop-blur-md sm:px-10 sm:py-16">
            <BreathingTimer />
          </div>
        </section>
      </Reveal>

      {/* Voices on breath & consciousness — rotating quotes */}
      <Reveal>
        <section className="mx-auto max-w-3xl px-6 pb-28">
          <QuoteCard />
        </section>
      </Reveal>

      {/* Resource list */}
      <section className="mx-auto max-w-3xl px-6 pb-36">
        <Reveal>
          <h2 className="section-title text-mist-100">
            Ways in
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {resources.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.06} className="h-full">
              <div className="surface h-full rounded-[1.25rem] p-6 sm:p-7">
                <h3 className="font-display text-xl font-light tracking-[-0.005em] text-mist-100">
                  {r.title}
                </h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-mist-300">
                  {r.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </PageTransition>
  )
}

export default Practices
