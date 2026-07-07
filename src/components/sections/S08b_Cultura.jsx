import { motion } from 'framer-motion'
import SectionShell, { SectionTitle } from '../shared/SectionShell.jsx'
import { StaggerGroup, StaggerItem } from '../shared/Reveal.jsx'
import GlassCard from '../shared/GlassCard.jsx'
import Marquee from '../shared/Marquee.jsx'
import { CULTURA } from '../../lib/data.js'
import { IconBarbell, IconDumbbell, IconPlate, IconApp } from '../shared/Icons.jsx'

// micro-animações de academia no hover: barbell/dumbbell fazem "rep", plate gira.
function GymIcon({ type }) {
  const common = 'grid h-14 w-14 place-items-center rounded-xl bg-blue/10 text-blue-bright'
  if (type === 'plate') {
    return (
      <motion.div className={common} whileHover={{ rotate: 360 }} transition={{ duration: 1.1, ease: 'linear' }} data-cursor="ring">
        <IconPlate className="h-7 w-7" />
      </motion.div>
    )
  }
  if (type === 'app') {
    return (
      <motion.div className={common} whileHover={{ scale: [1, 1.12, 1] }} transition={{ duration: 0.7, repeat: Infinity }} data-cursor="ring">
        <IconApp className="h-7 w-7" />
      </motion.div>
    )
  }
  const Icon = type === 'dumbbell' ? IconDumbbell : IconBarbell
  return (
    <motion.div className={common} whileHover={{ y: [0, 7, 0] }} transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut' }} data-cursor="ring">
      <Icon className="h-7 w-7" />
    </motion.div>
  )
}

export default function Cultura() {
  return (
    <SectionShell id="cultura" wide>
      <SectionTitle kicker="CULTURA · TREINO & ESTÉTICA" index="8.1">
        {CULTURA.title}
      </SectionTitle>

      <StaggerGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {CULTURA.cards.map((card) => (
          <StaggerItem key={card.name}>
            <GlassCard className="flex h-full flex-col gap-5 p-6" tilt strong>
              <GymIcon type={card.icon} />
              <h3 className="font-display text-xl uppercase leading-tight text-white">{card.name}</h3>
              <p className="text-sm leading-relaxed text-muted">{card.body}</p>
            </GlassCard>
          </StaggerItem>
        ))}
      </StaggerGroup>

      {/* banner cinético (Anton) */}
      <div className="mt-12 -mx-5 border-y border-blue/20 bg-blue/[0.04] py-5 md:-mx-10">
        <Marquee words={CULTURA.bannerWords} />
      </div>
    </SectionShell>
  )
}
