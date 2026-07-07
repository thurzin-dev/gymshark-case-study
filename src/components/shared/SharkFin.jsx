// Barbatana de tubarão estilizada (SVG). Usada no hero e na conclusão.
export default function SharkFin({ className = '', fill = '#2E7BFF', width = 120 }) {
  return (
    <svg
      className={className}
      width={width}
      height={width}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Corpo da barbatana: curva agressiva estilo Gymshark */}
      <path
        d="M8 84 C40 82 66 62 84 20 C86 14 92 12 92 20 C92 52 70 82 20 88 C12 89 6 88 8 84 Z"
        fill={fill}
      />
    </svg>
  )
}
