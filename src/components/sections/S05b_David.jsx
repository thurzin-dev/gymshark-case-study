import { useCallback, useEffect, useRef, useState } from 'react'
import SectionShell, { SectionTitle } from '../shared/SectionShell.jsx'
import Reveal, { StaggerGroup, StaggerItem } from '../shared/Reveal.jsx'
import Photo from '../shared/Photo.jsx'
import { DAVID } from '../../lib/data.js'
import { unsplash } from '../../lib/images.js'

const imgSrc = (id, w = 800) => (id && id.startsWith('/') ? id : unsplash(id, w))

// Silhueta estilizada (PLACEHOLDER — troque por uma imagem depois).
// build: 'thin' (magro) | 'v' (físico em V). Sem foto real/copyright.
function Figure({ build, fill }) {
  const shoulder = build === 'v' ? 62 : 34
  const waist = build === 'v' ? 24 : 30
  const armW = build === 'v' ? 17 : 11
  const legW = build === 'v' ? 21 : 15
  const torso = `M${100 - shoulder},80 Q${100 - shoulder - 4},120 ${100 - waist},172 L${100 + waist},172 Q${100 + shoulder + 4},120 ${100 + shoulder},80 Z`
  return (
    <svg viewBox="0 0 200 300" className="h-full w-full" aria-hidden="true">
      {/* pernas */}
      <line x1={100 - waist + 6} y1="168" x2={100 - 18} y2="290" stroke={fill} strokeWidth={legW} strokeLinecap="round" />
      <line x1={100 + waist - 6} y1="168" x2={100 + 18} y2="290" stroke={fill} strokeWidth={legW} strokeLinecap="round" />
      {/* braços */}
      <line x1={100 - shoulder + 4} y1="86" x2={100 - shoulder - 8} y2="176" stroke={fill} strokeWidth={armW} strokeLinecap="round" />
      <line x1={100 + shoulder - 4} y1="86" x2={100 + shoulder + 8} y2="176" stroke={fill} strokeWidth={armW} strokeLinecap="round" />
      {/* tronco */}
      <path d={torso} fill={fill} />
      {/* pescoço + cabeça */}
      <rect x="93" y="60" width="14" height="18" rx="5" fill={fill} />
      <circle cx="100" cy="42" r="20" fill={fill} />
    </svg>
  )
}

function BeforeAfter() {
  const [pos, setPos] = useState(50)
  const ref = useRef(null)
  const dragging = useRef(false)

  const setFromX = useCallback((clientX) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }, [])

  useEffect(() => {
    const move = (e) => {
      if (!dragging.current) return
      setFromX(e.touches ? e.touches[0].clientX : e.clientX)
    }
    const up = () => (dragging.current = false)
    window.addEventListener('mousemove', move)
    window.addEventListener('touchmove', move, { passive: true })
    window.addEventListener('mouseup', up)
    window.addEventListener('touchend', up)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('touchmove', move)
      window.removeEventListener('mouseup', up)
      window.removeEventListener('touchend', up)
    }
  }, [setFromX])

  const start = (e) => {
    dragging.current = true
    setFromX(e.touches ? e.touches[0].clientX : e.clientX)
  }

  return (
    <div>
      <div
        ref={ref}
        onMouseDown={start}
        onTouchStart={start}
        data-cursor="ring"
        className="relative mx-auto aspect-[3/4] w-full max-w-sm cursor-ew-resize overflow-hidden rounded-2xl glass no-select"
      >
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(70% 60% at 50% 30%, rgba(46,123,255,0.12), transparent 70%)' }}
        />
        {/* base: DEPOIS (físico em V, azul) */}
        <div className="absolute inset-0 flex items-end justify-center pb-4">
          <div className="h-[88%]">
            <Figure build="v" fill="#4D9BFF" />
          </div>
        </div>
        {/* topo: ANTES (magro, cinza) — recortado até `pos` */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <div className="absolute inset-0 bg-ink-900/55" />
          <div className="absolute inset-0 flex items-end justify-center pb-4">
            <div className="h-[88%]">
              <Figure build="thin" fill="#5B6472" />
            </div>
          </div>
        </div>

        {/* rótulos */}
        <span className="absolute bottom-3 left-3 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white/80">
          {DAVID.beforeLabel}
        </span>
        <span className="absolute bottom-3 right-3 rounded-full bg-blue px-3 py-1 text-xs font-semibold uppercase tracking-widest text-ink-900">
          {DAVID.afterLabel}
        </span>

        {/* divisor + handle */}
        <div className="absolute inset-y-0" style={{ left: `${pos}%` }}>
          <div className="absolute inset-y-0 -translate-x-1/2 border-l-2 border-blue-bright" style={{ boxShadow: '0 0 14px rgba(46,123,255,0.8)' }} />
          <div className="absolute top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink-900 bg-blue-bright grid place-items-center text-ink-900 shadow-volt-lg">
            <span className="text-sm font-bold">↔</span>
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] uppercase tracking-[0.25em] text-muted">
        Ilustração placeholder · arraste para comparar
      </p>
    </div>
  )
}

export default function David() {
  return (
    <SectionShell id="david" wide>
      <div className="grid items-start gap-10 lg:grid-cols-2">
        {/* ESQUERDA: FOTO principal (3:4) + slider antes/depois (secundário) */}
        <div className="space-y-6">
          <Reveal y={40}>
            <Photo
              src={imgSrc(DAVID.photo, 800)}
              fallback={imgSrc(DAVID.photoFallback, 800)}
              alt="David Laid"
              label={DAVID.photoLabel}
              className="mx-auto w-full max-w-sm"
            >
              <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                <div className="font-display text-2xl uppercase leading-none text-white">David Laid</div>
                <div className="mt-1 text-sm font-medium text-blue-bright">
                  Diretor Criativo de Lifting · Gymshark
                </div>
              </div>
            </Photo>
          </Reveal>

          <Reveal y={30} delay={0.12}>
            <div className="mx-auto max-w-sm">
              <div className="mb-2 text-[11px] uppercase tracking-[0.3em] text-muted">
                Transformação (silhueta) · elemento secundário
              </div>
              <div className="mx-auto max-w-[220px]">
                <BeforeAfter />
              </div>
            </div>
          </Reveal>
        </div>

        {/* DIREITA: título + fatos + citação */}
        <div>
          <SectionTitle kicker={DAVID.kicker} index="5.1">
            {DAVID.title}
          </SectionTitle>

          <StaggerGroup className="mt-2 flex flex-col gap-3">
            {DAVID.facts.map((f, i) => (
              <StaggerItem key={i}>
                <div className="flex items-start gap-3 rounded-xl glass p-4">
                  <span className="mt-1 h-2.5 w-2.5 flex-none rounded-sm bg-blue-bright" style={{ boxShadow: '0 0 10px rgba(46,123,255,0.8)' }} />
                  <span className="leading-relaxed text-white/85">{f}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal delay={0.15} y={30} className="mt-6">
            <blockquote className="border-l-4 border-blue pl-5">
              <p className="text-xl italic leading-snug text-white/90 md:text-2xl">
                “{DAVID.quote}”
              </p>
              <footer className="mt-3 text-base">
                <span className="text-white/50">— </span>
                <span className="font-semibold not-italic text-blue-bright">{DAVID.quoteAuthor}</span>
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  )
}
