import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_LINKS } from '../../lib/data.js'

// Nav fixo (glass escuro): wordmark GYMSHARK à esquerda, âncoras à direita.
// Link ativo sublinhado em volt.
export default function Nav({ activeId, onNavigate }) {
  const [open, setOpen] = useState(false)

  const go = (id) => {
    setOpen(false)
    onNavigate?.(id)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-[100]">
      <div className="glass-strong border-b border-white/5">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-10">
          <button
            onClick={() => go('hero')}
            data-cursor="ring"
            className="font-display text-xl md:text-2xl tracking-wide text-white"
          >
            GYM<span className="text-volt">SHARK</span>
          </button>

          {/* desktop links */}
          <nav className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((l) => {
              const active = activeId === l.id
              return (
                <button
                  key={l.id}
                  onClick={() => go(l.id)}
                  data-cursor="ring"
                  className="relative py-1 text-sm font-medium uppercase tracking-wide transition-colors"
                  style={{ color: active ? '#fff' : '#8A8A94' }}
                >
                  {l.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-0.5 left-0 h-0.5 w-full bg-volt"
                      style={{ boxShadow: '0 0 10px rgba(46,123,255,0.8)' }}
                    />
                  )}
                </button>
              )
            })}
          </nav>

          {/* mobile toggle */}
          <button
            onClick={() => setOpen((o) => !o)}
            data-cursor="ring"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 lg:hidden"
            aria-label="Menu"
          >
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-5 bg-volt transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`block h-0.5 w-5 bg-white transition ${open ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 w-5 bg-volt transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-strong grid grid-cols-2 gap-2 border-b border-white/5 px-5 py-4 lg:hidden"
          >
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="rounded-md px-3 py-2 text-left text-sm font-medium uppercase tracking-wide"
                style={{ color: activeId === l.id ? '#2E7BFF' : '#cfcfd4' }}
              >
                {l.label}
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
