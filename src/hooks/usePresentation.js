import { useEffect, useState, useCallback, useRef } from 'react'

// Gerencia: seção ativa (via scroll), navegação por teclado (setas) e progresso.
// scrollerRef -> o container .snap-container que faz o scroll.
export function usePresentation(sectionIds, scrollerRef) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [maxReached, setMaxReached] = useState(0)
  const tickingRef = useRef(false)

  const scrollToIndex = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(sectionIds.length - 1, index))
      const el = document.getElementById(sectionIds[clamped])
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    },
    [sectionIds],
  )

  // Scroll tracking -> progresso + seção ativa
  useEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller) return

    const onScroll = () => {
      if (tickingRef.current) return
      tickingRef.current = true
      requestAnimationFrame(() => {
        const scrollTop = scroller.scrollTop
        const height = scroller.scrollHeight - scroller.clientHeight
        const p = height > 0 ? scrollTop / height : 0
        setProgress(Math.max(0, Math.min(1, p)))

        // seção ativa = a mais próxima do topo (com offset de 40% da viewport)
        const marker = scrollTop + scroller.clientHeight * 0.4
        let idx = 0
        for (let i = 0; i < sectionIds.length; i++) {
          const el = document.getElementById(sectionIds[i])
          if (el && el.offsetTop <= marker) idx = i
        }
        setActiveIndex(idx)
        setMaxReached((m) => Math.max(m, idx))
        tickingRef.current = false
      })
    }

    scroller.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => scroller.removeEventListener('scroll', onScroll)
  }, [scrollerRef, sectionIds])

  // Navegação por teclado
  useEffect(() => {
    const onKey = (e) => {
      const tag = (e.target.tagName || '').toLowerCase()
      if (tag === 'input' || tag === 'textarea') return
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault()
        setActiveIndex((i) => {
          const next = Math.min(sectionIds.length - 1, i + 1)
          scrollToIndex(next)
          return next
        })
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        setActiveIndex((i) => {
          const prev = Math.max(0, i - 1)
          scrollToIndex(prev)
          return prev
        })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [sectionIds, scrollToIndex])

  return { activeIndex, activeId: sectionIds[activeIndex], progress, maxReached, scrollToIndex }
}
