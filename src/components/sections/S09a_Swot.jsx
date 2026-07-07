import SectionShell, { SectionTitle } from '../shared/SectionShell.jsx'
import Reveal, { StaggerGroup, StaggerItem } from '../shared/Reveal.jsx'
import GlassCard from '../shared/GlassCard.jsx'
import { SWOT } from '../../lib/data.js'

export default function SwotSection() {
  return (
    <SectionShell id="analise" wide>
      <SectionTitle kicker="ANÁLISE QUALITATIVA" index={9}>
        {SWOT.title}
      </SectionTitle>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {SWOT.quadrants.map((quadrant, i) => {
          const isVolt = quadrant.tone === 'volt'
          const accentText = isVolt ? 'text-volt' : 'text-danger'
          const accentBorder = isVolt ? 'border-volt' : 'border-danger'
          const accentBg = isVolt ? 'bg-volt/5' : 'bg-danger/5'
          const accentBadge = isVolt
            ? 'border-volt/40 bg-volt/10 text-volt'
            : 'border-danger/40 bg-danger/10 text-danger'
          const arrow = isVolt ? '▲' : '▼'

          return (
            <Reveal key={quadrant.key} delay={i * 0.12} y={40} className="h-full">
              <GlassCard
                className={`h-full border-l-4 ${accentBorder} ${accentBg} p-6 sm:p-7`}
                tilt
              >
                <div className="flex items-center justify-between gap-4">
                  <h3
                    className={`font-display text-2xl uppercase leading-none sm:text-3xl ${accentText}`}
                  >
                    {quadrant.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${accentBadge}`}
                  >
                    {arrow}
                  </span>
                </div>

                <StaggerGroup className="mt-5 space-y-3">
                  {quadrant.items.map((item, j) => (
                    <StaggerItem
                      key={j}
                      className="flex items-start gap-3 text-[0.95rem] leading-snug text-white/85"
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full ${
                          isVolt ? 'bg-volt' : 'bg-danger'
                        }`}
                      />
                      <span>{item}</span>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </GlassCard>
            </Reveal>
          )
        })}
      </div>
    </SectionShell>
  )
}
