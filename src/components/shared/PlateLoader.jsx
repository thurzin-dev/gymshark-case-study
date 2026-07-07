import { motion, AnimatePresence } from 'framer-motion'

// PLATE LOADER: barra vertical (barra de supino) que GANHA UMA ANILHA a cada nova
// seção alcançada. Anilhas volt empilham conforme o scroll. + "% do treino".
export default function PlateLoader({ progress = 0, maxReached = 0, total = 1 }) {
  const pct = Math.round(progress * 100)
  // uma anilha por seção alcançada (fora a hero)
  const plates = Array.from({ length: Math.max(0, maxReached) }, (_, i) => i)
  const plateWidths = [40, 34, 30, 26, 22, 30, 24, 36, 28, 32] // variedade visual

  return (
    <div className="pointer-events-none fixed right-3 top-1/2 z-[90] hidden -translate-y-1/2 flex-col items-center md:flex">
      {/* % do treino */}
      <div className="mb-3 text-center">
        <div className="font-display text-2xl leading-none text-volt">{pct}%</div>
        <div className="mt-1 text-[9px] uppercase tracking-[0.2em] text-muted">do treino</div>
      </div>

      {/* barbell */}
      <div className="relative flex h-[46vh] max-h-[420px] w-14 flex-col items-center justify-end">
        {/* rod */}
        <div className="absolute left-1/2 top-0 h-full w-1.5 -translate-x-1/2 rounded-full bg-white/15" />
        {/* progress fill on the rod */}
        <motion.div
          className="absolute bottom-0 left-1/2 w-1.5 -translate-x-1/2 rounded-full bg-volt"
          style={{ boxShadow: '0 0 12px rgba(46,123,255,0.7)' }}
          animate={{ height: `${progress * 100}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        />
        {/* end cap (topo) */}
        <div className="absolute -top-1 left-1/2 h-2 w-4 -translate-x-1/2 rounded-full bg-white/40" />

        {/* plates stack from bottom */}
        <div className="relative z-10 flex flex-col-reverse items-center gap-1 pb-1">
          <AnimatePresence>
            {plates.map((i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.2, opacity: 0, y: -18 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 16 }}
                className="rounded-[3px] bg-gradient-to-b from-volt to-[#0A3D9E]"
                style={{
                  width: plateWidths[i % plateWidths.length],
                  height: 9,
                  boxShadow: '0 0 10px rgba(46,123,255,0.5), inset 0 0 0 1px rgba(0,0,0,0.25)',
                }}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
