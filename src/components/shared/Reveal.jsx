import { motion } from 'framer-motion'
import { useStatic } from '../../hooks/useStatic.js'

const EASE = [0.16, 1, 0.3, 1] // kinetic ease-out

// Reveal punchy: slide-up + scale-in, dispara quando entra na viewport (once).
// Em aba oculta (useStatic) renderiza já visível, sem depender de animação.
export default function Reveal({
  children,
  delay = 0,
  y = 42,
  scale = 0.94,
  duration = 0.62,
  className = '',
  as = 'div',
  once = true,
  ...rest
}) {
  const MotionTag = motion[as] || motion.div
  const stat = useStatic()
  return (
    <MotionTag
      className={className}
      initial={stat ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once, amount: 0.35 }}
      transition={{ duration, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}

// Stagger container + item helpers para listas
export function StaggerGroup({ children, className = '', stagger = 0.09, delayChildren = 0.05 }) {
  const stat = useStatic()
  return (
    <motion.div
      className={className}
      initial={stat ? 'show' : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren } },
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = '', y = 30, ...rest }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y, scale: 0.95 },
        show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: EASE } },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
