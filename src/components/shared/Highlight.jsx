// Renderiza `text` VERBATIM, destacando em volt as substrings listadas em `tokens`.
// Mantém a fonte de verdade em data.js (nada de texto hardcoded).
export default function Highlight({ text, tokens = [], className = 'text-volt font-semibold' }) {
  if (!tokens.length) return <>{text}</>
  const esc = tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const re = new RegExp(`(${esc.join('|')})`, 'g')
  const parts = text.split(re)
  return (
    <>
      {parts.map((p, i) =>
        tokens.includes(p) ? (
          <span key={i} className={className}>
            {p}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  )
}
