import Reveal from '../shared/Reveal.jsx'
import { FOOTER } from '../../lib/data.js'

export default function Footer() {
  return (
    <footer
      id="footer"
      className="snap-section relative z-10 border-t border-white/10 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Reveal y={40}>
          <div
            className="font-display leading-none tracking-tight select-none text-[16vw] sm:text-[13vw] md:text-[10rem] lg:text-[12rem]"
            data-cursor="ring"
          >
            <span className="text-white">GYM</span>
            <span className="text-outline-volt">SHARK</span>
          </div>
        </Reveal>

        <Reveal delay={0.1} y={30}>
          <div className="mt-10 md:mt-14 flex flex-col gap-8">
            <p className="text-sm text-muted max-w-2xl">{FOOTER.nota}</p>

            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-widest text-white/70">
                Fontes
              </span>
              <p className="text-xs text-muted">{FOOTER.fontes}</p>
            </div>

            <p className="text-xs text-muted/80 pt-6 border-t border-white/5">
              {FOOTER.academico}
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  )
}
