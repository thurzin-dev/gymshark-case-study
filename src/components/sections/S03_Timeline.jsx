import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionShell, { SectionTitle } from '../shared/SectionShell.jsx'
import { TIMELINE, TIMELINE_TITLE } from '../../lib/data.js'
import { formatNumber } from '../../lib/format.js'

const LAST = TIMELINE.length - 1

// tween animado sempre que `target` muda (para o contador de receita)
function useTween(target, duration = 800) {
  const [val, setVal] = useState(target ?? 0)
  const fromRef = useRef(target ?? 0)
  const rafRef = useRef(null)
  useEffect(() => {
    if (target == null) return
    const from = fromRef.current
    const start = performance.now()
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(from + (target - from) * eased)
      if (p < 1) rafRef.current = requestAnimationFrame(step)
      else fromRef.current = target
    }
    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [target, duration])
  return val
}

// ---- Ilustração que se transforma: garagem -> prédio -> global ----
function Scene({ stage, index }) {
  const pins = Math.min(6, Math.max(1, index - 4)) // pins acendem no estágio global
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl glass">
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(60% 60% at 50% 30%, rgba(46,123,255,0.08), transparent 70%)' }}
      />
      <svg viewBox="0 0 320 240" className="absolute inset-0 h-full w-full">
        {/* chão */}
        <line x1="20" y1="196" x2="300" y2="196" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
        <AnimatePresence mode="wait">
          {stage === 'garage' && (
            <motion.g key="garage" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.5 }}>
              <rect x="120" y="130" width="80" height="66" fill="#16161A" stroke="#2E7BFF" strokeWidth="2" />
              <path d="M120 130 L160 104 L200 130 Z" fill="#1C1C22" stroke="#2E7BFF" strokeWidth="2" />
              <rect x="134" y="150" width="52" height="46" fill="#0A0A0C" stroke="rgba(46,123,255,0.5)" strokeWidth="1.5" />
              <line x1="134" y1="162" x2="186" y2="162" stroke="rgba(46,123,255,0.35)" />
              <line x1="134" y1="174" x2="186" y2="174" stroke="rgba(46,123,255,0.35)" />
            </motion.g>
          )}
          {stage === 'building' && (
            <motion.g key="building" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5 }}>
              <rect x="118" y="72" width="84" height="124" fill="#16161A" stroke="#2E7BFF" strokeWidth="2" />
              {[0, 1, 2, 3, 4].map((r) =>
                [0, 1, 2].map((c) => (
                  <rect key={`${r}-${c}`} x={130 + c * 22} y={86 + r * 22} width="12" height="12" fill={(r + c) % 2 ? '#2E7BFF' : '#0A0A0C'} opacity={(r + c) % 2 ? 0.8 : 1} />
                )),
              )}
            </motion.g>
          )}
          {stage === 'global' && (
            <motion.g key="global" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.5 }}>
              <circle cx="160" cy="112" r="66" fill="#0E0E12" stroke="#2E7BFF" strokeWidth="2" />
              <ellipse cx="160" cy="112" rx="66" ry="24" fill="none" stroke="rgba(46,123,255,0.3)" />
              <ellipse cx="160" cy="112" rx="28" ry="66" fill="none" stroke="rgba(46,123,255,0.3)" />
              <line x1="94" y1="112" x2="226" y2="112" stroke="rgba(46,123,255,0.3)" />
              {[[130, 86], [188, 96], [150, 132], [200, 128], [120, 120], [176, 150]]
                .slice(0, pins)
                .map(([cx, cy], i) => (
                  <motion.circle
                    key={i}
                    cx={cx}
                    cy={cy}
                    r="4"
                    fill="#2E7BFF"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: [0, 1.6, 1], opacity: 1 }}
                    transition={{ delay: i * 0.12, duration: 0.5 }}
                    style={{ filter: 'drop-shadow(0 0 5px rgba(46,123,255,0.9))' }}
                  />
                ))}
            </motion.g>
          )}
        </AnimatePresence>
      </svg>
      <div className="absolute left-4 top-3 text-[10px] uppercase tracking-[0.25em] text-muted">
        {stage === 'garage' ? 'garagem' : stage === 'building' ? 'sede' : 'global'}
      </div>
    </div>
  )
}

export default function Timeline() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const trackRef = useRef(null)
  const draggingRef = useRef(false)
  const current = TIMELINE[index]
  const rev = useTween(current.revenue)

  const fillPct = (index / LAST) * 100

  const setFromClientX = useCallback((clientX) => {
    const el = trackRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (clientX - r.left) / r.width))
    setIndex(Math.round(ratio * LAST))
  }, [])

  // autoplay
  useEffect(() => {
    if (!playing) return
    if (index >= LAST) {
      setPlaying(false)
      return
    }
    const t = setTimeout(() => setIndex((i) => Math.min(LAST, i + 1)), 1500)
    return () => clearTimeout(t)
  }, [playing, index])

  // drag global listeners
  useEffect(() => {
    const move = (e) => {
      if (!draggingRef.current) return
      const x = e.touches ? e.touches[0].clientX : e.clientX
      setFromClientX(x)
    }
    const up = () => (draggingRef.current = false)
    window.addEventListener('mousemove', move)
    window.addEventListener('touchmove', move, { passive: false })
    window.addEventListener('mouseup', up)
    window.addEventListener('touchend', up)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('touchmove', move)
      window.removeEventListener('mouseup', up)
      window.removeEventListener('touchend', up)
    }
  }, [setFromClientX])

  const startDrag = (e) => {
    draggingRef.current = true
    setPlaying(false)
    const x = e.touches ? e.touches[0].clientX : e.clientX
    setFromClientX(x)
  }

  return (
    <SectionShell id="historia" wide>
      <SectionTitle kicker="LINHA DO TEMPO · 2012 → 2025" index={3}>
        {TIMELINE_TITLE}
      </SectionTitle>

      <div className="grid items-center gap-8 lg:grid-cols-2">
        {/* esquerda: cena + ano + contador */}
        <div>
          <Scene stage={current.stage} index={index} />
          <div className="mt-6 flex items-end justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-muted">Ano</div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.year}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="font-display text-6xl leading-none text-white md:text-7xl"
                >
                  {current.year}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="text-right">
              <div className="text-xs uppercase tracking-[0.3em] text-muted">Receita</div>
              {current.revenue != null ? (
                <div className="font-display text-4xl leading-none text-volt md:text-5xl">
                  £{formatNumber(Math.round(rev))} mi
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.revenueLabel}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="font-display text-2xl leading-tight text-volt md:text-3xl"
                  >
                    {current.revenueLabel}
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
          </div>
        </div>

        {/* direita: card de marco */}
        <div className="relative min-h-[200px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.year}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="glass-strong rounded-2xl border-l-4 border-volt p-6 md:p-8"
            >
              <div className="mb-3 inline-block rounded-full bg-volt px-3 py-1 font-display text-sm text-ink-900">
                {current.year}
              </div>
              <p className="text-lg leading-relaxed text-white/90 md:text-xl">{current.event}</p>
              {current.note && (
                <p className="mt-4 text-sm font-medium uppercase tracking-wide text-volt">
                  {current.note}
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* trilha (loading bar of growth) */}
      <div className="mt-12">
        <div className="mb-4 flex items-center justify-between">
          <button
            onClick={() => {
              if (index >= LAST) setIndex(0)
              setPlaying((p) => !p)
            }}
            data-cursor="ring"
            className="inline-flex items-center gap-2 rounded-full bg-volt px-5 py-2.5 font-display text-sm uppercase tracking-wide text-ink-900 shadow-volt"
          >
            {playing ? '⏸ Pausar' : '▶ Reproduzir'}
          </button>
          <span className="text-xs uppercase tracking-[0.3em] text-muted">
            arraste ou clique nos anos
          </span>
        </div>

        <div className="relative select-none pt-2 no-select">
          {/* track base */}
          <div
            ref={trackRef}
            onMouseDown={startDrag}
            onTouchStart={startDrag}
            data-cursor="ring"
            className="relative h-3 w-full cursor-pointer rounded-full bg-white/10"
          >
            {/* fill volt */}
            <motion.div
              className="absolute left-0 top-0 h-3 rounded-full bg-gradient-to-r from-[#0A3D9E] to-volt"
              style={{ boxShadow: '0 0 14px rgba(46,123,255,0.6)' }}
              animate={{ width: `${fillPct}%` }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            />
            {/* handle */}
            <motion.div
              className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink-900 bg-volt"
              style={{ boxShadow: '0 0 16px rgba(46,123,255,0.9)' }}
              animate={{ left: `${fillPct}%` }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            />
          </div>

          {/* marcadores de ano */}
          <div className="relative mt-3 h-8">
            {TIMELINE.map((t, i) => {
              const active = i === index
              const reached = i <= index
              return (
                <button
                  key={t.year}
                  onClick={() => {
                    setPlaying(false)
                    setIndex(i)
                  }}
                  data-cursor="ring"
                  className="absolute -translate-x-1/2 text-center"
                  style={{ left: `${(i / LAST) * 100}%` }}
                >
                  <span
                    className={`mx-auto mb-1 block h-2 w-2 rounded-full ${reached ? 'bg-volt' : 'bg-white/25'}`}
                  />
                  <span
                    className={`font-display text-xs transition-colors md:text-sm ${
                      active ? 'text-volt' : reached ? 'text-white/70' : 'text-muted'
                    }`}
                  >
                    {t.year}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </SectionShell>
  )
}
