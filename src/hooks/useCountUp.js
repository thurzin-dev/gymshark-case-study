import { useEffect, useRef, useState } from 'react'

// Anima de 0 -> target quando `active` fica true. Ease-out. Respeita reduced-motion.
export function useCountUp(target, { duration = 1400, active = true, decimals = 0 } = {}) {
  const [value, setValue] = useState(0)
  const startedRef = useRef(false)
  const rafRef = useRef(null)

  useEffect(() => {
    if (!active || startedRef.current) return
    startedRef.current = true

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setValue(target)
      return
    }

    let startTs = null
    const easeOut = (t) => 1 - Math.pow(1 - t, 3)
    const factor = Math.pow(10, decimals)

    const tick = (ts) => {
      if (startTs === null) startTs = ts
      const elapsed = ts - startTs
      const p = Math.min(elapsed / duration, 1)
      const eased = easeOut(p)
      const current = Math.round(target * eased * factor) / factor
      setValue(current)
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        setValue(target)
      }
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [active, target, duration, decimals])

  return value
}
