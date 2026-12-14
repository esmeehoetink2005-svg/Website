import { useEffect, useState } from 'react'
import { Container, Pen } from './ui.jsx'

const links = [
  ['startpunt', 'Startpunt'],
  ['ontwikkeling', 'Ontwikkeling'],
  ['bewijzen', 'Bewijzen'],
  ['conclusie', 'Conclusie'],
  ['bijlagen', 'Bijlagen'],
]

export function Header() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const els = links.map(([id]) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-45% 0px -50% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return (
    <header className="sticky top-0 z-30 border-b border-taupe bg-paper/95 backdrop-blur-[2px]">
      <a href="#inhoud" className="sr-only bg-wine px-4 py-2 text-paper focus:not-sr-only focus:absolute focus:left-4 focus:top-3">Naar de inhoud</a>
      <Container className="flex h-[72px] items-center justify-between">
        <a href="#top" className="font-display text-[1.6rem] leading-none">Esmee Hoetink</a>
        <nav aria-label="Hoofdstukken">
          <ul className="flex gap-9 text-base">
            {links.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}
                  className={`ink-link py-2 ${active === id ? 'bg-[length:100%_1.5px] text-wine' : ''}`}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  )
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="naam" className="pb-24 pt-14">
      <Container className="grid grid-cols-12 items-end gap-8">
        <div className="col-span-7">
          <p className="text-lead text-ink-soft">Portfolio Vrije Ruimte</p>
          <h1 id="naam" tabIndex={-1} className="rise outline-none mt-4 overflow-hidden pb-2 font-display text-[clamp(96px,9.4vw,136px)] leading-[0.92] tracking-[-0.01em]">
            <span><span className="name-part inline-block">Esmee</span></span>
            <span><span className="name-part relative inline-block">Hoetink
              <Pen shape="underline" threshold={0.1} width={3} className="-bottom-1 left-[2%] h-5 w-[96%]" />
            </span></span>
          </h1>
          <p className="mt-10 max-w-[34ch] text-lead">
            In dit portfolio laat ik met vier bewijzen zien hoe ik me tijdens de ICSC ontwikkel in de leeruitkomst Waarde creëren en de skill Aanpassingsvermogen.
          </p>
          <div className="mt-10 flex items-center gap-10">
            <a href="#bewijzen" className="inline-flex min-h-12 items-center bg-wine px-7 font-semibold text-paper transition-colors hover:bg-ink">Lees de vier bewijzen</a>
            <a href="#startpunt" className="ink-link py-2 font-semibold text-wine">Bekijk mijn startpunt</a>
          </div>
        </div>
        <figure className="relative col-span-5 col-start-8 self-stretch">
          <div aria-hidden="true" className="hero-blush absolute -right-6 top-10 h-[86%] w-[88%] rounded-[58%_42%_47%_53%/45%_55%_45%_55%] bg-blush" />
          <img src="./img/team-icsc-hero.webp" width="800" height="1000"
            alt="Esmee met haar ICSC-team"
            className="hero-photo relative ml-auto aspect-[4/5] max-h-[min(560px,62vh)] w-auto rounded-[62%_38%_54%_46%/48%_56%_44%_52%] object-cover" />
          <figcaption className="relative mt-4 text-right text-base text-ink-soft">Mijn team bij de ICSC</figcaption>
        </figure>
        <dl className="col-span-12 mt-16 grid grid-cols-3 gap-8 border-t border-taupe pt-5 text-base">
          <div><dt className="text-ink-soft">Opleiding</dt><dd className="mt-1 font-semibold">Commerciële Economie, jaar 4</dd></div>
          <div><dt className="text-ink-soft">Onderwijseenheid</dt><dd className="mt-1 font-semibold">Vrije Ruimte, VRIRUJ20</dd></div>
          <div><dt className="text-ink-soft">Begeleiding</dt><dd className="mt-1 font-semibold">Raymond Jansen, begeleider</dd></div>
        </dl>
      </Container>
    </section>
  )
}

const weights = [
  ['Opening', 5], ['Needs-ID', 45], ['Presentatie', 10], ['Bezwaren', 15],
  ['Commitment', 10], ['Communicatie', 10], ['Geloofwaardigheid', 5],
]

const terms = [
  ['ICSC', 'International Collegiate Sales Competition: studenten voeren salesgesprekken van 15 minuten met een acteur als koper, beoordeeld door een jury.'],
  ['Rapport', 'De opening met small talk, voordat ik naar de situatie vraag.'],
  ['Needs-ID', 'Het uitvragen van wat de klant nodig heeft.'],
  ['SPIN', 'Een vraagtechniek in vier stappen: Situatie, Probleem, Implicatie en Need-payoff.'],
  ['ReliaQuest', 'Het cybersecuritybedrijf dat ik in de casus vertegenwoordig.'],
]

export function Waarom() {
  return (
    <section aria-labelledby="waarom" className="py-40">
      <Container className="grid grid-cols-12 gap-x-8">
        <div className="col-span-7">
          <h2 id="waarom" className="font-display text-h2">De ICSC als mijn Vrije Ruimte</h2>
          <p className="mt-8 max-w-[60ch] text-lead">
            Mijn invulling van de Vrije Ruimte is deelname aan de ICSC: de casus voorbereiden, een script schrijven, oefenen en de competitieweek in Amerika.
          </p>
          <div className="mt-14 grid grid-cols-2 gap-10">
            <div className="border-t-2 border-ink pt-5">
              <h3 className="text-base text-ink-soft">Leeruitkomst</h3>
              <p className="mt-1 font-display text-h3">Waarde creëren</p>
              <p className="mt-4">In een ICSC-gesprek van 15 minuten telt het uitvragen van wat de klant nodig heeft het zwaarst. Het weegt voor 45% mee in de jurering. Daarna komt het laten zien van waarde, in mijn presentatie en bij het omgaan met bezwaren.</p>
            </div>
            <div className="border-t-2 border-ink pt-5">
              <h3 className="text-base text-ink-soft">Skill</h3>
              <p className="mt-1 font-display text-h3">Aanpassingsvermogen</p>
              <p className="mt-4">In gesprekken en in het leven gaan dingen nooit zoals gepland. Elk oefengesprek is anders: een andere acteur, andere antwoorden, maar 15 minuten en veel feedback van verschillende mensen. Ik moet tijdens een gesprek kunnen bijsturen en na feedback mijn werkwijze kunnen aanpassen.</p>
            </div>
          </div>
          <p className="mt-12 max-w-[60ch]">
            Het portfolio volgt de vijf onderdelen van de school: mijn startpunt, mijn ontwikkeling, de vier bewijzen, de conclusie en de bijlagen. Ik lever twee bewijzen voor de leeruitkomst en twee voor de skill, en geen enkel fragment telt voor allebei.
          </p>
        </div>
        <aside aria-label="Begrippen" className="col-span-4 col-start-9 pt-3">
          <p className="font-semibold">Begrippen in dit portfolio</p>
          <dl className="mt-4 space-y-4 text-base">
            {terms.map(([t, d]) => (
              <div key={t} className="border-t border-taupe pt-3"><dt className="font-semibold">{t}</dt><dd className="mt-0.5 text-ink-soft">{d}</dd></div>
            ))}
          </dl>
        </aside>

        <figure className="col-span-12 mt-24">
          <figcaption className="mb-6 max-w-[60ch]">
            <span className="font-semibold">Zo telt de jury.</span> <span className="text-ink-soft">Weging per onderdeel op het ICSC-beoordelingsformulier voor het rollenspel.</span>
          </figcaption>
          <ol className="flex text-base">
            {weights.map(([label, w]) => {
              const key = label === 'Needs-ID'
              return (
                <li key={label} style={{ flex: `${w} 1 0` }}
                  className={`min-w-[9.5rem] border-t-2 pr-3 pt-3 ${key ? 'border-wine bg-blush/60 px-4 pb-4' : 'border-ink'}`}>
                  <span className={`relative inline-block font-display ${key ? 'text-[3.5rem] leading-none' : 'text-[1.6rem]'}`}>
                    {w}%
                    {key && <Pen shape="circle" className="-left-5 -top-3 h-[calc(100%+24px)] w-[calc(100%+40px)]" />}
                  </span>
                  <span className={`mt-1 block ${key ? 'font-semibold' : 'text-ink-soft'}`}>{label}</span>
                </li>
              )
            })}
          </ol>
        </figure>
      </Container>
    </section>
  )
}
