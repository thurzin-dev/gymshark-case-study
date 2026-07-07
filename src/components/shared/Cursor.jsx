import { useEffect, useRef, useState } from 'react'

// Cursor custom: ponto volt com rastro; sobre elementos interativos vira um anel.
export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const pos = useRef({ x: -100, y: -100 })
  const ring = useRef({ x: -100, y: -100 })
  const state = useRef({ active: false, down: false })
  const rafRef = useRef(null)

  useEffect(() => {
    const fine =
      window.matchMedia &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine) return
    setEnabled(true)
    document.body.classList.add('custom-cursor')

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      const el = e.target
      state.current.active = !!(
        el &&
        el.closest &&
        el.closest('a, button, [data-cursor="ring"], input, [role="button"]')
      )
    }
    const onDown = () => (state.current.down = true)
    const onUp = () => (state.current.down = false)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    const loop = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.18
      ring.current.y += (pos.current.y - ring.current.y) * 0.18
      const dot = dotRef.current
      const rg = ringRef.current
      if (dot) {
        dot.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%,-50%)`
      }
      if (rg) {
        const active = state.current.active
        const down = state.current.down
        const scale = active ? 1.9 : down ? 0.7 : 1
        rg.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px) translate(-50%,-50%) scale(${scale})`
        rg.style.borderColor = active ? 'rgba(46,123,255,0.95)' : 'rgba(46,123,255,0.45)'
        rg.style.background = active ? 'rgba(46,123,255,0.08)' : 'transparent'
      }
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.body.classList.remove('custom-cursor')
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  if (!enabled) return null
  return (
    <>
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-8 w-8 rounded-full border-2 transition-[transform] duration-75"
        style={{ borderColor: 'rgba(46,123,255,0.45)' }}
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-volt"
        style={{ boxShadow: '0 0 10px rgba(46,123,255,0.9)' }}
      />
    </>
  )
}
