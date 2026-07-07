import { motion } from 'framer-motion'
import Reveal from './Reveal'
import Counter from './Counter'
import { STATS, CLIENTS } from '../data'

export default function About() {
  return (
    <section id="about" className="relative bg-cream py-24 md:py-32">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Image cluster */}
          <Reveal className="relative">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80"
                alt="Founder of Atelier Nord in a designed interior"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-8 -right-4 hidden w-52 rounded-2xl bg-charcoal p-6 text-cream shadow-2xl sm:block"
            >
              <p className="font-serif text-lg leading-snug">“A home should feel like a warm hug.”</p>
              <p className="mt-3 text-xs uppercase tracking-widest2 text-clay">Shobha Menon, Founder</p>
            </motion.div>
          </Reveal>

          {/* Story */}
          <div>
            <Reveal as="span" className="eyebrow mb-6">
              About Us
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-4xl leading-tight text-charcoal md:text-5xl">
                We make your dream home
                <span className="italic text-clay"> come true.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                Shobha Interiors is a trusted interior design company. For 20 years, we have designed
                homes, flats, villas, offices, shops and restaurants across India. We believe good
                design should be simple, honest and affordable.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-4 max-w-xl leading-relaxed text-muted">
                From one room to a full house, we take care of everything — design, material, carpenters
                and finishing. You get one team, one clear price, and no tension. Just a beautiful space
                you will love for years.
              </p>
            </Reveal>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={0.1 + i * 0.08}>
                  <div className="font-serif text-4xl text-charcoal md:text-5xl">
                    <Counter value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-2 text-xs uppercase tracking-wide text-muted">{s.label}</div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Client marquee */}
      <div className="mt-24 border-y border-charcoal/10 py-8">
        <div className="relative flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee items-center gap-16 pr-16">
            {[...CLIENTS, ...CLIENTS].map((c, i) => (
              <span
                key={i}
                className="whitespace-nowrap font-serif text-2xl tracking-wide text-charcoal/35"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
