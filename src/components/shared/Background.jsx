import { useEffect, useRef } from 'react'

// Fundo fixo persistente: spotlight que segue o scroll, streaks diagonais,
// partículas de poeira/"suor" e um glow pulsante (batimento). Escuro e sóbrio.
// Perf: as partículas usam um sprite de glow em cache (sem shadowBlur por frame).
export default function Background({ progress = 0 }) {
  const canvasRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobile = window.innerWidth < 768
    const count = prefersReduced ? 0 : isMobile ? 20 : 54

    // sprite de glow (radial) desenhado uma única vez
    const sprite = document.createElement('canvas')
    sprite.width = sprite.height = 32
    const sctx = sprite.getContext('2d')
    const grad = sctx.createRadialGradient(16, 16, 0, 16, 16, 16)
    grad.addColorStop(0, 'rgba(46,123,255,0.9)')
    grad.addColorStop(0.35, 'rgba(46,123,255,0.35)')
    grad.addColorStop(1, 'rgba(46,123,255,0)')
    sctx.fillStyle = grad
    sctx.fillRect(0, 0, 32, 32)

    const rnd = (a, b) => a + Math.random() * (b - a)
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      s: rnd(3, 11),
      vx: rnd(-0.12, 0.28),
      vy: rnd(-0.35, -0.05),
      a: rnd(0.08, 0.5),
      tw: rnd(0.005, 0.02),
      ph: Math.random() * Math.PI * 2,
    }))

    const onResize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        p.ph += p.tw
        if (p.y < -12) {
          p.y = h + 12
          p.x = Math.random() * w
        }
        if (p.x < -12) p.x = w + 12
        if (p.x > w + 12) p.x = -12
        ctx.globalAlpha = p.a * (0.5 + 0.5 * Math.sin(p.ph))
        ctx.drawImage(sprite, p.x - p.s / 2, p.y - p.s / 2, p.s, p.s)
      }
      ctx.globalAlpha = 1
      rafRef.current = requestAnimationFrame(draw)
    }
    if (count > 0) draw()

    return () => {
      window.removeEventListener('resize', onResize)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  // Spotlight segue o scroll (progress 0..1): move na diagonal.
  const spotX = 30 + progress * 40 // 30% -> 70%
  const spotY = 18 + progress * 55 // 18% -> 73%

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* base */}
      <div className="absolute inset-0 bg-[#0A0A0C]" />

      {/* spotlight móvel */}
      <div
        className="absolute inset-0 transition-[background] duration-700 ease-out"
        style={{
          background: `radial-gradient(60vmax 60vmax at ${spotX}% ${spotY}%, rgba(46,123,255,0.10), rgba(30,32,26,0.04) 40%, rgba(10,10,12,0) 70%)`,
        }}
      />
      {/* segundo foco frio para profundidade */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(50vmax 50vmax at ${100 - spotX}% ${20 + (1 - progress) * 30}%, rgba(91,100,114,0.10), rgba(10,10,12,0) 65%)`,
        }}
      />

      {/* streaks diagonais */}
      <div className="absolute inset-0 opacity-[0.5] mix-blend-screen">
        <div
          className="absolute -inset-[20%]"
          style={{
            background:
              'repeating-linear-gradient(115deg, transparent 0px, transparent 118px, rgba(255,255,255,0.025) 119px, transparent 121px)',
            transform: `translateX(${progress * -60}px)`,
          }}
        />
      </div>

      {/* glow pulsante (batimento) */}
      <div className="absolute left-1/2 top-1/2 h-[46vmax] w-[46vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt/10 blur-[120px] animate-heartbeat" />

      {/* partículas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* vinheta */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120vmax 90vmax at 50% 50%, transparent 55%, rgba(6,6,8,0.55) 100%)',
        }}
      />
    </div>
  )
}
