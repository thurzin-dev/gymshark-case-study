import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useAnimationControls } from 'framer-motion'
import { useCountUp } from '../../hooks/useCountUp.js'
import { useStatic } from '../../hooks/useStatic.js'
import { formatNumber } from '../../lib/format.js'

// Número que conta 0->value quando entra na viewport, terminando com um "SLAM"
// (escala 1.15->1 + shake + flash volt), como um peso batendo no chão.
export default function CountUp({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  duration = 1400,
  className = '',
  slam = true,
}) {
  const ref = useRef(null)
  const stat = useStatic()
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const controls = useAnimationControls()
  const [flash, setFlash] = useState(false)
  const animated = useCountUp(value, { duration, active: inView && !stat, decimals })
  const current = stat ? value : animated
  const slammedRef = useRef(false)

  useEffect(() => {
    if (!inView || slammedRef.current) return
    const doneAt = duration
    const t = setTimeout(() => {
      slammedRef.current = true
      if (slam) {
        setFlash(true)
        controls.start({
          scale: [1.15, 0.97, 1],
          x: [0, -3, 3, -2, 2, 0],
          transition: { duration: 0.42, ease: 'easeOut' },
        })
        setTimeout(() => setFlash(false), 160)
      }
    }, doneAt)
    return () => clearTimeout(t)
  }, [inView, duration, slam, controls])

  return (
    <motion.span
      ref={ref}
      animate={controls}
      className={className}
      style={{ display: 'inline-block', color: flash ? '#ffffff' : undefined }}
    >
      {prefix}
      {formatNumber(current, decimals)}
      {suffix}
    </motion.span>
  )
}
