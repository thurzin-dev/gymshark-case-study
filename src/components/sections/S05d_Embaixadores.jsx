import SectionShell, { SectionTitle } from '../shared/SectionShell.jsx'
import { StaggerGroup, StaggerItem } from '../shared/Reveal.jsx'
import Photo from '../shared/Photo.jsx'
import { EMBAIXADORES } from '../../lib/data.js'
import { unsplash } from '../../lib/images.js'

const imgSrc = (id, w = 600) => (id && id.startsWith('/') ? id : unsplash(id, w))

export default function Embaixadores() {
  return (
    <SectionShell id="embaixadores" wide>
      <SectionTitle kicker="REDE DE ATLETAS · FOTOS" index="5.3">
        {EMBAIXADORES.title}
      </SectionTitle>

      <StaggerGroup className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {EMBAIXADORES.people.map((p) => (
          <StaggerItem key={p.name}>
            <Photo
              src={imgSrc(p.img, 600)}
              fallback={imgSrc(p.imgFallback, 600)}
              alt={p.name}
              label={`FOTO: ${p.name}`}
              className="h-full transition-shadow duration-300 hover:shadow-volt-lg"
            >
              <div className="absolute inset-x-0 bottom-0 z-10 p-4">
                <h3 className="font-display text-xl uppercase leading-none text-white">{p.name}</h3>
                <p className="mt-1.5 text-xs font-medium leading-snug text-blue-bright">{p.role}</p>
              </div>
            </Photo>
          </StaggerItem>
        ))}
      </StaggerGroup>

      <p className="mx-auto mt-8 max-w-2xl text-center text-base text-white/70 md:text-lg">
        {EMBAIXADORES.caption}
      </p>
    </SectionShell>
  )
}
