import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

// Dica "◀ ▶ para navegar" no canto inferior esquerdo; some após o primeiro uso.
export default function PresentationHint() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const hide = (e) => {
      if (
        ['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'PageDown', 'PageUp'].includes(e.key)
      ) {
        setVisible(false)
      }
    }
    window.addEventListener('keydown', hide)
    const timer = setTimeout(() => setVisible(false), 9000)
    return () => {
      window.removeEventListener('keydown', hide)
      clearTimeout(timer)
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ delay: 1.2 }}
          className="glass fixed bottom-4 left-4 z-[95] hidden items-center gap-2 rounded-full px-4 py-2 text-xs text-muted md:flex"
        >
          <span className="text-volt">◀ ▶</span>
          <span>para navegar</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
