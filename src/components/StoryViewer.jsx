import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SLIDE_MS = 4000

// Full-screen Instagram-style story viewer with segmented progress bars,
// auto-advance, tap-to-navigate and hold-to-pause.
export default function StoryViewer({ stories, startIndex, onClose }) {
  const [storyIdx, setStoryIdx] = useState(startIndex)
  const [slideIdx, setSlideIdx] = useState(0)
  const [progress, setProgress] = useState(0)
  const [paused, setPaused] = useState(false)
  const rafRef = useRef()
  const startRef = useRef(0)
  const elapsedRef = useRef(0)

  const story = stories[storyIdx]
  const slide = story.slides[slideIdx]

  const goNextSlide = useCallback(() => {
    elapsedRef.current = 0
    setProgress(0)
    if (slideIdx < story.slides.length - 1) {
      setSlideIdx((s) => s + 1)
    } else if (storyIdx < stories.length - 1) {
      setStoryIdx((s) => s + 1)
      setSlideIdx(0)
    } else {
      onClose()
    }
  }, [slideIdx, storyIdx, story.slides.length, stories.length, onClose])

  const goPrevSlide = useCallback(() => {
    elapsedRef.current = 0
    setProgress(0)
    if (slideIdx > 0) {
      setSlideIdx((s) => s - 1)
    } else if (storyIdx > 0) {
      const prev = storyIdx - 1
      setStoryIdx(prev)
      setSlideIdx(stories[prev].slides.length - 1)
    }
  }, [slideIdx, storyIdx, stories])

  // Timer loop (uses performance.now so pause/resume is smooth)
  useEffect(() => {
    function tick(now) {
      if (!startRef.current) startRef.current = now
      if (!paused) {
        const delta = now - startRef.current
        startRef.current = now
        elapsedRef.current += delta
        const p = Math.min(1, elapsedRef.current / SLIDE_MS)
        setProgress(p)
        if (p >= 1) {
          goNextSlide()
          return
        }
      } else {
        startRef.current = now
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [storyIdx, slideIdx, paused, goNextSlide])

  // Keyboard controls
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') goNextSlide()
      if (e.key === 'ArrowLeft') goPrevSlide()
    }
    window.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [goNextSlide, goPrevSlide, onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 backdrop-blur-sm"
    >
      <button
        onClick={onClose}
        aria-label="Close stories"
        className="absolute right-5 top-5 z-20 grid h-11 w-11 place-items-center rounded-full border border-cream/25 text-cream transition-colors hover:bg-cream hover:text-ink"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
        </svg>
      </button>

      <div className="relative flex h-full w-full max-w-[420px] flex-col overflow-hidden bg-black sm:h-[92vh] sm:rounded-2xl">
        {/* Progress bars */}
        <div className="absolute inset-x-0 top-0 z-20 flex gap-1.5 p-3">
          {story.slides.map((_, i) => (
            <div key={i} className="h-0.5 flex-1 overflow-hidden rounded-full bg-cream/30">
              <div
                className="h-full rounded-full bg-cream"
                style={{
                  width: i < slideIdx ? '100%' : i === slideIdx ? `${progress * 100}%` : '0%',
                }}
              />
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="absolute inset-x-0 top-5 z-20 flex items-center gap-3 px-4 pt-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-clay font-serif text-cream">
            S
          </span>
          <div className="leading-tight">
            <p className="text-sm font-medium text-cream">Shobha Interiors</p>
            <p className="text-xs text-cream/60">{story.title}</p>
          </div>
        </div>

        {/* Slide image */}
        <AnimatePresence mode="wait">
          <motion.img
            key={`${storyIdx}-${slideIdx}`}
            src={slide.img}
            alt={slide.caption}
            initial={{ opacity: 0.4, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full object-cover"
          />
        </AnimatePresence>

        {/* Caption */}
        <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/85 to-transparent p-6 pb-8">
          <p className="font-serif text-xl text-cream">{slide.caption}</p>
          <a
            href="#contact"
            onClick={onClose}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-cream/95 px-5 py-2 text-sm font-medium text-ink transition-colors hover:bg-clay hover:text-cream"
          >
            Get this look ✦
          </a>
        </div>

        {/* Tap zones (prev / pause / next) */}
        <div className="absolute inset-0 z-10 flex">
          <button
            aria-label="Previous"
            className="h-full w-1/3"
            onClick={goPrevSlide}
          />
          <button
            aria-label="Pause"
            className="h-full w-1/3"
            onPointerDown={() => setPaused(true)}
            onPointerUp={() => setPaused(false)}
            onPointerLeave={() => setPaused(false)}
          />
          <button
            aria-label="Next"
            className="h-full w-1/3"
            onClick={goNextSlide}
          />
        </div>
      </div>
    </motion.div>
  )
}
