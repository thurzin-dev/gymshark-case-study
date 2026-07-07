import { PESTEL } from '../../lib/data.js'
import SectionShell, { SectionTitle } from '../shared/SectionShell.jsx'
import { StaggerGroup, StaggerItem } from '../shared/Reveal.jsx'
import GlassCard from '../shared/GlassCard.jsx'

export default function PestelSection() {
  return (
    <SectionShell id="pestel" wide>
      <SectionTitle kicker="ANÁLISE QUALITATIVA" index={9}>
        {PESTEL.title}
      </SectionTitle>

      <StaggerGroup className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PESTEL.cards.map((card) => (
          <StaggerItem key={card.name}>
            <GlassCard className="relative min-h-[180px] overflow-hidden p-6">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -right-2 select-none font-display text-[120px] leading-none text-white/5"
              >
                {card.letter}
              </span>

              <div className="relative z-10">
                <h3 className="font-display text-xl uppercase text-volt">{card.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">{card.body}</p>
              </div>
            </GlassCard>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </SectionShell>
  )
}
