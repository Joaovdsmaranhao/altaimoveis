import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx, ry = my

    const move = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      if (dot.current) {
        dot.current.style.left = mx + 'px'
        dot.current.style.top = my + 'px'
      }
    }

    let raf: number
    const animate = () => {
      rx += (mx - rx) * 0.14
      ry += (my - ry) * 0.14
      if (ring.current) {
        ring.current.style.left = rx + 'px'
        ring.current.style.top = ry + 'px'
      }
      raf = requestAnimationFrame(animate)
    }
    animate()

    const onEnterLink = () => {
      if (dot.current) { dot.current.style.width = '14px'; dot.current.style.height = '14px' }
      if (ring.current) { ring.current.style.width = '54px'; ring.current.style.height = '54px'; ring.current.style.opacity = '1' }
    }
    const onLeaveLink = () => {
      if (dot.current) { dot.current.style.width = '8px'; dot.current.style.height = '8px' }
      if (ring.current) { ring.current.style.width = '38px'; ring.current.style.height = '38px'; ring.current.style.opacity = '0.6' }
    }

    window.addEventListener('mousemove', move)
    document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', onEnterLink)
      el.addEventListener('mouseleave', onLeaveLink)
    })

    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  )
}
