import { useState } from 'react'

// Slot de imagem reutilizável: placeholder escuro neutro + foto real (hover-zoom)
// + gradiente escuro para legibilidade + rótulo "FOTO: ..." e hint "trocar imagem".
// onError troca para o fallback e, se falhar, mantém o placeholder.
export default function Photo({
  src,
  fallback,
  alt = '',
  ratio = 'aspect-[3/4]',
  label,
  hint = false,
  overlay = true,
  zoom = true,
  rounded = 'rounded-2xl',
  className = '',
  imgClassName = '',
  children,
}) {
  const sources = [src, fallback].filter(Boolean)
  const [idx, setIdx] = useState(0)
  const current = idx < sources.length ? sources[idx] : null

  return (
    <div
      className={`group relative overflow-hidden bg-ink-700 ${rounded} ${ratio} ${className}`}
      data-cursor="ring"
    >
      {/* placeholder escuro neutro (sempre atrás) */}
      <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-ink-700 to-ink-900">
        <span className="select-none font-display text-3xl tracking-widest text-white/[0.06]">
          GYMSHARK
        </span>
      </div>

      {current && (
        <img
          src={current}
          alt={alt}
          loading="lazy"
          onError={() => setIdx((i) => i + 1)}
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out ${
            zoom ? 'group-hover:scale-110' : ''
          } ${imgClassName}`}
        />
      )}

      {/* gradiente escuro para o texto ficar legível */}
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/5" />
      )}

      {/* rótulo do slot */}
      {label && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-white/85 backdrop-blur-sm">
          {label}
        </span>
      )}

      {/* hint para o usuário trocar depois */}
      {hint && (
        <span className="absolute right-3 top-3 z-10 rounded-full border border-blue/50 bg-blue/20 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-blue-bright backdrop-blur-sm">
          trocar imagem
        </span>
      )}

      {children}
    </div>
  )
}
