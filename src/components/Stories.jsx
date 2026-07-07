import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Reveal, { RevealGroup, revealItem } from './Reveal'
import { motion } from 'framer-motion'
import StoryViewer from './StoryViewer'
import { STORIES } from '../data'

export default function Stories() {
  const [open, setOpen] = useState(null) // story index

  return (
    <section id="stories" className="bg-cream pb-8 pt-4">
      <div className="container-x">
        <Reveal className="mb-8 flex items-end justify-between">
          <div>
            <span className="eyebrow mb-3">Highlights</span>
            <h2 className="font-serif text-2xl text-charcoal md:text-3xl">
              Tap a bubble to see our work
            </h2>
          </div>
          <span className="hidden text-sm text-muted sm:block">Just like Instagram stories ✦</span>
        </Reveal>

        <RevealGroup className="flex gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {STORIES.map((story, i) => (
            <motion.button
              key={story.id}
              variants={revealItem}
              onClick={() => setOpen(i)}
              data-cursor
              className="group flex flex-shrink-0 flex-col items-center gap-2.5"
            >
              <span className="rounded-full bg-gradient-to-tr from-clay via-gold to-sage p-[3px] transition-transform duration-300 group-hover:scale-105">
                <span className="block rounded-full bg-cream p-[3px]">
                  <img
                    src={story.cover}
                    alt={story.title}
                    className="h-20 w-20 rounded-full object-cover md:h-24 md:w-24"
                  />
                </span>
              </span>
              <span className="max-w-[6rem] text-center text-xs font-medium text-charcoal/80">
                {story.title}
              </span>
            </motion.button>
          ))}
        </RevealGroup>
      </div>

      <AnimatePresence>
        {open !== null && (
          <StoryViewer stories={STORIES} startIndex={open} onClose={() => setOpen(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
