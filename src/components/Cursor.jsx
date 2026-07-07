import { useEffect, useRef } from 'react'

// Lightweight cursor follower that grows over interactive elements.
export default function Cursor() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return
    const dot = ref.current
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let tx = x
    let ty = y
    let raf

    function move(e) {
      tx = e.clientX
      ty = e.clientY
    }
    function loop() {
      x += (tx - x) * 0.18
      y += (ty - y) * 0.18
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
      raf = requestAnimationFrame(loop)
    }
    function over(e) {
      if (e.target.closest('a, button, [data-cursor]')) {
        dot.style.width = '58px'
        dot.style.height = '58px'
        dot.style.backgroundColor = 'rgba(192,107,76,0.15)'
      } else {
        dot.style.width = '34px'
        dot.style.height = '34px'
        dot.style.backgroundColor = 'transparent'
      }
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <div ref={ref} className="cursor-dot" aria-hidden="true" />
}
