import { EMPRESA } from '../../lib/data.js'
import SectionShell, { SectionTitle } from '../shared/SectionShell.jsx'
import Reveal, { StaggerGroup, StaggerItem } from '../shared/Reveal.jsx'
import CountUp from '../shared/CountUp.jsx'
import GlassCard from '../shared/GlassCard.jsx'
import Highlight from '../shared/Highlight.jsx'
import Photo from '../shared/Photo.jsx'
import { unsplash, BG } from '../../lib/images.js'

export default function Empresa() {
  return (
    <SectionShell id="empresa" wide>
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT — title + paragraph */}
        <div>
          <SectionTitle kicker="A EMPRESA" index={2} align="left">
            {EMPRESA.title}
          </SectionTitle>
          <Reveal delay={0.1} y={40} className="mt-8">
            <p className="text-lg leading-relaxed text-white/80 max-w-prose">
              {EMPRESA.paragraph}
            </p>
          </Reveal>
          <Reveal delay={0.18} y={30} className="mt-8">
            <Photo
              src="/camisas/GymSharkGym.jpg"
              alt="Gymshark Gym"
              ratio="aspect-[16/9]"
              className="w-full"
            />
          </Reveal>
        </div>

        {/* RIGHT — 2x2 stat cards */}
        <div>
          <StaggerGroup className="grid grid-cols-2 gap-4">
            {EMPRESA.stats.map((stat, i) => (
              <StaggerItem key={i}>
                <GlassCard className="p-6 h-full flex flex-col justify-center" tilt>
                  {stat.numeric != null && stat.suffix ? (
                    <CountUp
                      value={stat.numeric}
                      suffix={stat.suffix}
                      className="font-display text-4xl md:text-5xl text-volt"
                    />
                  ) : (
                    <div className="font-display text-3xl md:text-4xl text-white">
                      {stat.value}
                    </div>
                  )}
                  <div className="mt-2 text-sm text-muted">{stat.label}</div>
                </GlassCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* BELOW — full-width highlight strip */}
        <div className="md:col-span-2">
          <Reveal delay={0.15} y={30}>
            <div
              className="glass border-l-4 border-volt rounded-xl p-5 text-lg leading-relaxed text-white/85"
              data-cursor="ring"
            >
              <Highlight
                text={EMPRESA.highlight}
                tokens={['£1 bilhão', '~US$ 1,45 bi', '~70%']}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  )
}
