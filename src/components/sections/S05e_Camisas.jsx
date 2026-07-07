import SectionShell, { SectionTitle } from '../shared/SectionShell.jsx'
import { StaggerGroup, StaggerItem } from '../shared/Reveal.jsx'
import Photo from '../shared/Photo.jsx'
import { CAMISAS } from '../../lib/data.js'
import { unsplash } from '../../lib/images.js'

const imgSrc = (id, w = 600) => (id && id.startsWith('/') ? id : unsplash(id, w))

export default function Camisas() {
  return (
    <SectionShell id="camisas" wide>
      <SectionTitle kicker="PRODUTOS · APPAREL" index="5.4">
        {CAMISAS.title}
      </SectionTitle>

      <StaggerGroup className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {CAMISAS.items.map((c) => (
          <StaggerItem key={c.name}>
            <div className="group/card h-full overflow-hidden rounded-2xl glass transition-shadow duration-300 hover:shadow-volt-lg">
              <Photo
                src={imgSrc(c.img, 600)}
                fallback={c.imgFallback ? imgSrc(c.imgFallback, 600) : undefined}
                alt={`Camisa ${c.name}`}
                rounded="rounded-t-2xl rounded-b-none"
              >
                <span className="absolute bottom-3 right-3 z-10 rounded-full bg-blue px-2.5 py-1 font-display text-sm text-ink-900">
                  {c.price}
                </span>
              </Photo>

              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg uppercase leading-none text-white">{c.name}</h3>
                  <span className="shrink-0 rounded-full border border-blue/40 bg-blue/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-bright">
                    {c.tag}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-snug text-muted">{c.line}</p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>

      <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-white/70 md:text-base">
        {CAMISAS.note}
      </p>
    </SectionShell>
  )
}
