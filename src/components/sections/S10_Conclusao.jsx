import { CONCLUSAO } from '../../lib/data.js'
import { motion } from 'framer-motion'
import SectionShell, { SectionTitle } from '../shared/SectionShell.jsx'
import { StaggerGroup, StaggerItem } from '../shared/Reveal.jsx'
import Reveal from '../shared/Reveal.jsx'
import GlassCard from '../shared/GlassCard.jsx'
import SharkFin from '../shared/SharkFin.jsx'

const EASE = [0.16, 1, 0.3, 1]

export default function Conclusao() {
  return (
    <SectionShell id="conclusao" wide>
      <SectionTitle kicker="CONCLUSÃO" index={10}>
        {CONCLUSAO.title}
      </SectionTitle>

      <StaggerGroup className="grid md:grid-cols-2 gap-5">
        {CONCLUSAO.cards.map((card, i) => (
          <StaggerItem key={i}>
            <GlassCard className="p-6 md:p-8 h-full" tilt strong>
              <h3 className="font-display text-xl uppercase text-volt tracking-tight">
                {card.head}
              </h3>
              <p className="mt-3 text-white/80 leading-relaxed">{card.body}</p>
            </GlassCard>
          </StaggerItem>
        ))}
      </StaggerGroup>

      {/* FINISH — a barbatana volt corta a tela horizontalmente */}
      <Reveal className="mt-16 md:mt-24" y={30}>
        <div className="relative w-full overflow-hidden rounded-2xl glass-strong px-6 py-12 md:px-12 md:py-16">
          {/* barbatana que fatia + rastro volt com motion-blur */}
          <div className="relative h-24 md:h-28 mb-8 md:mb-10">
            {/* rastro / streak que desvanece atrás da barbatana */}
            <motion.div
              className="absolute top-1/2 -translate-y-1/2 h-[3px] md:h-[5px] rounded-full"
              style={{
                left: 0,
                right: '58%',
                background:
                  'linear-gradient(90deg, rgba(46,123,255,0) 0%, rgba(46,123,255,0.35) 60%, rgba(46,123,255,0.9) 100%)',
                filter: 'blur(2px)',
              }}
              initial={{ opacity: 0, scaleX: 0, transformOrigin: 'left center' }}
              whileInView={{ opacity: [0, 1, 0.5], scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, ease: EASE }}
            />
            {/* segundo streak mais suave para reforçar o blur */}
            <motion.div
              className="absolute top-1/2 -translate-y-1/2 h-6 md:h-8 rounded-full"
              style={{
                left: 0,
                right: '55%',
                background:
                  'linear-gradient(90deg, rgba(46,123,255,0) 0%, rgba(46,123,255,0.08) 55%, rgba(46,123,255,0.28) 100%)',
                filter: 'blur(10px)',
              }}
              initial={{ opacity: 0, scaleX: 0, transformOrigin: 'left center' }}
              whileInView={{ opacity: [0, 0.8, 0.35], scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, ease: EASE }}
            />

            {/* a barbatana que corta */}
            <motion.div
              className="absolute top-1/2 -translate-y-1/2 drop-shadow-[0_0_20px_rgba(46,123,255,0.6)]"
              style={{ left: '38%' }}
              initial={{ x: -120, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.85, ease: EASE }}
            >
              <SharkFin fill="#2E7BFF" width={90} />
            </motion.div>
          </div>

          {/* linha final */}
          <p className="font-display uppercase text-3xl md:text-5xl text-white leading-[0.95] tracking-tight">
            {CONCLUSAO.finish.replace(' 230+ países.', '')}
            <span className="text-volt">230+ países</span>.
          </p>
        </div>
      </Reveal>
    </SectionShell>
  )
}
