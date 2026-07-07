import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  forceSimulation,
  forceManyBody,
  forceLink,
  forceCollide,
  forceX,
  forceY,
} from 'd3-force'
import SectionShell, { SectionTitle } from '../shared/SectionShell.jsx'
import { ATLETAS } from '../../lib/data.js'

const MAX_REACH = Math.max(...ATLETAS.nodes.map((n) => n.reach))
const nodeRadius = (reach) => 9 + (reach / MAX_REACH) * 26

export default function Atletas() {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const simRef = useRef(null)
  const nodesRef = useRef([])
  const linksRef = useRef([])
  const hoverRef = useRef(null)
  const dragRef = useRef(null)
  const rafRef = useRef(null)
  const runningRef = useRef(true)
  const [tooltip, setTooltip] = useState(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    const ctx = canvas.getContext('2d')

    const isMobile = window.innerWidth < 768
    const source = isMobile
      ? [...ATLETAS.nodes].sort((a, b) => b.reach - a.reach).slice(0, 8)
      : ATLETAS.nodes

    let W = wrap.clientWidth
    let H = wrap.clientHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const central = { id: '__central', central: true, r: 46, label: ATLETAS.centralLabel }
    const nodes = [
      central,
      ...source.map((n, i) => ({
        id: n.label,
        label: n.label,
        tooltip: n.tooltip,
        sub: n.sub,
        reach: n.reach,
        special: !!n.special,
        r: n.special ? 40 : nodeRadius(n.reach),
        angle: (i / source.length) * Math.PI * 2,
      })),
    ]
    const links = source.map((n) => ({ source: '__central', target: n.label }))
    nodesRef.current = nodes
    linksRef.current = links

    const resize = () => {
      W = wrap.clientWidth
      H = wrap.clientHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = W * dpr
      canvas.height = H * dpr
      canvas.style.width = W + 'px'
      canvas.style.height = H + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      central.fx = W / 2
      central.fy = H / 2
      sim.force('x', forceX(W / 2).strength(0.045))
      sim.force('y', forceY(H / 2).strength(0.045))
      sim.alpha(0.5).restart()
    }

    // posições iniciais em anel (David começa colado ao centro)
    nodes.forEach((n) => {
      if (n.central) {
        n.x = W / 2
        n.y = H / 2
      } else if (n.special) {
        n.x = W / 2 + Math.min(W, H) * 0.22
        n.y = H / 2 - Math.min(W, H) * 0.04
      } else {
        const rad = Math.min(W, H) * 0.32
        n.x = W / 2 + Math.cos(n.angle) * rad
        n.y = H / 2 + Math.sin(n.angle) * rad
      }
    })

    const sim = forceSimulation(nodes)
      .force('charge', forceManyBody().strength(-190))
      .force(
        'link',
        forceLink(links)
          .id((d) => d.id)
          .distance((l) => (l.target.special ? 96 : 110 + (1 - l.target.reach / MAX_REACH) * 80))
          .strength((l) => (l.target.special ? 0.85 : 0.35)),
      )
      .force('collide', forceCollide((d) => d.r + 8))
      .force('x', forceX(W / 2).strength(0.045))
      .force('y', forceY(H / 2).strength(0.045))
      .alphaDecay(0.02)
      .velocityDecay(0.35)
    simRef.current = sim
    central.fx = W / 2
    central.fy = H / 2

    let t0 = performance.now()
    const draw = () => {
      const now = performance.now()
      const time = (now - t0) / 1000
      ctx.clearRect(0, 0, W, H)
      const hovered = hoverRef.current
      const centralHover = hovered === '__central'

      // links
      links.forEach((l) => {
        const s = l.source
        const tg = l.target
        const isHot = centralHover || hovered === tg.id || tg.special
        const pulse = 0.5 + 0.5 * Math.sin(time * 3)
        ctx.beginPath()
        ctx.moveTo(s.x, s.y)
        ctx.lineTo(tg.x, tg.y)
        if (isHot) {
          ctx.strokeStyle = `rgba(46,123,255,${0.55 + 0.4 * (centralHover ? pulse : 1)})`
          ctx.lineWidth = 2.2
          ctx.shadowColor = 'rgba(46,123,255,0.6)'
          ctx.shadowBlur = 8
        } else {
          ctx.strokeStyle = 'rgba(255,255,255,0.10)'
          ctx.lineWidth = 1
          ctx.shadowBlur = 0
        }
        ctx.stroke()
        ctx.shadowBlur = 0
      })

      // nodes
      nodes.forEach((n) => {
        const bob = n.central ? 0 : Math.sin(time * 1.2 + n.angle * 3) * 2.2
        const y = n.y + bob
        const isHot = hovered === n.id || (centralHover && !n.central)
        if (n.central) {
          const p = 0.5 + 0.5 * Math.sin(time * 2)
          ctx.beginPath()
          ctx.arc(n.x, y, n.r + 8 + p * 4, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(46,123,255,0.10)'
          ctx.fill()
          ctx.beginPath()
          ctx.arc(n.x, y, n.r, 0, Math.PI * 2)
          ctx.fillStyle = '#2E7BFF'
          ctx.shadowColor = 'rgba(46,123,255,0.8)'
          ctx.shadowBlur = 24
          ctx.fill()
          ctx.shadowBlur = 0
          ctx.fillStyle = '#0A0A0C'
          ctx.font = '700 15px Anton, Impact, sans-serif'
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillText('GYMSHARK', n.x, y)
        } else if (n.special) {
          // David Laid — nó em destaque, colado ao centro
          const p = 0.5 + 0.5 * Math.sin(time * 2.2)
          ctx.beginPath()
          ctx.arc(n.x, y, n.r + 7 + p * 4, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(77,155,255,0.14)'
          ctx.fill()
          ctx.beginPath()
          ctx.arc(n.x, y, n.r, 0, Math.PI * 2)
          ctx.fillStyle = '#4D9BFF'
          ctx.shadowColor = 'rgba(77,155,255,0.85)'
          ctx.shadowBlur = 22
          ctx.fill()
          ctx.shadowBlur = 0
          ctx.lineWidth = 2.5
          ctx.strokeStyle = '#DCEBFF'
          ctx.stroke()
          ctx.fillStyle = '#0A0A0C'
          ctx.font = '700 14px Anton, Impact, sans-serif'
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillText('DAVID', n.x, y - 7)
          ctx.fillText('LAID', n.x, y + 8)
          ctx.fillStyle = '#4D9BFF'
          ctx.font = '600 11px Inter, sans-serif'
          ctx.textBaseline = 'top'
          ctx.fillText(n.sub || '', n.x, y + n.r + 5)
        } else {
          ctx.beginPath()
          ctx.arc(n.x, y, n.r, 0, Math.PI * 2)
          ctx.fillStyle = isHot ? '#2E7BFF' : 'rgba(22,22,26,0.95)'
          ctx.strokeStyle = isHot ? '#2E7BFF' : 'rgba(46,123,255,0.45)'
          ctx.lineWidth = 2
          if (isHot) {
            ctx.shadowColor = 'rgba(46,123,255,0.7)'
            ctx.shadowBlur = 16
          }
          ctx.fill()
          ctx.shadowBlur = 0
          ctx.stroke()
          // label
          ctx.fillStyle = isHot ? '#2E7BFF' : 'rgba(255,255,255,0.72)'
          ctx.font = '600 11px Inter, sans-serif'
          ctx.textAlign = 'center'
          ctx.textBaseline = 'top'
          ctx.fillText(n.label, n.x, y + n.r + 5)
        }
      })
    }

    const loop = () => {
      if (runningRef.current) {
        sim.tick()
        draw()
      }
      rafRef.current = requestAnimationFrame(loop)
    }

    const pick = (mx, my) => {
      for (let i = nodes.length - 1; i >= 0; i--) {
        const n = nodes[i]
        const dx = mx - n.x
        const dy = my - n.y
        if (dx * dx + dy * dy <= (n.r + 4) * (n.r + 4)) return n
      }
      return null
    }

    const rel = (e) => {
      const r = canvas.getBoundingClientRect()
      const cx = (e.touches ? e.touches[0].clientX : e.clientX) - r.left
      const cy = (e.touches ? e.touches[0].clientY : e.clientY) - r.top
      return { cx, cy }
    }

    const onMove = (e) => {
      const { cx, cy } = rel(e)
      if (dragRef.current) {
        dragRef.current.fx = cx
        dragRef.current.fy = cy
        sim.alphaTarget(0.3).restart()
        return
      }
      const n = pick(cx, cy)
      hoverRef.current = n ? n.id : null
      canvas.style.cursor = n ? 'grab' : 'default'
      if (n && !n.central) {
        setTooltip({ x: cx, y: cy, label: n.label, sub: n.tooltip })
      } else if (n && n.central) {
        setTooltip({ x: cx, y: cy, label: ATLETAS.centralLabel, sub: 'a marca no centro da rede' })
      } else {
        setTooltip(null)
      }
    }
    const onDown = (e) => {
      const { cx, cy } = rel(e)
      const n = pick(cx, cy)
      if (n && !n.central) {
        dragRef.current = n
        n.fx = cx
        n.fy = cy
        sim.alphaTarget(0.3).restart()
      }
    }
    const onUp = () => {
      if (dragRef.current) {
        dragRef.current.fx = null
        dragRef.current.fy = null
        dragRef.current = null
        sim.alphaTarget(0)
      }
    }
    const onLeave = () => {
      hoverRef.current = null
      setTooltip(null)
    }

    canvas.addEventListener('mousemove', onMove)
    canvas.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    canvas.addEventListener('mouseleave', onLeave)
    canvas.addEventListener('touchmove', onMove, { passive: true })
    canvas.addEventListener('touchstart', onDown, { passive: true })
    window.addEventListener('touchend', onUp)
    window.addEventListener('resize', resize)

    // pausa fora da viewport (60fps só quando visível)
    const io = new IntersectionObserver(
      ([entry]) => {
        runningRef.current = entry.isIntersecting
        if (entry.isIntersecting) sim.alpha(0.3).restart()
      },
      { threshold: 0.05 },
    )
    io.observe(wrap)

    resize()
    // pinta um quadro estático já assentado (fica visível mesmo se o rAF estiver congelado)
    for (let i = 0; i < 90; i++) sim.tick()
    draw()
    loop()

    return () => {
      cancelAnimationFrame(rafRef.current)
      sim.stop()
      io.disconnect()
      canvas.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      canvas.removeEventListener('mouseleave', onLeave)
      canvas.removeEventListener('touchmove', onMove)
      canvas.removeEventListener('touchstart', onDown)
      window.removeEventListener('touchend', onUp)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <SectionShell id="atletas" wide>
      <SectionTitle kicker="REDE DE ATLETAS" index={5}>
        {ATLETAS.title}
      </SectionTitle>

      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
        {/* grafo */}
        <div
          ref={wrapRef}
          data-cursor="ring"
          className="relative h-[58vh] min-h-[380px] w-full overflow-hidden rounded-2xl glass"
        >
          <canvas ref={canvasRef} className="absolute inset-0 touch-none" />
          {tooltip && (
            <div
              className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-[130%] whitespace-nowrap rounded-lg glass-strong px-3 py-2"
              style={{ left: tooltip.x, top: tooltip.y }}
            >
              <div className="font-display text-sm uppercase text-white">{tooltip.label}</div>
              <div className="text-xs text-volt">{tooltip.sub}</div>
            </div>
          )}
          <div className="pointer-events-none absolute bottom-3 left-4 text-[10px] uppercase tracking-[0.25em] text-muted">
            passe o mouse · arraste os nós
          </div>
        </div>

        {/* chips flutuantes */}
        <div className="flex flex-row flex-wrap gap-3 lg:w-56 lg:flex-col">
          {ATLETAS.chips.map((c, i) => (
            <motion.div
              key={c}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
              className="glass rounded-xl border border-volt/25 px-4 py-3 text-sm font-medium text-white"
            >
              <span className="mr-1 text-volt">▹</span>
              {c}
            </motion.div>
          ))}
        </div>
      </div>

      <p className="mx-auto mt-8 max-w-3xl text-center text-base text-white/70 md:text-lg">
        {ATLETAS.caption}
      </p>
    </SectionShell>
  )
}
