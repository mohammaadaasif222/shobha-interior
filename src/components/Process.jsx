import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from './Reveal'
import { PROCESS } from '../data'

export default function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 65%', 'end 60%'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="process" className="bg-charcoal py-24 text-cream md:py-32">
      <div className="container-x">
        <div className="mb-16 max-w-2xl">
          <Reveal as="span" className="mb-5 inline-flex items-center gap-3 text-xs uppercase tracking-widest2 text-clay">
            How We Work
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              A simple 4-step process,
              <span className="italic text-clay"> zero tension.</span>
            </h2>
          </Reveal>
        </div>

        <div ref={ref} className="relative">
          {/* progress line (vertical on mobile, horizontal on desktop) */}
          <div className="absolute left-[19px] top-0 h-full w-px bg-cream/15 md:left-0 md:top-[46px] md:h-px md:w-full">
            <motion.div
              style={{ scaleY: lineScale }}
              className="absolute inset-0 origin-top bg-clay md:hidden"
            />
            <motion.div
              style={{ scaleX: lineScale }}
              className="absolute inset-0 hidden origin-left bg-clay md:block"
            />
          </div>

          <div className="grid gap-12 md:grid-cols-4 md:gap-6">
            {PROCESS.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-12% 0px' }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex gap-6 pl-0 md:block md:pt-0"
              >
                <div className="relative z-10 grid h-10 w-10 flex-shrink-0 place-items-center rounded-full border border-clay bg-charcoal font-serif text-clay md:mb-8">
                  {p.step}
                </div>
                <div>
                  <h3 className="font-serif text-2xl text-cream">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-cream/60">{p.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
