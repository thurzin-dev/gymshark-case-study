import Reveal from './Reveal.jsx'

// Wrapper de seção full-height com scroll-snap.
export default function SectionShell({ id, children, className = '', center = false, wide = false }) {
  return (
    <section
      id={id}
      className={`snap-section relative min-h-screen w-full flex flex-col ${
        center ? 'justify-center' : 'justify-center'
      } py-20 md:py-24 ${className}`}
    >
      <div
        className={`relative z-10 mx-auto w-full px-5 md:px-10 ${
          wide ? 'max-w-7xl' : 'max-w-6xl'
        }`}
      >
        {children}
      </div>
    </section>
  )
}

// Título de seção athletico (Anton) com kicker volt.
export function SectionTitle({ kicker, children, className = '', align = 'left', index }) {
  return (
    <div className={`mb-10 md:mb-14 ${align === 'center' ? 'text-center' : ''} ${className}`}>
      {kicker && (
        <Reveal y={20} className="mb-3">
          <span className="inline-flex items-center gap-2 text-volt font-semibold tracking-[0.3em] text-xs md:text-sm uppercase">
            {index != null && <span className="text-muted">{String(index).padStart(2, '0')}</span>}
            {kicker}
          </span>
        </Reveal>
      )}
      <Reveal y={34}>
        <h2 className="font-display uppercase leading-[0.9] text-white text-4xl sm:text-6xl md:text-7xl tracking-tight">
          {children}
        </h2>
      </Reveal>
    </div>
  )
}
