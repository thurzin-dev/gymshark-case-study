import { useState } from 'react'

// Retorna true quando a aba está OCULTA no momento da montagem.
// Em abas ocultas o navegador congela o requestAnimationFrame, então as
// animações do framer-motion não rodam e o conteúdo ficaria preso em opacity:0.
// Quando `true`, os componentes renderizam já no estado final (visível), sem animar,
// garantindo que o site seja legível mesmo no painel de preview embutido.
export function useStatic() {
  const [stat] = useState(
    () => typeof document !== 'undefined' && document.visibilityState === 'hidden',
  )
  return stat
}
