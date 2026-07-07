// Ticker cinético horizontal (Anton). Mistura outline + fill. reverse inverte o sentido.
export default function Marquee({ words = [], reverse = false, className = '' }) {
  const sep = '·'
  const chain = []
  words.forEach((w, i) => {
    chain.push({ text: w, outline: i % 2 === 1 })
    chain.push({ text: sep, sep: true })
  })
  const Row = ({ ariaHidden }) => (
    <div
      className={`flex shrink-0 items-center ${reverse ? 'animate-marquee-right' : 'animate-marquee-left'}`}
      aria-hidden={ariaHidden}
    >
      {[0, 1].map((dup) => (
        <div key={dup} className="flex shrink-0 items-center">
          {chain.map((item, i) => (
            <span
              key={`${dup}-${i}`}
              className={`px-4 md:px-6 font-display uppercase text-4xl md:text-6xl tracking-tight ${
                item.sep
                  ? 'text-volt'
                  : item.outline
                    ? 'text-outline'
                    : 'text-white'
              }`}
            >
              {item.text}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <div className="flex w-max">
        <Row ariaHidden={false} />
      </div>
    </div>
  )
}
