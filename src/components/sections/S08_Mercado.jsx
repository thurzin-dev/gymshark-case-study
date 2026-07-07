import { MERCADO } from '../../lib/data.js'
import SectionShell, { SectionTitle } from '../shared/SectionShell.jsx'
import Reveal, { StaggerGroup, StaggerItem } from '../shared/Reveal.jsx'
import GlassCard from '../shared/GlassCard.jsx'
import Highlight from '../shared/Highlight.jsx'
import { motion } from 'framer-motion'
import { useStatic } from '../../hooks/useStatic.js'

const MAX = 166

export default function Mercado() {
  const stat = useStatic()
  return (
    <SectionShell id="mercado" wide>
      <SectionTitle kicker="MERCADO & CONCORRÊNCIA" index={8}>
        {MERCADO.title}
      </SectionTitle>

      {/* SCALE COMPARISON — linear horizontal bars */}
      <Reveal delay={0.05} className="mt-10 md:mt-14">
        <div className="space-y-7 md:space-y-9">
          {MERCADO.bars.map((bar, i) => {
            const pct = (bar.value / MAX) * 100
            return (
              <div key={bar.name} className="w-full">
                <div className="mb-2 flex items-baseline gap-3">
                  <span
                    className={
                      'font-display text-2xl md:text-3xl uppercase tracking-wide ' +
                      (bar.highlight ? 'text-volt text-volt-glow' : 'text-white')
                    }
                  >
                    {bar.name}
                  </span>
                  {bar.highlight && (
                    <span className="font-display text-sm md:text-base text-volt uppercase tracking-widest">
                      ▲ Gymshark
                    </span>
                  )}
                </div>

                <div className="relative h-9 md:h-11 w-full rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    initial={stat ? { width: pct + '%' } : { width: 0 }}
                    whileInView={{ width: pct + '%' }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 1.1,
                      delay: 0.25 + i * 0.25,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ minWidth: bar.highlight ? '3rem' : undefined }}
                    className={
                      'relative h-full rounded-full flex items-center justify-end pr-3 md:pr-4 ' +
                      (bar.highlight
                        ? 'bg-volt shadow-[0_0_28px_rgba(46,123,255,0.75)]'
                        : 'bg-steel')
                    }
                  >
                    <span
                      className={
                        'whitespace-nowrap font-body text-xs md:text-sm font-semibold ' +
                        (bar.highlight ? 'text-ink-900' : 'text-white')
                      }
                    >
                      {bar.display}
                    </span>
                  </motion.div>
                </div>
              </div>
            )
          })}
        </div>
      </Reveal>

      {/* Caption cards */}
      <StaggerGroup className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
        {MERCADO.cards.map((card, i) => (
          <StaggerItem key={i}>
            <GlassCard className="p-6 h-full" tilt>
              <p className="font-body text-base md:text-lg text-white whitespace-pre-line leading-relaxed">
                {card}
              </p>
            </GlassCard>
          </StaggerItem>
        ))}
      </StaggerGroup>

      {/* Quote */}
      <Reveal delay={0.1} className="mt-12">
        <blockquote className="border-l-4 border-volt pl-6 md:pl-8 py-2">
          <p className="font-display text-2xl md:text-4xl leading-tight uppercase text-white">
            {MERCADO.quote}
          </p>
          <footer className="mt-3 font-body text-base md:text-lg text-volt">
            — {MERCADO.quoteAuthor}
          </footer>
        </blockquote>
      </Reveal>

      {/* Closing point */}
      <Reveal delay={0.15} className="mt-12">
        <p className="font-display text-3xl md:text-5xl leading-tight uppercase text-white">
          <Highlight
            text={MERCADO.point}
            tokens={['MARCA e COMUNIDADE']}
            className="text-volt"
          />
        </p>
      </Reveal>
    </SectionShell>
  )
}
