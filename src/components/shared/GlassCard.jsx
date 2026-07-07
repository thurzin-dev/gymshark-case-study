import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

// Card glass com hover bold: scale up + volt outline glow + tilt 3D em direção ao cursor.
export default function GlassCard({
  children,
  className = '',
  tilt = true,
  strong = false,
  glowColor = 'rgba(46,123,255,0.35)',
  ...rest
}) {
  const ref = useRef(null)
  const [hover, setHover] = useState(false)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 18 })
  const ry = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 200, damping: 18 })

  const onMove = (e) => {
    if (!tilt || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  const onLeave = () => {
    setHover(false)
    mx.set(0.5)
    my.set(0.5)
  }

  return (
    <motion.div
      ref={ref}
      data-cursor="ring"
      onMouseMove={onMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={onLeave}
      style={tilt ? { rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' } : undefined}
      animate={{
        scale: hover ? 1.03 : 1,
        boxShadow: hover
          ? `0 0 0 1px rgba(46,123,255,0.7), 0 18px 60px -20px ${glowColor}`
          : '0 0 0 1px rgba(255,255,255,0.08), 0 10px 40px -25px rgba(0,0,0,0.8)',
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={`${strong ? 'glass-strong' : 'glass'} rounded-2xl ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
