import { NUMEROS } from '../../lib/data.js'
import SectionShell, { SectionTitle } from '../shared/SectionShell.jsx'
import Reveal, { StaggerGroup, StaggerItem } from '../shared/Reveal.jsx'
import CountUp from '../shared/CountUp.jsx'
import GlassCard from '../shared/GlassCard.jsx'
import { motion } from 'framer-motion'
import { useStatic } from '../../hooks/useStatic.js'

const MAX_VALUE = 646

export default function Numeros() {
  const bars = NUMEROS.revenueBars
  const stat = useStatic()

  return (
    <SectionShell id="numeros" wide>
      <SectionTitle kicker="NÚMEROS & CRESCIMENTO" index={6}>
        {NUMEROS.title}
      </SectionTitle>

      {/* (a) ANIMATED BAR CHART */}
      <Reveal delay={0.05} y={40} className="mt-10 md:mt-14">
        <div className="glass-strong rounded-2xl p-5 sm:p-8">
          <div
            className="flex items-end justify-between gap-2 sm:gap-4 md:gap-8"
            style={{ height: 300 }}
          >
            {bars.map((bar, i) => {
              const isRecord = bar.value === MAX_VALUE
              const pct = (bar.value / MAX_VALUE) * 100
              return (
                <div
                  key={bar.year}
                  className="flex h-full flex-1 flex-col items-center justify-end"
                >
                  {/* PR pulse no recorde */}
                  {isRecord && (
                    <span className="mb-1 inline-flex items-center rounded-full bg-blue px-2 py-0.5 font-display text-[10px] uppercase tracking-widest text-ink-900 animate-pr-pulse">
                      PR
                    </span>
                  )}
                  {/* value on top */}
                  <div className="mb-2 text-center leading-none">
                    <CountUp
                      value={bar.value}
                      prefix="£"
                      suffix=" mi"
                      className={
                        'font-display text-base sm:text-xl md:text-2xl ' +
                        (isRecord ? 'text-volt text-volt-glow' : 'text-volt')
                      }
                    />
                  </div>

                  {/* growing bar */}
                  <div className="flex w-full flex-1 items-end justify-center">
                    <motion.div
                      initial={stat ? { height: pct + '%' } : { height: 0 }}
                      whileInView={{ height: pct + '%' }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.9,
                        delay: 0.15 + i * 0.15,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="w-full max-w-[64px] rounded-t-md sm:max-w-[80px]"
                      style={{
                        background: isRecord
                          ? 'linear-gradient(180deg, #2E7BFF 0%, #0A3D9E 100%)'
                          : 'linear-gradient(180deg, rgba(46,123,255,0.85) 0%, rgba(46,123,255,0.25) 100%)',
                        boxShadow: isRecord
                          ? '0 0 28px 4px rgba(46,123,255,0.55), 0 0 60px 8px rgba(46,123,255,0.25)'
                          : 'none',
                      }}
                    />
                  </div>

                  {/* year below */}
                  <div className="mt-3 font-display text-sm text-muted sm:text-base md:text-lg">
                    {bar.year}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Reveal>

      {/* callout */}
      <Reveal delay={0.2} y={24} className="mt-6 flex justify-center">
        <span className="inline-block rounded-full border border-volt/40 bg-volt/10 px-5 py-2 font-display text-sm uppercase tracking-wide text-volt sm:text-base">
          {NUMEROS.callout}
        </span>
      </Reveal>

      {/* (b) KPI TILES */}
      <StaggerGroup className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
        {NUMEROS.kpis.map((kpi, i) => (
          <StaggerItem key={i}>
            <GlassCard className="flex h-full flex-col items-start p-5 md:p-6" tilt strong>
              <CountUp
                value={kpi.value}
                prefix={kpi.prefix || ''}
                suffix={kpi.suffix || ''}
                decimals={kpi.decimals || 0}
                className="font-display text-3xl text-volt md:text-4xl"
              />
              <div className="mt-2 text-sm text-muted">{kpi.label}</div>
            </GlassCard>
          </StaggerItem>
        ))}
      </StaggerGroup>

      {/* note */}
      <Reveal delay={0.1} y={16} className="mt-10">
        <div className="border-t border-white/10 pt-4 text-xs text-muted">
          {NUMEROS.note}
        </div>
      </Reveal>
    </SectionShell>
  )
}
