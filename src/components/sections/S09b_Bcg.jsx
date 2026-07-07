import { useState } from 'react'
import { motion } from 'framer-motion'
import { BCG } from '../../lib/data.js'
import SectionShell, { SectionTitle } from '../shared/SectionShell.jsx'
import Reveal from '../shared/Reveal.jsx'

const WATERMARKS = [
  { label: 'Estrela', pos: 'top-3 left-4' },
  { label: 'Vaca Leiteira', pos: 'bottom-3 left-4' },
  { label: 'Ponto de Interrogação', pos: 'top-3 right-4 text-right' },
  { label: 'Abacaxi', pos: 'bottom-3 right-4 text-right' },
]

export default function BcgSection() {
  const [hovered, setHovered] = useState(null)

  return (
    <SectionShell id="bcg" wide>
      <SectionTitle kicker="ANÁLISE QUALITATIVA" index={9}>
        {BCG.title}
      </SectionTitle>

      <Reveal y={40}>
        <div className="flex flex-col items-center gap-6 md:gap-10 lg:flex-row lg:items-stretch lg:justify-center">
          {/* Y axis label */}
          <div className="hidden lg:flex items-center">
            <span className="-rotate-90 whitespace-nowrap font-display uppercase tracking-[0.25em] text-xs text-steel">
              {BCG.axisY}
            </span>
          </div>

          <div className="w-full max-w-[560px]">
            {/* mobile Y label */}
            <div className="mb-3 text-center lg:hidden">
              <span className="font-display uppercase tracking-[0.25em] text-[10px] text-steel">
                {BCG.axisY}
              </span>
            </div>

            {/* PLOT AREA */}
            <div className="relative w-full max-w-[560px] aspect-square mx-auto overflow-visible rounded-2xl border border-white/10 glass">
              {/* dividing lines */}
              <div className="pointer-events-none absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-white/10" />
              <div className="pointer-events-none absolute top-1/2 left-0 right-0 h-px -translate-y-1/2 bg-white/10" />

              {/* quadrant watermarks */}
              {WATERMARKS.map((w) => (
                <span
                  key={w.label}
                  className={`pointer-events-none absolute ${w.pos} max-w-[46%] font-display uppercase leading-none text-lg sm:text-2xl text-white/10`}
                >
                  {w.label}
                </span>
              ))}

              {/* bubbles */}
              {BCG.bubbles.map((bubble, i) => {
                const isHover = hovered === i
                const isEmpty = bubble.tone === 'empty'
                const onLeft = bubble.gx < 0.5
                const onTop = bubble.gy < 0.5

                const disc =
                  bubble.tone === 'volt'
                    ? 'bg-volt text-ink-900 shadow-[0_0_40px_-6px_rgba(46,123,255,0.6)]'
                    : bubble.tone === 'steel'
                    ? 'bg-steel text-white shadow-[0_0_36px_-10px_rgba(91,100,114,0.7)]'
                    : 'border-2 border-dashed border-white/25 text-white/40 bg-transparent'

                return (
                  <div
                    key={bubble.key}
                    className="absolute z-10"
                    style={{
                      left: `${bubble.gx * 100}%`,
                      top: `${bubble.gy * 100}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <motion.div
                      data-cursor="ring"
                      onMouseEnter={() => setHovered(i)}
                      onMouseLeave={() => setHovered(null)}
                      animate={{ y: [0, -10, 0] }}
                      transition={{
                        duration: 3.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: i * 0.4,
                      }}
                      className="relative"
                    >
                      <motion.div
                        animate={{ scale: isHover ? 1.15 : 1 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                        className={`grid h-20 w-20 sm:h-24 sm:w-24 place-items-center rounded-full text-center ${disc}`}
                      >
                        <span className="px-2 font-display uppercase leading-none text-[10px] sm:text-xs">
                          {bubble.quadrantLabel}
                        </span>
                      </motion.div>

                      {/* tooltip */}
                      {isHover && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9, y: 6 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{ duration: 0.22, ease: 'easeOut' }}
                          className={`glass-strong pointer-events-none absolute z-30 w-56 rounded-xl p-3 ${
                            onLeft ? 'left-full ml-3' : 'right-full mr-3'
                          } ${onTop ? 'top-0' : 'bottom-0'}`}
                        >
                          {!isEmpty && (
                            <p className="mb-1 font-display uppercase leading-tight text-sm text-volt">
                              {bubble.title}
                            </p>
                          )}
                          <p className="text-xs leading-snug text-white/80">{bubble.note}</p>
                        </motion.div>
                      )}
                    </motion.div>
                  </div>
                )
              })}
            </div>

            {/* X axis label */}
            <div className="mt-4 text-center">
              <span className="font-display uppercase tracking-[0.2em] text-[10px] sm:text-xs text-steel">
                {BCG.axisX}
              </span>
            </div>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  )
}
