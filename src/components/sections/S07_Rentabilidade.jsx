import { RENTABILIDADE } from '../../lib/data.js'
import SectionShell, { SectionTitle } from '../shared/SectionShell.jsx'
import Reveal, { StaggerGroup, StaggerItem } from '../shared/Reveal.jsx'
import CountUp from '../shared/CountUp.jsx'
import GlassCard from '../shared/GlassCard.jsx'

export default function Rentabilidade() {
  const [voltPanel, dangerPanel] = RENTABILIDADE.panels

  return (
    <SectionShell id="rentabilidade" wide>
      <SectionTitle kicker="RENTABILIDADE" index={7}>
        {RENTABILIDADE.title}
      </SectionTitle>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {/* LEFT: two contrasting panels stacked */}
        <div className="flex flex-col gap-6">
          {/* panel[0] — volt, pulsing glow */}
          <Reveal delay={0} y={40}>
            <GlassCard className="relative overflow-hidden p-8" tilt strong>
              <div
                className="animate-heartbeat pointer-events-none absolute -inset-8 -z-10 rounded-full bg-volt/20 blur-3xl"
                aria-hidden="true"
              />
              <CountUp
                value={voltPanel.value}
                decimals={voltPanel.decimals}
                prefix={voltPanel.prefix}
                suffix={voltPanel.suffix}
                className="font-display text-5xl text-volt md:text-6xl"
              />
              <p className="mt-4 text-base text-white/70 md:text-lg">
                {voltPanel.label}
              </p>
            </GlassCard>
          </Reveal>

          {/* panel[1] — danger */}
          <Reveal delay={0.1} y={40}>
            <GlassCard className="relative overflow-hidden p-8" tilt strong>
              <div
                className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-danger/15 blur-3xl"
                aria-hidden="true"
              />
              <CountUp
                value={dangerPanel.value}
                prefix={dangerPanel.prefix}
                suffix={dangerPanel.suffix}
                className="font-display text-5xl text-danger md:text-6xl"
              />
              <p className="mt-4 text-base text-white/70 md:text-lg">
                {dangerPanel.label}
              </p>
            </GlassCard>
          </Reveal>
        </div>

        {/* RIGHT: reasons card */}
        <Reveal delay={0.15} y={40}>
          <GlassCard className="h-full p-8" tilt strong>
            <h3 className="font-display text-xl text-white">
              {RENTABILIDADE.reasonTitle}
            </h3>
            <StaggerGroup className="mt-6 flex flex-col gap-4">
              {RENTABILIDADE.reasons.map((reason, i) => (
                <StaggerItem key={i} className="flex items-start gap-3">
                  <span
                    className="mt-2 h-2.5 w-2.5 flex-none bg-volt"
                    aria-hidden="true"
                  />
                  <span className="text-white/80">{reason}</span>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </GlassCard>
        </Reveal>
      </div>

      {/* BELOW: blockquote */}
      <Reveal delay={0.1} y={40} className="mt-10">
        <blockquote className="border-l-4 border-volt pl-5">
          <p className="text-xl italic text-white/90 md:text-2xl">
            {RENTABILIDADE.quote}
          </p>
          <footer className="mt-4 text-lg">
            <span className="text-white/60">— </span>
            <span className="font-semibold not-italic text-volt">
              {RENTABILIDADE.quoteAuthor}
            </span>
          </footer>
        </blockquote>
      </Reveal>
    </SectionShell>
  )
}
