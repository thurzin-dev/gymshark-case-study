import { motion } from 'framer-motion'
import { HERO } from '../../lib/data.js'
import SharkFin from '../shared/SharkFin.jsx'
import { unsplash, BG } from '../../lib/images.js'
import { useStatic } from '../../hooks/useStatic.js'

const EASE = [0.16, 1, 0.3, 1]

export default function Hero({ onExplore }) {
  const stat = useStatic()
  const explore = () => {
    if (onExplore) return onExplore()
    document.getElementById('empresa')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="hero"
      className="snap-section relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 text-center"
    >
      {/* foto real de academia ao fundo (bem sutil, tom azul) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src={unsplash(BG.gymInterior, 1600)}
          alt=""
          className="h-full w-full object-cover opacity-[0.16]"
        />
        <div className="absolute inset-0 bg-ink-900/70" />
      </div>

      {/* foco extra local */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(50vmax 40vmax at 50% 42%, rgba(46,123,255,0.10), transparent 65%)',
        }}
      />

      {/* barbatana que corta a tela na diagonal + rastro volt */}
      <motion.div
        className="pointer-events-none absolute z-10"
        initial={{ x: '-60vw', y: '-40vh', rotate: -25, opacity: 0 }}
        animate={{ x: '58vw', y: '46vh', rotate: -25, opacity: [0, 1, 1, 0] }}
        transition={{ duration: 1.5, delay: 0.35, ease: [0.6, 0, 0.2, 1], times: [0, 0.15, 0.8, 1] }}
      >
        <div className="relative">
          <div
            className="absolute right-6 top-1/2 h-2 w-[46vw] -translate-y-1/2 rounded-full"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(46,123,255,0.75))',
              filter: 'blur(6px)',
            }}
          />
          <SharkFin width={110} fill="#2E7BFF" />
        </div>
      </motion.div>

      <div className="relative z-20 flex flex-col items-center">
        {/* kicker */}
        <motion.span
          initial={stat ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.6, ease: EASE }}
          className="mb-6 text-xs font-semibold uppercase tracking-[0.4em] text-volt sm:text-sm"
        >
          {HERO.kicker}
        </motion.span>

        {/* GYMSHARK — SLAM */}
        <div className="relative">
          <motion.h1
            initial={stat ? false : { scale: 1.65, opacity: 0, filter: 'blur(6px)' }}
            animate={{
              scale: [1.65, 0.97, 1],
              opacity: 1,
              filter: 'blur(0px)',
              x: [0, -6, 6, -3, 3, 0],
            }}
            transition={{ duration: 0.72, ease: [0.2, 0.9, 0.2, 1], delay: 0.1 }}
            className="font-display text-[19vw] leading-[0.82] text-white sm:text-[16vw] md:text-[13rem]"
          >
            GYM<span className="text-volt">SHARK</span>
          </motion.h1>

          {/* underline volt que varre da esquerda p/ direita */}
          <motion.div
            initial={stat ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.85, duration: 0.5, ease: [0.7, 0, 0.2, 1] }}
            style={{ transformOrigin: 'left', boxShadow: '0 0 18px rgba(46,123,255,0.8)' }}
            className="mx-auto h-1.5 w-[86%] rounded-full bg-volt"
          />
        </div>

        {/* subtitle */}
        <motion.p
          initial={stat ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.28, duration: 0.6, ease: EASE }}
          className="mt-8 max-w-2xl text-base text-white/80 sm:text-lg md:text-xl"
        >
          {HERO.subtitle}
        </motion.p>

        {/* tagline */}
        <motion.p
          initial={stat ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.7 }}
          className="mt-3 text-sm italic text-muted sm:text-base"
        >
          {HERO.tagline}
        </motion.p>

        {/* CTA */}
        <motion.button
          onClick={explore}
          data-cursor="ring"
          initial={stat ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.65, duration: 0.6, ease: EASE }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="group mt-10 inline-flex items-center gap-2 rounded-full bg-volt px-8 py-3.5 font-display text-lg uppercase tracking-wide text-ink-900 shadow-volt-lg"
        >
          {HERO.cta}
          <span className="transition-transform group-hover:translate-y-0.5">↓</span>
        </motion.button>
      </div>

      {/* scroll cue */}
      <motion.button
        onClick={explore}
        aria-label="Rolar"
        data-cursor="ring"
        initial={stat ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/30 p-1.5">
          <div className="h-2 w-1 rounded-full bg-volt animate-bounce-cue" />
        </div>
      </motion.button>
    </section>
  )
}
