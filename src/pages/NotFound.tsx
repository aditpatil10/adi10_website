import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition'

function NotFound() {
  return (
    <PageTransition>
      <section className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 text-center">
        <p className="font-display text-[clamp(4rem,3rem+5vw,6.5rem)] leading-none font-light tracking-[-0.03em] text-aurora">404</p>
        <h1 className="mt-6 font-display text-[1.75rem] leading-tight font-light text-mist-100">
          This path leads into the silence.
        </h1>
        <p className="mt-4 max-w-md leading-relaxed text-mist-300">
          The page you&rsquo;re looking for isn&rsquo;t here, or perhaps was
          never meant to be found.
        </p>
        <Link
          to="/"
          className="btn-ghost mt-10"
        >
          Return home
        </Link>
      </section>
    </PageTransition>
  )
}

export default NotFound
