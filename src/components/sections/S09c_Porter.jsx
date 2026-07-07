import { PORTER } from '../../lib/data.js'
import { motion } from 'framer-motion'
import SectionShell, { SectionTitle } from '../shared/SectionShell.jsx'
import Reveal from '../shared/Reveal.jsx'
import GlassCard from '../shared/GlassCard.jsx'

const EASE = [0.16, 1, 0.3, 1]

// classe do chip de intensidade conforme o badge
function badgeClass(badge) {
  return /(Alta|Alto)/.test(badge)
    ? 'bg-danger/15 text-danger border-danger/40'
    : 'bg-steel/20 text-steel border-steel/40'
}

// mapeia cada força pela sua posição
function forceAt(pos) {
  return PORTER.forces.find((f) => f.pos === pos)
}

// posição no grid 3x3 (row / col) para cada força
const CELLS = {
  top: 'col-start-2 row-start-1',
  left: 'col-start-1 row-start-2',
  center: 'col-start-2 row-start-2',
  right: 'col-start-3 row-start-2',
  bottom: 'col-start-2 row-start-3',
}

function OuterForce({ pos, delay = 0 }) {
  const force = forceAt(pos)
  if (!force) return null
  return (
    <div className={`${CELLS[pos]} min-w-0`}>
      <Reveal delay={delay} y={30}>
        <GlassCard className="h-full p-5 md:p-6" tilt>
          <div className="flex items-start justify-between gap-3 mb-3">
            <h3 className="font-display uppercase text-xl md:text-2xl leading-none text-white tracking-tight">
              {force.label}
            </h3>
            <span
              className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${badgeClass(
                force.badge
              )}`}
            >
              {force.badge}
            </span>
          </div>
          <p className="text-sm text-muted leading-relaxed">{force.note}</p>
        </GlassCard>
      </Reveal>
    </div>
  )
}

// barra conectora volt que aponta da borda em direção ao centro
function Connector({ orientation, delay = 0 }) {
  const horizontal = orientation === 'left' || orientation === 'right'
  const gradient =
    orientation === 'left'
      ? 'bg-gradient-to-r from-volt/0 via-volt/50 to-volt'
      : orientation === 'right'
      ? 'bg-gradient-to-l from-volt/0 via-volt/50 to-volt'
      : orientation === 'top'
      ? 'bg-gradient-to-b from-volt/0 via-volt/50 to-volt'
      : 'bg-gradient-to-t from-volt/0 via-volt/50 to-volt'

  const originClass = {
    left: 'origin-right',
    right: 'origin-left',
    top: 'origin-bottom',
    bottom: 'origin-top',
  }[orientation]

  const scaleProp = horizontal ? 'scaleX' : 'scaleY'

  return (
    <div
      className={`absolute ${
        horizontal
          ? 'top-1/2 -translate-y-1/2 h-[3px] w-[18%]'
          : 'left-1/2 -translate-x-1/2 w-[3px] h-[18%]'
      } ${
        orientation === 'left'
          ? 'left-[18%]'
          : orientation === 'right'
          ? 'right-[18%]'
          : orientation === 'top'
          ? 'top-[18%]'
          : 'bottom-[18%]'
      } pointer-events-none`}
    >
      <motion.div
        className={`h-full w-full rounded-full ${gradient} ${originClass}`}
        style={{ boxShadow: '0 0 12px rgba(46,123,255,0.55)' }}
        initial={{ [scaleProp]: 0, opacity: 0 }}
        whileInView={{ [scaleProp]: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, delay, ease: EASE }}
      />
      {/* ponta apontando para o centro */}
      <motion.span
        className={`absolute h-2 w-2 rotate-45 border-volt ${
          orientation === 'left'
            ? 'right-0 top-1/2 -translate-y-1/2 border-r-2 border-t-2'
            : orientation === 'right'
            ? 'left-0 top-1/2 -translate-y-1/2 border-l-2 border-b-2'
            : orientation === 'top'
            ? 'bottom-0 left-1/2 -translate-x-1/2 border-b-2 border-r-2'
            : 'top-0 left-1/2 -translate-x-1/2 border-l-2 border-t-2'
        }`}
        style={{ boxShadow: '0 0 8px rgba(46,123,255,0.7)' }}
        initial={{ opacity: 0, scale: 0.4 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.4, delay: delay + 0.5, ease: EASE }}
      />
    </div>
  )
}

export default function PorterSection() {
  const center = forceAt('center')

  return (
    <SectionShell id="porter" wide>
      <SectionTitle kicker="ANÁLISE QUALITATIVA" index={9}>
        {PORTER.title}
      </SectionTitle>

      <Reveal y={40}>
        <div className="relative">
          {/* conectores volt apontando para o centro */}
          <div className="absolute inset-0 z-0 hidden md:block pointer-events-none">
            <Connector orientation="top" delay={0.2} />
            <Connector orientation="left" delay={0.3} />
            <Connector orientation="right" delay={0.4} />
            <Connector orientation="bottom" delay={0.5} />
          </div>

          {/* cruz clássica 3x3 */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 md:grid-rows-3 gap-4">
            <OuterForce pos="top" delay={0.1} />
            <OuterForce pos="left" delay={0.2} />

            {/* CENTRO: rivalidade que pulsa */}
            <div className={`${CELLS.center} min-w-0`}>
              <Reveal delay={0.15} y={30}>
                <div className="relative h-full">
                  {/* camada de glow pulsante */}
                  <motion.div
                    aria-hidden
                    className="absolute -inset-1 rounded-2xl bg-volt/20 blur-xl"
                    animate={{ opacity: [0.25, 0.6, 0.25], scale: [0.98, 1.02, 0.98] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <GlassCard
                    className="relative h-full p-5 md:p-6 border border-volt/40 animate-heartbeat"
                    strong
                    tilt
                    glowColor="rgba(46,123,255,0.55)"
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h3 className="font-display uppercase text-2xl md:text-3xl leading-none text-volt text-volt-glow tracking-tight">
                        {center.label}
                      </h3>
                      <span
                        className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${badgeClass(
                          center.badge
                        )}`}
                      >
                        {center.badge}
                      </span>
                    </div>
                    <p className="text-sm text-white/80 leading-relaxed">{center.note}</p>
                  </GlassCard>
                </div>
              </Reveal>
            </div>

            <OuterForce pos="right" delay={0.25} />
            <OuterForce pos="bottom" delay={0.3} />
          </div>
        </div>
      </Reveal>

      {/* fechamento */}
      <Reveal delay={0.2} y={30} className="mt-10 md:mt-14">
        <div className="glass-strong rounded-2xl border border-volt/25 px-6 py-6 md:px-10 md:py-8">
          <p className="text-lg md:text-2xl font-semibold leading-snug text-white">
            {PORTER.takeaway.split('MARCA/COMUNIDADE').map((part, i, arr) => (
              <span key={i}>
                {part}
                {i < arr.length - 1 && <span className="text-volt">MARCA/COMUNIDADE</span>}
              </span>
            ))}
          </p>
        </div>
      </Reveal>
    </SectionShell>
  )
}
