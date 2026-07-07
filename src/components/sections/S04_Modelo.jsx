import { motion } from 'framer-motion'
import SectionShell, { SectionTitle } from '../shared/SectionShell.jsx'
import Reveal, { StaggerGroup, StaggerItem } from '../shared/Reveal.jsx'
import GlassCard from '../shared/GlassCard.jsx'
import { MODELO } from '../../lib/data.js'
import { IconBag, IconMegaphone, IconPeople } from '../shared/Icons.jsx'

const ICON_MAP = {
  bag: IconBag,
  megaphone: IconMegaphone,
  people: IconPeople,
}

export default function Modelo() {
  const captionParts = MODELO.caption.split('COMUNIDADE')

  return (
    <SectionShell id="modelo">
      <SectionTitle kicker="MODELO DE NEGÓCIO" index={4}>
        {MODELO.title}
      </SectionTitle>

      <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-3">
        {MODELO.cards.map((card) => {
          const Icon = ICON_MAP[card.icon]
          return (
            <StaggerItem key={card.name}>
              <GlassCard className="flex h-full flex-col gap-5 p-6 md:p-7" tilt strong>
                <motion.div
                  className="grid h-14 w-14 place-items-center rounded-xl bg-volt/10 text-volt"
                  whileHover={{ rotate: -6, scale: 1.12 }}
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{
                    scale: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  data-cursor="ring"
                >
                  {Icon ? <Icon className="h-7 w-7" /> : null}
                </motion.div>

                <div className="space-y-3">
                  <h3 className="font-display text-2xl uppercase leading-none text-white">
                    {card.name}
                  </h3>
                  <span className="inline-block rounded-full border border-volt/40 px-2 py-0.5 text-xs uppercase tracking-widest text-volt">
                    {card.tag}
                  </span>
                </div>

                <p className="text-muted leading-relaxed">{card.body}</p>
              </GlassCard>
            </StaggerItem>
          )
        })}
      </StaggerGroup>

      <Reveal delay={0.1} className="mx-auto mt-14 max-w-3xl text-center">
        <p className="text-xl italic leading-relaxed text-muted md:text-2xl">
          {captionParts[0]}
          <span className="text-volt not-italic font-semibold">COMUNIDADE</span>
          {captionParts[1]}
        </p>
      </Reveal>
    </SectionShell>
  )
}
