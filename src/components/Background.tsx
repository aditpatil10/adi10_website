import avif1280 from '../assets/bg/night-aurora-1280.avif'
import avif1920 from '../assets/bg/night-aurora-1920.avif'
import avif2560 from '../assets/bg/night-aurora-2560.avif'
import webp1280 from '../assets/bg/night-aurora-1280.webp'
import webp1920 from '../assets/bg/night-aurora-1920.webp'
import webp2560 from '../assets/bg/night-aurora-2560.webp'

/*
 * Backdrop photo: "Stunning night sky filled with stars and aurora glows"
 * by Niklas Jeromin on Pexels (Pexels free license, no attribution required).
 * https://www.pexels.com/photo/stunning-night-sky-filled-with-stars-and-aurora-glows-29268076/
 */
const avifSet = `${avif1280} 1280w, ${avif1920} 1920w, ${avif2560} 2560w`
const webpSet = `${webp1280} 1280w, ${webp1920} 1920w, ${webp2560} 2560w`

/* A small, stable field of extra twinkling stars layered over the photo.
   Generated once at module load (not during render) with a seeded PRNG, so
   the layout is identical on every render and every visit. */
function seeded(seed: number) {
  let t = seed
  return () => {
    t = (t + 0x6d2b79f5) | 0
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}
const rand = seeded(29268076)
const stars = Array.from({ length: 34 }, (_, i) => ({
  id: i,
  // Keep them in the upper sky, above the treeline in the photo.
  top: rand() * 62,
  left: rand() * 100,
  size: rand() * 1.6 + 1,
  delay: rand() * 4,
  duration: rand() * 3 + 3.5,
}))

/**
 * Site-wide fixed backdrop: a night-sky photograph (horizon pinned to the
 * bottom of the viewport) under two slow aurora glows and a sparse twinkling
 * star layer, settled by dark gradients so text contrast stays strong.
 * Purely decorative.
 *
 * Performance (Safari): the photo is a static <img> on its own layer; the
 * blurred glows rasterize once and only animate translate3d; stars animate
 * opacity/transform only. Nothing here triggers repaint on scroll.
 */
function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-night-950"
    >
      {/* Photo: AVIF first, WebP fallback. Low priority so the hero wins. */}
      <picture>
        <source type="image/avif" srcSet={avifSet} sizes="100vw" />
        <img
          src={webp1920}
          srcSet={webpSet}
          sizes="100vw"
          alt=""
          decoding="async"
          fetchPriority="low"
          className="absolute inset-0 h-full w-full transform-gpu object-cover object-[45%_100%] opacity-90"
        />
      </picture>

      {/* Aurora glows, softened now that the photo carries the color.
          GPU-promoted so the heavy blur rasterizes once and only composites. */}
      <div className="absolute -top-48 -left-40 h-[40rem] w-[40rem] transform-gpu rounded-full bg-aura-500/15 blur-[100px] animate-aurora-slow [will-change:transform]" />
      <div className="absolute -right-48 bottom-[6%] h-[34rem] w-[34rem] transform-gpu rounded-full bg-dawn-500/10 blur-[110px] animate-aurora [will-change:transform]" />

      {/* Star field */}
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-mist-100 animate-twinkle"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}

      {/* Legibility veils: deepen the top (under the header and headings),
          keep a gentle overall dim, and let the amber horizon breathe. */}
      <div className="absolute inset-0 bg-night-950/45" />
      <div className="absolute inset-x-0 top-0 h-[55%] bg-gradient-to-b from-night-950/85 via-night-950/40 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_35%,transparent_45%,var(--color-night-950)_100%)]" />
    </div>
  )
}

export default Background
