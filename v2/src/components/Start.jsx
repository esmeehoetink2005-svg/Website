import { Container, ChapterHead, Pen, Todo } from './ui.jsx'

const skills = [
  ['Communicatief', 4], ['Samenwerken', 3], ['Initiatief nemen', 3], ['Aanpassen', 4],
  ['Creatief', 3], ['Leidinggevend', 4], ['Commercieel bewust', 3], ['Verantwoordelijkheidsbesef', 3],
  ['Kritisch denken', 2], ['Problemen oplossen', 3], ['Doorzettingsvermogen', 4], ['Nieuwsgierig', 3],
]

function Spin() {
  const c = 300, R = 150
  const pt = (i, v) => {
    const a = (Math.PI * 2 * i) / 12 - Math.PI / 2
    return [c + Math.cos(a) * R * (v / 5), c + Math.sin(a) * R * (v / 5)]
  }
  const poly = skills.map(([, v], i) => pt(i, v).join(',')).join(' ')
  return (
    <figure>
      <div className="relative">
      <svg viewBox="-170 20 940 580" className="w-full overflow-visible" role="img"
        aria-label={`Spindiagram nulmeting, zelfinschatting op een schaal van 1 tot 5: ${skills.map(([n, v]) => `${n} ${v}`).join(', ')}.`}>
        {[1, 2, 3, 4, 5].map((r) => (
          <polygon key={r} points={skills.map((_, i) => pt(i, r).join(',')).join(' ')} fill="none" stroke="var(--color-taupe)" strokeWidth={r === 5 ? 1.5 : 1} />
        ))}
        {skills.map((_, i) => { const [x, y] = pt(i, 5); return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="var(--color-taupe)" /> })}
        <polygon points={poly} fill="var(--color-blush)" fillOpacity=".75" stroke="var(--color-ink)" strokeWidth="1.5" />
        {skills.map(([n, v], i) => {
          const [x, y0] = pt(i, 6.15)
          const y = y0 + (i === 0 ? -10 : i === 6 ? 14 : 0)
          const anchor = Math.abs(x - c) < 10 ? 'middle' : x > c ? 'start' : 'end'
          const hl = n === 'Aanpassen'
          return (
            <text key={n} x={x} y={y + 5} textAnchor={anchor} fontSize="23" fill={hl ? 'var(--color-wine)' : 'var(--color-ink)'} fontWeight={hl ? 600 : 400}>
              {n} {v}
            </text>
          )
        })}
      </svg>
      {/* pen-cirkel om 'Aanpassen 4': label staat op x 484..630, y ~297 in het viewBox */}
      <Pen shape="circle" className="left-[calc((466+170)/940*100%)] top-[calc((268-20)/580*100%)] h-[calc(58/580*100%)] w-[calc(180/940*100%)]" />
      </div>
      <figcaption className="mt-2 text-base text-ink-soft">Spindiagram nulmeting: zelfinschatting op 12 skills, schaal 1 tot 5.</figcaption>
    </figure>
  )
}

export function Startpunt() {
  return (
    <section id="startpunt" aria-labelledby="startpunt-t" className="scroll-mt-20 border-t border-taupe py-40">
      <Container>
        <ChapterHead n="1" id="startpunt-t" title="Een 4 op 5 als nulmeting">
          Ik start met een zelfinschatting van 4 op 5 voor Aanpassen en ik wil mezelf meten aan mijn eigen voortgang, niet aan anderen.
        </ChapterHead>

        <div className="mt-20 grid grid-cols-12 gap-8">
          <div className="col-span-5 col-start-2">
            <p>
              Mijn spindiagram is een zelfinschatting op 12 skills, op een schaal van 1 tot 5. De sterkste punten zijn Communicatief, Aanpassen, Leidinggevend en Doorzettingsvermogen (allemaal 4), het laagste punt is Kritisch denken (2). Mijn 4 op Aanpassen is mijn nulmeting. In de bewijzen kijk ik of die inschatting klopt.
            </p>
            <h3 className="mt-12 font-semibold">Eerdere ervaring</h3>
            <p className="mt-2">Voor de ICSC deed ik mee aan de NCSC, waar mijn team tweede werd en ik zelf niet verder kwam dan de eerste ronde, en aan de Nederlandse salescompetitie.</p>
            <h3 className="mt-10 font-semibold">Startpunt bij oefening 1, 22 september</h3>
            <p className="mt-2">Ik had me goed voorbereid en had er veel zin in, maar mijn tijdsbeheer was een probleem: ik ben een kletser en hield de tijd niet genoeg in de gaten. Ik was ook mijn pen kwijt, waardoor de opening chaotisch was; uiteindelijk kreeg ik een pen van een docent. Mentaal ging ik er wel zelfverzekerd in, meer dan bij oefening 2 en 3, waar de druk en mijn twijfel aan mezelf groter waren.</p>
          </div>
          <div className="col-span-6 col-start-7 -mt-10">
            <Spin />
          </div>
        </div>

        <div className="mt-28 grid grid-cols-12 gap-8">
          {[
            ['Leerdoel 1', 'De behoefte achterhalen', 'Leren hoe ik in een verkoopgesprek de behoefte van een klant achterhaal en die vertaal naar waarde voor meerdere partijen. Ik wil door goed te luisteren en de juiste vragen te stellen de werkelijke behoefte van directe én indirecte stakeholders boven tafel krijgen.'],
            ['Leerdoel 2', 'Overzicht bewaren', 'Leren hoe ik tijdens een gesprek overzicht bewaar en hoofd- en bijzaken scheid, ook als het overweldigend wordt. Ik raak soms overweldigd door informatie en verlies dan het overzicht.'],
            ['Mijn doel', 'Winnen zonder vergelijken', 'Beter worden in sales zonder me te vergelijken met anderen, de competitie ingaan met het gevoel dat ik kan winnen, en me niet vastklampen aan het resultaat.'],
          ].map(([k, t, d], i) => (
            <article key={k} className={`col-span-4 border-t-2 pt-5 ${i === 2 ? 'border-wine' : 'border-ink'}`}>
              <h3><span className="block text-base text-ink-soft">{k}</span><span className="mt-1 block font-display text-h3">{t}</span></h3>
              <p className="mt-4">{d}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-base text-ink-soft">Het intakeformulier met de leerdoelen staat in bijlage 1. <Todo>nog aanvullen: spindiagram op dia 2, semester en HUB</Todo></p>
      </Container>
    </section>
  )
}

const steps = [
  ['22 sep', 'Oefening 1', 'Goed voorbereid, tijd uit het oog', 'Ik kwam tot de afsluiting, maar maakte geen vervolgafspraak en miste laatste punten. Voortaan bewaak ik de tijd, houd ik de small talk korter en leg ik mijn pen vooraf klaar.', null],
  ['28 sep', 'Oefening 2', 'Druk en onderbrekingen', 'Er zat structuur in, maar ik wist nog niet goed hoe ik het moest zeggen en wat de essentie was. Ik sloot af met een voorstel voor een demo met Max.', [1]],
  ['9 okt', 'Oefening 3', 'Een black-out van ongeveer twee minuten', 'Ik stopte met opnemen, sprak met de vier mensen in de kamer en ging door. Daarna pakte ik het op met “foundation”.', [3]],
  ['10 okt', 'Gesprek met Michael', 'Het klikte dat het anders moest', 'Michael, de winnaar van vorig jaar, gaf me feedback. Mijn kijk op SPIN veranderde: ik dacht dat ik alles moest weten, nu klamp ik me vast aan een of twee grote punten en filter ik als een trechter.', [4]],
  ['15 okt', 'Laatste oefening', 'Sneller, binnen de tijd', 'Ik hield de small talk kort, deed mijn presentatie uit mijn hoofd en koppelde terug op wat de klant eerder zei.', [1, 2]],
  ['2–9 nov', 'De ICSC', 'Vijfde in de wildcard-room', 'Ik kwam niet door de eerste ronde. Ik ging door naar de wildcard en werd daar vijfde in de room.', null],
]

export function Ontwikkeling() {
  return (
    <section id="ontwikkeling" aria-labelledby="ontwikkeling-t" className="scroll-mt-20 border-t border-taupe py-40">
      <Container>
        <ChapterHead n="2" id="ontwikkeling-t" title="Van oefening 1 naar de competitie">
          Vijf oefengesprekken, van september tot de competitieweek in november. Bij elk moment staat het bewijs dat erover gaat.
        </ChapterHead>
        <ol className="relative mt-20 grid grid-cols-12 gap-8">
          {steps.map(([date, kind, title, text, b], i) => (
            <li key={date} className={`col-span-10 grid grid-cols-10 gap-8 border-t border-taupe py-8 ${i % 2 ? 'col-start-3' : 'col-start-2'}`}>
              <p className="col-span-2"><span className="block font-display text-h3 leading-none">{date}</span><span className="mt-2 block text-base text-ink-soft">{kind}</span></p>
              <div className="col-span-6">
                <h3 className="text-lead font-semibold">{title}</h3>
                <p className="mt-2">{text}</p>
              </div>
              <p className="col-span-2 pt-1 text-base">
                {b ? b.map((n, j) => (
                  <span key={n}>{j > 0 && ' en '}<a href={`#bewijs-${n}`} className="ink-link font-semibold text-wine">Bewijs {n}</a></span>
                )) : <a href={i === 0 ? '#startpunt' : '#conclusie'} className="ink-link font-semibold text-wine">{i === 0 ? 'Startpunt' : 'Conclusie'}</a>}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
