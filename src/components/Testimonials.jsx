import Reveal from './Reveal'
import { TESTIMONIALS } from '../data'

function Card({ t }) {
  return (
    <figure className="mx-4 flex w-[340px] flex-shrink-0 flex-col justify-between rounded-2xl border border-charcoal/10 bg-cream p-8 sm:w-[420px]">
      <svg viewBox="0 0 24 24" className="mb-5 h-8 w-8 text-clay/40" fill="currentColor">
        <path d="M10 8v6a4 4 0 0 1-4 4H5v-2h1a2 2 0 0 0 2-2v-.5H5V8h5zm9 0v6a4 4 0 0 1-4 4h-1v-2h1a2 2 0 0 0 2-2v-.5h-3V8h5z" />
      </svg>
      <blockquote className="font-serif text-xl leading-relaxed text-charcoal">
        “{t.quote}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-4">
        <img src={t.avatar} alt={t.name} className="h-12 w-12 rounded-full object-cover" />
        <div>
          <div className="font-medium text-charcoal">{t.name}</div>
          <div className="text-sm text-muted">{t.role}</div>
        </div>
      </figcaption>
    </figure>
  )
}

export default function Testimonials() {
  const row = [...TESTIMONIALS, ...TESTIMONIALS]
  return (
    <section id="testimonials" className="overflow-hidden bg-sand py-24 md:py-32">
      <div className="container-x mb-14 text-center">
        <Reveal as="span" className="eyebrow mb-5 justify-center">
          Reviews
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mx-auto max-w-2xl font-serif text-4xl leading-tight text-charcoal md:text-5xl">
            What our clients <span className="italic text-clay">say about us.</span>
          </h2>
        </Reveal>
      </div>

      {/* Auto-scrolling marquee; pauses on hover */}
      <div className="group relative flex select-none">
        <div className="flex animate-marquee items-stretch group-hover:[animation-play-state:paused]">
          {row.map((t, i) => (
            <Card key={i} t={t} />
          ))}
        </div>
      </div>

      {/* edge fades */}
      <div className="pointer-events-none relative">
        <div className="absolute -top-[220px] left-0 h-[220px] w-24 bg-gradient-to-r from-sand to-transparent" />
        <div className="absolute -top-[220px] right-0 h-[220px] w-24 bg-gradient-to-l from-sand to-transparent" />
      </div>
    </section>
  )
}
