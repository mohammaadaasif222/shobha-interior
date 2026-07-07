import { useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'

export default function Lightbox({ items, index, onIndex, onClose }) {
  const go = useCallback(
    (dir) => {
      onIndex((prev) => (prev + dir + items.length) % items.length)
    },
    [items.length, onIndex],
  )

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [go, onClose])

  const item = items[index]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/92 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full border border-cream/25 text-cream transition-colors hover:bg-cream hover:text-ink"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
        </svg>
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation()
          go(-1)
        }}
        aria-label="Previous"
        className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-cream/25 text-cream transition-colors hover:bg-cream hover:text-ink md:left-8"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation()
          go(1)
        }}
        aria-label="Next"
        className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-cream/25 text-cream transition-colors hover:bg-cream hover:text-ink md:right-8"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <motion.figure
        key={item.title}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="max-h-[85vh] max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={item.img}
          alt={item.title}
          className="max-h-[75vh] w-auto rounded-lg object-contain"
        />
        <figcaption className="mt-4 flex items-center justify-between text-cream">
          <div>
            <h3 className="font-serif text-2xl">{item.title}</h3>
            <p className="text-sm text-cream/60">
              {item.location} · {item.year}
            </p>
          </div>
          <span className="text-sm text-cream/50">
            {index + 1} / {items.length}
          </span>
        </figcaption>
      </motion.figure>
    </motion.div>
  )
}
