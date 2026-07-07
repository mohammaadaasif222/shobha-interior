import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const HEADLINE = ['Spaces', 'that', 'feel', 'like', 'you.']

const wordVariant = {
  hidden: { opacity: 0, y: '110%' },
  show: (i) => ({
    opacity: 1,
    y: '0%',
    transition: { duration: 1, delay: 0.35 + i * 0.09, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const overlay = useTransform(scrollYProgress, [0, 1], [0.32, 0.6])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])

  return (
    <section id="home" ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden">
      {/* Parallax background */}
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=2000&q=85"
          alt="A warm, light-filled living room designed by Atelier Nord"
          className="h-full w-full object-cover"
        />
        <motion.div style={{ opacity: overlay }} className="absolute inset-0 bg-ink" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/20" />
      </motion.div>

      <motion.div
        style={{ y: textY }}
        className="container-x flex h-full flex-col justify-end pb-20 md:pb-28"
      >
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-6 inline-flex items-center gap-3 text-xs uppercase tracking-widest2 text-cream/80"
        >
          <span className="h-px w-8 bg-clay" />
          Interior Designers · Homes & Offices · Since 2005
        </motion.span>

        <h1 className="max-w-4xl font-serif text-[15vw] leading-[0.92] text-cream sm:text-7xl md:text-8xl lg:text-[6.5rem]">
          {HEADLINE.map((word, i) => (
            <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
              <motion.span
                custom={i}
                variants={wordVariant}
                initial="hidden"
                animate="show"
                className={`inline-block ${word === 'you.' ? 'italic text-clay' : ''}`}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.9 }}
          className="mt-8 flex max-w-2xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"
        >
          <p className="max-w-md text-lg leading-relaxed text-cream/85">
            We design beautiful homes, offices, kitchens and shops across India — on time and within
            your budget. Your dream space, made simple.
          </p>
          <div className="flex flex-shrink-0 gap-4">
            <a href="#contact" className="btn bg-cream text-charcoal hover:bg-clay hover:text-cream">
              Book a Consultation
            </a>
            <a href="#work" className="btn border border-cream/40 text-cream hover:bg-cream hover:text-charcoal">
              View Work
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="text-[10px] uppercase tracking-widest2 text-cream/60">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-cream/30">
          <motion.span
            animate={{ y: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="absolute inset-0 bg-clay"
          />
        </span>
      </motion.div>
    </section>
  )
}
