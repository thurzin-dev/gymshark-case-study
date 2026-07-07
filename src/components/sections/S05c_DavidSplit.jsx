import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionShell, { SectionTitle } from '../shared/SectionShell.jsx'
import Reveal from '../shared/Reveal.jsx'
import { DAVID_SPLIT } from '../../lib/data.js'
import { IconBarbell, IconPlate } from '../shared/Icons.jsx'

export default function DavidSplit() {
  const [active, setActive] = useState(0)
  const day = DAVID_SPLIT.days[active]

  return (
    <SectionShell id="treino" wide>
      <SectionTitle kicker="TREINE COMO O DAVID LAID" index="5.2">
        {DAVID_SPLIT.title}
      </SectionTitle>

      {/* abas dos dias */}
      <Reveal y={30}>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          {DAVID_SPLIT.days.map((d, i) => {
            const on = i === active
            return (
              <button
                key={d.day}
                onClick={() => setActive(i)}
                data-cursor="ring"
                className={`rounded-xl border px-2 py-3 text-center font-display uppercase tracking-wide transition-colors ${
                  on
                    ? 'border-blue bg-blue text-ink-900 shadow-volt'
                    : d.rest
                      ? 'border-white/10 bg-white/[0.03] text-muted'
                      : 'border-white/10 bg-white/[0.03] text-white/70 hover:border-blue/50 hover:text-white'
                }`}
              >
                <span className="text-lg">{d.day}</span>
              </button>
            )
          })}
        </div>
      </Reveal>

      {/* card do dia ativo (cross-fade limpo, sem piscar) */}
      <div className="relative mt-6 min-h-[200px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className={`relative overflow-hidden rounded-2xl glass-strong p-7 md:p-10 ${
              day.rest ? '' : 'border-l-4 border-blue'
            }`}
          >
            <div className="flex items-start gap-5">
              {/* ícone de academia */}
              <motion.div
                whileHover={{ rotate: day.rest ? 0 : -8 }}
                className="grid h-16 w-16 flex-none place-items-center rounded-xl bg-blue/10 text-blue-bright"
              >
                {day.rest ? (
                  <IconPlate className="h-8 w-8 animate-[spin_9s_linear_infinite]" />
                ) : (
                  <motion.span
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <IconBarbell className="h-9 w-9" />
                  </motion.span>
                )}
              </motion.div>

              <div>
                <div className="text-xs uppercase tracking-[0.35em] text-blue-bright">
                  {day.day}
                </div>
                <h3 className="mt-1 font-display text-3xl uppercase leading-none text-white md:text-5xl">
                  {day.focus}
                </h3>
                {day.detail && (
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
                    {day.detail}
                  </p>
                )}
                {day.rest && (
                  <p className="mt-4 text-base text-muted">Recuperação — o músculo cresce no descanso.</p>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* nota */}
      <Reveal delay={0.1} y={16} className="mt-6">
        <p className="border-t border-white/10 pt-4 text-sm text-muted">{DAVID_SPLIT.note}</p>
      </Reveal>
    </SectionShell>
  )
}
