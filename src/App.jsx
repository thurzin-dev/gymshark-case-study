import { Suspense, lazy, useRef } from 'react'
import { SECTION_IDS, MARQUEE_WORDS } from './lib/data.js'
import { usePresentation } from './hooks/usePresentation.js'

import Background from './components/shared/Background.jsx'
import Cursor from './components/shared/Cursor.jsx'
import Nav from './components/shared/Nav.jsx'
import PlateLoader from './components/shared/PlateLoader.jsx'
import PresentationHint from './components/shared/PresentationHint.jsx'
import Marquee from './components/shared/Marquee.jsx'

import Hero from './components/sections/S01_Hero.jsx'
import Empresa from './components/sections/S02_Empresa.jsx'
import Modelo from './components/sections/S04_Modelo.jsx'
import David from './components/sections/S05b_David.jsx'
import DavidSplit from './components/sections/S05c_DavidSplit.jsx'
import Embaixadores from './components/sections/S05d_Embaixadores.jsx'
import Camisas from './components/sections/S05e_Camisas.jsx'
import Numeros from './components/sections/S06_Numeros.jsx'
import Rentabilidade from './components/sections/S07_Rentabilidade.jsx'
import Mercado from './components/sections/S08_Mercado.jsx'
import Cultura from './components/sections/S08b_Cultura.jsx'
import SwotSection from './components/sections/S09a_Swot.jsx'
import BcgSection from './components/sections/S09b_Bcg.jsx'
import PorterSection from './components/sections/S09c_Porter.jsx'
import PestelSection from './components/sections/S09d_Pestel.jsx'
import Conclusao from './components/sections/S10_Conclusao.jsx'
import Footer from './components/sections/S11_Footer.jsx'

// canvases interativos: lazy-load (não bloqueiam o primeiro paint do hero)
const Timeline = lazy(() => import('./components/sections/S03_Timeline.jsx'))
const Atletas = lazy(() => import('./components/sections/S05_Atletas.jsx'))

function SectionFallback({ id }) {
  return (
    <section id={id} className="snap-section grid min-h-screen place-items-center">
      <div className="animate-pulse text-sm uppercase tracking-[0.3em] text-muted">
        Carregando…
      </div>
    </section>
  )
}

export default function App() {
  const scrollerRef = useRef(null)
  const { activeId, progress, maxReached, scrollToIndex } = usePresentation(
    SECTION_IDS,
    scrollerRef,
  )

  const goTo = (id) => {
    const idx = SECTION_IDS.indexOf(id)
    if (idx >= 0) scrollToIndex(idx)
  }

  return (
    <>
      <Background progress={progress} />
      <Cursor />
      <Nav activeId={activeId} onNavigate={goTo} />
      <PlateLoader progress={progress} maxReached={maxReached} total={SECTION_IDS.length} />
      <PresentationHint />

      {/* transição limpa entre seções via scroll-snap suave (sem barras piscando) */}
      <main ref={scrollerRef} className="snap-container relative">
        <Hero onExplore={() => scrollToIndex(1)} />
        <Empresa />

        <Suspense fallback={<SectionFallback id="historia" />}>
          <Timeline />
        </Suspense>

        <Modelo />

        {/* marquee cinético (ticker) */}
        <div className="relative z-10 border-y border-white/10 bg-black/30 py-5">
          <Marquee words={MARQUEE_WORDS} reverse />
        </div>

        <Suspense fallback={<SectionFallback id="atletas" />}>
          <Atletas />
        </Suspense>

        <David />
        <DavidSplit />
        <Embaixadores />
        <Camisas />

        <Numeros />
        <Rentabilidade />
        <Mercado />

        <Cultura />

        <SwotSection />
        <BcgSection />
        <PorterSection />
        <PestelSection />

        <Conclusao />
        <Footer />
      </main>
    </>
  )
}
