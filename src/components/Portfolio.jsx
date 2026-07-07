import { useState } from 'react'
import { AnimatePresence, motion, LayoutGroup } from 'framer-motion'
import Reveal from './Reveal'
import Lightbox from './Lightbox'
import { CATEGORIES, PROJECTS } from '../data'

export default function Portfolio() {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState(null) // index into filtered list

  const filtered =
    active === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === active)

  return (
    <section id="work" className="bg-cream py-24 md:py-32">
      <div className="container-x">
        <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal as="span" className="eyebrow mb-5">
              Our Work
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="max-w-2xl font-serif text-4xl leading-tight text-charcoal md:text-5xl">
                Take a look at our <span className="italic text-clay">recent projects.</span>
              </h2>
            </Reveal>
          </div>

          {/* Filters */}
          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    active === cat ? 'text-cream' : 'text-charcoal/70 hover:text-charcoal'
                  }`}
                >
                  {active === cat && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 -z-0 rounded-full bg-charcoal"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Grid */}
        <LayoutGroup>
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.button
                  key={p.title}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setLightbox(i)}
                  data-cursor
                  className="group relative block overflow-hidden rounded-2xl text-left"
                >
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={p.img}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[900ms] ease-smooth group-hover:scale-110"
                    />
                  </div>
                  {/* overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 translate-y-4 p-6 opacity-0 transition-all duration-500 ease-smooth group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="text-xs uppercase tracking-widest2 text-clay">
                      {p.category}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl text-cream">{p.title}</h3>
                    <p className="text-sm text-cream/70">
                      {p.location} · {p.year}
                    </p>
                  </div>
                  {/* corner index (always visible) */}
                  <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-cream/85 px-3 py-1 text-xs font-medium text-charcoal backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-clay" />
                    {p.category}
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <Lightbox
            items={filtered}
            index={lightbox}
            onIndex={setLightbox}
            onClose={() => setLightbox(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
