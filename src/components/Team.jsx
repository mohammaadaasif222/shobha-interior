import { motion } from 'framer-motion'
import Reveal, { RevealGroup, revealItem } from './Reveal'
import { TEAM } from '../data'

export default function Team() {
  return (
    <section id="team" className="bg-cream py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal as="span" className="eyebrow mb-5">
              Our Team
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="max-w-2xl font-serif text-4xl leading-tight text-charcoal md:text-5xl">
                A friendly team you can <span className="italic text-clay">fully trust.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm leading-relaxed text-muted">
              Designers, architects and stylists who listen to you carefully and take care of every
              small detail — so your space comes out just right.
            </p>
          </Reveal>
        </div>

        <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m) => (
            <motion.div
              key={m.name}
              variants={revealItem}
              className="group relative overflow-hidden rounded-2xl"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={m.img}
                  alt={m.name}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition-all duration-700 ease-smooth group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-ink/85 to-transparent p-5 opacity-95 transition-all duration-500 group-hover:translate-y-0">
                <h3 className="font-serif text-xl text-cream">{m.name}</h3>
                <p className="text-sm text-clay">{m.role}</p>
              </div>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
