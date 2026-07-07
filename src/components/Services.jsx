import { motion } from 'framer-motion'
import Reveal, { RevealGroup, revealItem } from './Reveal'
import { SERVICE_GROUPS } from '../data'

const ICONS = {
  home: (
    <path d="M3 11.5 12 4l9 7.5M5 10v10h14V10M9.5 20v-6h5v6" />
  ),
  building: (
    <path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 21V9h4a1 1 0 0 1 1 1v11M4 21h18M7.5 8h.5M7.5 12h.5M11 8h.5M11 12h.5M7.5 16h.5M11 16h.5M18 13h.5M18 17h.5" />
  ),
  sparkle: (
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18M12 9.5 13 12l2.5 1-2.5 1-1 2.5-1-2.5L8.5 13l2.5-1z" />
  ),
  chat: (
    <path d="M4 5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9l-4 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM8 10h.5M12 10h.5M16 10h.5" />
  ),
}

export default function Services() {
  return (
    <section id="services" className="bg-sand py-24 md:py-32">
      <div className="container-x">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal as="span" className="eyebrow mb-5">
              What We Do
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="max-w-2xl font-serif text-4xl leading-tight text-charcoal md:text-5xl">
                Everything you need, <span className="italic text-clay">under one roof.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm leading-relaxed text-muted">
              Homes, offices, kitchens and shops — from the first idea to the final finishing. One team
              handles it all.
            </p>
          </Reveal>
        </div>

        <RevealGroup className="grid gap-6 md:grid-cols-2">
          {SERVICE_GROUPS.map((group) => (
            <motion.article
              key={group.key}
              variants={revealItem}
              className="group relative overflow-hidden rounded-2xl border border-charcoal/10 bg-cream p-8 transition-all duration-500 ease-smooth hover:-translate-y-1.5 hover:shadow-2xl md:p-10"
            >
              {/* hover wash */}
              <span className="pointer-events-none absolute inset-0 -z-0 translate-y-full bg-charcoal transition-transform duration-500 ease-smooth group-hover:translate-y-0" />
              <div className="relative z-10">
                <div className="mb-6 flex items-center gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-clay/10 text-clay transition-colors duration-500 group-hover:bg-clay group-hover:text-cream">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6"
                    >
                      {ICONS[group.icon]}
                    </svg>
                  </span>
                  <h3 className="font-serif text-2xl text-charcoal transition-colors duration-500 group-hover:text-cream">
                    {group.title}
                  </h3>
                </div>
                <p className="mb-7 max-w-md leading-relaxed text-muted transition-colors duration-500 group-hover:text-cream/70">
                  {group.blurb}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-charcoal/12 px-3.5 py-1.5 text-sm text-charcoal/75 transition-colors duration-500 group-hover:border-cream/25 group-hover:text-cream/85"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
