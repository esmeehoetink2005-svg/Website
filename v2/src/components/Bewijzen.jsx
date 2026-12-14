import { Container, ChapterHead, Pen, Quote, Todo } from './ui.jsx'
import { Bewijs, SlideRows } from './Bewijs.jsx'

const index = [
  [1, 'Wensen en behoeften van stakeholders', 'Waarde creëren', 'Oefening 2 naast het laatste gesprek'],
  [2, 'Waarde op verschillende manieren', 'Waarde creëren', 'Slides voor en na de feedback van Michael'],
  [3, 'Vastlopen en herstellen', 'Aanpassingsvermogen', 'De black-out in oefening 3'],
  [4, 'Het aanpassingslogboek', 'Aanpassingsvermogen', 'Rapport van ongeveer drie naar ongeveer één minuut'],
]

const matrix = [
  ['Waarde creëren', 'Je inventariseert de wensen en behoeften van de belangrijkste directe en indirecte stakeholders.', 1],
  ['Waarde creëren', 'Je creëert op verschillende manieren waarde voor organisatie en stakeholders.', 2],
  ['Aanpassingsvermogen', 'Ik heb korte tijd nodig om effectief te gaan werken als omstandigheden, afspraken of processen zijn veranderd.', 3],
  ['Aanpassingsvermogen', 'Ik onderneem acties om me zo snel mogelijk aan te passen aan nieuwe omstandigheden.', 3],
  ['Aanpassingsvermogen', 'Ik pas op verzoek de manier van werken aan veranderende omstandigheden.', 4],
  ['Aanpassingsvermogen', 'Ik laat het oude gemakkelijk los en ben nieuwsgierig naar nieuwe manieren van werken.', 4],
]

export function BewijzenIndex() {
  return (
    <section id="bewijzen" aria-labelledby="bewijzen-t" className="scroll-mt-20 border-t border-taupe pt-40 pb-24">
      <Container>
        <ChapterHead n="3" id="bewijzen-t" title="Vier bewijzen">
          Reflecties en coach- of jurifeedback zijn ondersteunend materiaal bij een bewijs, nooit het bewijs zelf. Alle gesprekken zijn opgenomen en uitgetypt, in het Engels.
        </ChapterHead>

        <ol className="mt-20">
          {index.map(([n, t, area, via], i) => (
            <li key={n} className="border-t border-taupe">
              <a href={`#bewijs-${n}`} className={`group grid grid-cols-12 items-baseline gap-8 py-7 transition-colors hover:bg-blush/40`}>
                <span aria-hidden="true" className={`font-display text-h3 text-wine ${i % 2 ? 'col-span-1 col-start-2' : 'col-span-1'}`}>{n}</span>
                <span className={`font-display text-[2.6rem] leading-[1.05] ${i % 2 ? 'col-span-6' : 'col-span-7'}`}>
                  <span className="sr-only">Bewijs {n}: </span>
                  <span className="bg-[linear-gradient(var(--color-wine),var(--color-wine))] bg-[length:0_2px] bg-[0_100%] bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_2px] group-focus-visible:bg-[length:100%_2px]">{t}</span>
                </span>
                <span className="col-span-4 text-base"><span className="block font-semibold">{area}</span><span className="text-ink-soft">{via}</span></span>
              </a>
            </li>
          ))}
        </ol>

        <div className="mt-28 grid grid-cols-12 gap-8">
          <div className="col-span-4">
            <h3 className="font-display text-h3">Wat elk bewijs aantoont</h3>
            <p className="mt-4 text-ink-soft">Twee bewijzen voor de leeruitkomst, twee voor de skill. Elk succescriterium en elke indicator heeft één eigen bewijs, geen fragment telt dubbel.</p>
          </div>
          <table className="col-span-8 text-base">
            <caption className="sr-only">Welk bewijs bij welk succescriterium of welke indicator hoort</caption>
            <thead>
              <tr className="border-b-2 border-ink text-left">
                <th scope="col" className="pb-3 font-semibold">Succescriterium of indicator</th>
                {[1, 2, 3, 4].map((n) => <th key={n} scope="col" className="w-20 pb-3 text-center font-semibold">Bewijs {n}</th>)}
              </tr>
            </thead>
            <tbody>
              {matrix.map(([area, text, b], r) => (
                <tr key={text} className="border-b border-taupe align-top">
                  <th scope="row" className="py-4 pr-6 text-left font-normal">
                    {(r === 0 || matrix[r - 1][0] !== area) && <span className="mb-1 block font-semibold">{area}</span>}
                    {text}
                  </th>
                  {[1, 2, 3, 4].map((n) => (
                    <td key={n} className="relative py-4 text-center">
                      {n === b ? <><span className="sr-only">ja</span><span className="relative inline-block h-6 w-8"><Pen shape="check" width={2.5} className="inset-0 h-full w-full" /></span></> : <span className="sr-only">nee</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  )
}

function Figures({ items, caption }) {
  return (
    <figure className="my-12">
      <ol className="grid grid-cols-3 gap-x-8 gap-y-8 border-t-2 border-ink pt-6">
        {items.map(([big, small, mark]) => (
          <li key={big}>
            <span className="relative inline-block font-display text-[2.25rem] leading-none">
              {big}
              {mark && <Pen shape="underline" className="-bottom-2 left-0 h-3 w-full" />}
            </span>
            <span className="mt-3 block text-base text-ink-soft">{small}</span>
          </li>
        ))}
      </ol>
      {caption && <figcaption className="mt-6 text-base text-ink-soft">{caption}</figcaption>}
    </figure>
  )
}

export function Bewijs1() {
  return (
    <Bewijs n="1" area="Waarde creëren" title="Wensen en behoeften van stakeholders"
      criteria={[['Succescriterium', 'Je inventariseert de wensen en behoeften van de belangrijkste directe en indirecte stakeholders.']]}
      kern="Voordat ik iets kan voorstellen, moet ik weten wie er allemaal bij de beslissing betrokken is en wat het incident hen kost."
      notes={{
        materiaal: 'Stakeholderoverzicht vooraf, needs-ID uit oefening 2 en het laatste gesprek (transcriptie en audio).',
        ontwikkeling: 'Oefening 2 (28 september) naast het laatste gesprek (15 oktober).',
        bijlage: 'Bijlage 5, transcripties in het Engels.',
      }}
      herkomst={<>Eigen opnames van 28 september, 9 oktober en 15 oktober, uitgetypt (bijlage 5, in het Engels). Toestemming van de acteurs: <Todo />. Het stakeholderoverzicht maakte ik zelf <Todo>bevestigen</Todo> vóór het laatste gesprek. AI gebruikte ik voor het opschonen van de transcripties en het verdelen per spreker. De vragen en keuzes zijn van mij <Todo>bevestigen</Todo>.</>}>
      <h4>Wat heb ik gedaan?</h4>
      <p>In de ICSC speel ik een Business Development Rep van ReliaQuest. In een gesprek van 15 minuten ga ik bij FBMC, een bedrijf in employee benefits, na wat zij nodig hebben na een cybersecurity-incident. Mijn gesprekspartner is een mede-eigenaar.</p>
      <p>Dit bewijs laat zien hoe ik dat in drie gesprekken steeds beter deed: oefening 2 (28 september), oefening 3 (9 oktober) en mijn laatste oefening (15 oktober). Op 10 oktober adviseerde Michael, de winnaar van vorig jaar, me om een doelvraag te stellen, het antwoord te kwantificeren, naar de impact op de reputatie te vragen en het incident aan het doel te koppelen. Daarna maakte ik voor het laatste gesprek een stakeholderoverzicht, met per betrokkene wat die belangrijk vindt, welke vraag ik stel en welk bewijs ik laat zien.</p>

      <figure className="my-12 border-y border-taupe py-7">
        <figcaption className="text-base"><span className="font-semibold">Stakeholderoverzicht vooraf</span> <span className="text-ink-soft">(materiaal 0, datum: <Todo />)</span></figcaption>
        <p className="mt-4 font-display text-h3">Colin/Colleen, eigenaar en beslisser</p>
        <dl className="mt-5 grid grid-cols-[9rem_1fr] gap-x-6 gap-y-3 text-base">
          <dt className="font-semibold">Belangrijk</dt><dd>Vertrouwen van klanten, reputatie, klantverlies, kosten</dd>
          <dt className="font-semibold">Mijn vraag</dt><dd lang="en">“What would it mean for FBMC if clients lost trust?”</dd>
          <dt className="font-semibold">Bewijs</dt><dd>Speed- en credibility-slide, Forrester 224% (alleen als ze om return vraagt)</dd>
        </dl>
      </figure>

      <h4>Hoe sluit dit aan op het criterium?</h4>
      <h5>Directe stakeholders: wie beslist?</h5>
      <p>In oefening 2 vroeg ik naar zijn rol en of er nog iemand meebeslist. Dat bleek Max, de CIO. Mijn gesprekspartner beslist zelf niet. In oefening 3 begon ik met de vraag hoe hij bij het besluit betrokken is. Dat leverde Marcus Bell op, de IT-directeur, naast mijn gesprekspartner die de financiën en de klanten doet.</p>
      <Quote by="Mijn vraag in oefening 2">Besides yourself, is anyone else around FBMC typically involved in decisions like these?</Quote>
      <p>In mijn laatste gesprek vroeg ik hoe het besluitvormingsproces eruit zou zien. Daar kwam Alex uit, de andere mede-eigenaar, die bij een volgend gesprek aanschuift. Daarna vroeg ik naar zijn tijdlijn en controleerde ik de gegevens die ik over FBMC had gevonden: 50 jaar actief, 30 miljoen omzet, samenwerking met Leavitt.</p>
      <h5>Indirecte stakeholders: het team en de klanten</h5>
      <p>In oefening 2 vroeg ik wat er zou gebeuren als de aanval was gelukt. Het antwoord ging over reputatie en klanten, tot 120.000 dollar per jaar. Over het team hoorde ik dat ze met 12 tools werken, dat het hectisch is en dat er iemand kan opstappen. Toen ik vroeg wat dat kost, kreeg ik <span lang="en">“hard to say in exact measures”</span>.</p>
      <p>In mijn laatste gesprek kreeg ik per groep een getal:</p>
      <Figures caption="De volgorde in mijn laatste gesprek: eerst per groep een getal, dan samenvatten, de klant laten bevestigen en pas daarna presenteren."
        items={[
          ['5 → 11', 'het team: normaal ongeveer vijf, opgeschaald naar elf'],
          ['$20.000', 'het vertrouwen van een kleine klant'],
          ['6 cijfers', 'bij een grote klant'],
          ['5 divisies', 'die niet goed samenwerken'],
          ['Samen\u00advatting', 'incident, elf mensen, risico dat klanten weglopen'],
          ['Bevestigd', 'pas daarna mijn presentatie', true],
        ]} />
      <p>In oefening 2 vroeg ik al naar het team en de klanten. In mijn laatste gesprek kreeg ik per groep een concreet getal, vroeg ik expliciet naar het besluitvormingsproces en vatte ik alles samen voor ik ging presenteren.</p>

      <h4>Belangrijkste inzicht</h4>
      <p>In oefening 2 vroeg ik of ontdekken binnen vijf minuten snel genoeg zou zijn. Het antwoord was <span lang="en">“I'm not the expert, so I don't know”</span>. Een mede-eigenaar is meestal niet technisch, dus daar kan hij niets over zeggen. Dat leerde ik van Michael. Op businessniveau vragen werkt beter, naar klanten, geld en het team. In mijn laatste gesprek deed ik dat.</p>
      <h4>Waar ben ik trots op?</h4>
      <p>In het laatste gesprek snapte ik de context veel beter. Ik wist wat een manager belangrijk vindt, en door Michaels tip om op bedrijfsniveau te verkopen bleef ik weg van het technische. Ik ben trots op twee momenten. Eerst vroeg ik hoe de beslissing wordt genomen. Ik kreeg de naam Alex en een tijdlijn, waardoor ik wist wie er beslist en wanneer. Daarna bouwde ik het stap voor stap op, van een team van vijf naar elf, naar 20.000 dollar, naar een bedrag van zes cijfers en vijf divisies. Tot slot vatte ik samen en liet ik hem bevestigen, zodat het zijn eigen situatie was.</p>
    </Bewijs>
  )
}

export function Bewijs2() {
  const values = [
    ['Tijd', <><span className="font-sans">&lt;</span> 5 min</>, 'Zoiets hoeft niet in meer dan vier maanden te gebeuren, maar kan binnen vijf minuten onder controle zijn.'],
    ['Capaciteit', '20 meldingen', 'Nu vijf mensen, die met force multiplier twintig meldingen aankunnen, zodat ze niet naar zes of elf mensen hoeven.'],
    ['Vertrouwen', 'Klantdata', 'Gekoppeld aan zijn zorg om de klantinformatie veilig te houden.'],
    ['Groei', '10%', 'Gekoppeld aan zijn doel van 10% groei.'],
  ]
  return (
    <Bewijs n="2" area="Waarde creëren" title="Waarde op verschillende manieren"
      criteria={[['Succescriterium', 'Je creëert op verschillende manieren waarde voor organisatie en stakeholders.']]}
      kern="Dit bewijs laat zien hoe mijn slides en mijn manier van presenteren veranderden na de feedback van Michael (10 oktober), en hoe ik daardoor op meer manieren waarde liet zien."
      notes={{
        materiaal: 'Mijn slides en het presentatiefragment, waardekaart (welke waarde, voor wie, welk type).',
        ontwikkeling: 'Slides van 10 oktober (veel cases, vooral zichtbaarheid) naast die van 15 oktober (één case, meer soorten waarde).',
        bijlage: 'Bijlage 6, opname en transcriptie van mijn laatste gesprek.',
      }}
      herkomst={<>Mijn eigen slides, en de opname en transcriptie van mijn laatste gesprek (15 oktober, bijlage 6). Toestemming van de acteur: <Todo />. De cijfers komen uit de ReliaQuest-klantcase Auto Club Group (bron staat op de slide). In het fragment zeg ik <span lang="en">“over 15,000 companies”</span>. Dat is een verspreking, want op de slide staat 1.500+ klanten <Todo>bevestigen</Todo>. AI gebruikte ik voor het opschonen van de transcriptie en het controleren van cijfers <Todo>bevestigen</Todo>. De slides en keuzes zijn van mij.</>}>
      <h4>Wat heb ik gedaan?</h4>
      <p>Na het uitvragen van de situatie laat ik in het gesprek een korte presentatie zien met mijn slides. Daarin leg ik uit hoe ReliaQuest FBMC kan helpen.</p>
      <p>Voor Michaels feedback had ik een eerste slide met 1.200+ teammates, 1.000+ klanten en 6 centra. De tweede slide had drie pijlers (een duidelijk beeld, binnen minuten ontdekt, een team dat 24/7 meekijkt) en per pijler een eigen klantcase, bijvoorbeeld een ziekenhuissysteem dat 98% meer zichtbaarheid kreeg. Ik noemde daardoor vooral één soort waarde, zichtbaarheid, en veel losse onderdelen. Het presenteren vond ik lastig, omdat ik niet wist hoe diep ik de stof in moest.</p>
      <p>Michael adviseerde maximaal drie slides van samen ongeveer drie minuten, de drie woorden visibility, speed en force multiplier te gebruiken, een klantverhaal te kiezen dat past bij wat de koper zei en bij haar branche, en cijfers toe te voegen (80+ patenten, 2 tot 4 dollar terug per dollar). Ik koos daarom de verzekeraar Auto Club Group en zette de cijfers op de eerste slide.</p>
      <SlideRows rows={[
        { prefix: 'v1', label: 'Voor, 10 oktober:', sub: 'veel cases, vooral zichtbaarheid' },
        { prefix: 'v2', label: 'Na, 15 oktober:', sub: 'één case, meer soorten waarde' },
      ]} />

      <h4>Hoe sluit dit aan op het criterium?</h4>
      <p>In mijn laatste gesprek koppel ik mijn presentatie aan wat de acteur eerder vertelde en laat ik waarde op meer manieren zien.</p>
      <dl className="my-12 grid grid-cols-2 gap-x-10 gap-y-10">
        {values.map(([k, big, d]) => (
          <div key={k} className="border-t-2 border-ink pt-5">
            <dt className="font-semibold">{k}</dt>
            <dd><span className="mt-1 block font-display text-[2.6rem] leading-none">{big}</span><span className="mt-3 block text-ink-soft">{d}</span></dd>
          </div>
        ))}
      </dl>
      <p>De klantcase onderbouwt dit met een verzekeraar in dezelfde branche, met kleine teams en veel tools die niet goed samenwerkten. Op de slide staan +200% zichtbaarheid, -80% alertruis en -70% responstijd. In het gesprek zeg ik dat ze van 100 meldingen naar 20 gingen. Na elk onderdeel vraag ik:</p>
      <Quote by="Mijn vraag in het laatste gesprek">Do you see how this can be valuable to you?</Quote>

      <h4>Belangrijkste inzicht</h4>
      <p>Ik dacht dat ik alles moest laten zien. Michael liet me inzien dat één klantcase die past bij de koper en haar branche (de verzekeraar) meer doet, en dat ik mijn presentatie gewoon uit mijn hoofd moet leren.</p>
      <h4>Waar ben ik trots op?</h4>
      <p>Mijn eerste slides zaten vol tekst en gingen vooral over onze USP's. De tweede versie is gebouwd op de unique buying reasons van de klant, dus in zijn taal. De voorbeeldcase komt uit de branche waarin hij zelf zit, een verzekeraar, en daardoor kan hij die makkelijker vergelijken met zijn eigen bedrijf.</p>
      <p>Ik ben ook trots op hoe ik de slides gebruik. In de eerste versie stonden alle feiten en USP's van het bedrijf erop. Nu vraag ik aan het begin van het gesprek naar zijn beslissingscriteria, wat hij belangrijk vindt, en koppel ik de slides daaraan. Ik licht ze dus niet allemaal toe, en zo wordt het persoonlijk. Bij elke oefening kwam ik een stap verder en stond ik met meer zekerheid voor de klant. Zo kon ik het beter uitleggen.</p>
    </Bewijs>
  )
}

export function Bewijs3() {
  const marks = [
    ['Eind deel 1', 'Vraag naar de reactietijd; ’s nachts kijkt niemand mee'],
    ['± 2 minuten', 'Opname gestopt, black-out'],
    ['Begin deel 2', 'Terug met het haakje “foundation”'],
    ['Binnen 3 minuten', 'Samenvatting, daarna top 20 klanten, 10 miljoen omzet per jaar'],
  ]
  return (
    <Bewijs n="3" area="Aanpassingsvermogen" title="Vastlopen en herstellen in een gesprek"
      criteria={[
        ['Indicator', 'Ik heb korte tijd nodig om effectief te gaan werken als omstandigheden, afspraken of processen zijn veranderd.'],
        ['Indicator', 'Ik onderneem acties om me zo snel mogelijk aan te passen aan nieuwe omstandigheden.'],
      ]}
      kern="In oefening 3 (9 oktober) liep ik vast. Binnen drie minuten na mijn terugkeer was het gesprek weer op het niveau van daarvoor."
      notes={{
        materiaal: 'De black-out in oefening 3 (audio, transcriptie, aantekeningen) en mijn reflectie.',
        ontwikkeling: 'Vastlopen en herstel in oefening 3 (9 oktober), en een onverwachte vraag in het laatste gesprek (15 oktober).',
        bijlage: 'Bijlage 7, en mijn reflectie in bijlage 2.',
      }}
      herkomst={<>Eigen opnames van 9 oktober (twee delen), uitgetypt (bijlage 7, in het Engels), de foto's van mijn aantekeningen en mijn reflectie (bijlage 2). Toestemming van de acteur: <Todo />. AI gebruikte ik voor het opschonen van de transcripties. Mijn reflectie en de vluchtroutes zijn van mij <Todo>bevestigen</Todo>.</>}>
      <h4>Wat heb ik gedaan?</h4>
      <p>Ik had na veel feedback op oefening 1 en 2 niet meer goed door wat ik moest aanpassen en wat gewoon van mezelf was. Ik wilde de structuur goed aanhouden om efficiënt te zijn en had zoveel op mijn blaadjes geschreven dat ik weinig schrijfruimte had. Dat gaf stress. Na vijf minuten begon ik pas aan mijn eerste SPIN-vraag en dacht ik dat ik het aan het verkloten was. Ik ben perfectionistisch, dus ik dacht meteen dat het helemaal slecht ging. Daarna kreeg ik een black-out van ongeveer twee minuten.</p>
      <p>Ik stopte met opnemen, zei dat ik even niet wist hoe ik verder moest en sprak met de vier mensen die in de kamer zaten. Zij vroegen of ik wilde stoppen. Ik zei nee en we gingen door. Zij vonden het supergoed gaan, wat ik zelf niet doorhad. Dat gaf me motivatie. Daarna pakte ik het gesprek weer op met een woord uit het antwoord van de acteur: “foundation”.</p>

      <figure className="my-14">
        <div className="relative grid grid-cols-[5fr_2fr_6fr] text-base">
          <div className="relative pt-4 font-semibold">Deel 1<Pen shape="line" width={6} color="var(--color-ink)" duration="1s" threshold={0.9} className="left-0 top-0 h-[6px] w-full" /></div>
          <div className="pt-4 text-center text-ink-soft">stilte</div>
          <div className="relative pt-4 font-semibold">Deel 2, na de black-out<Pen shape="line" width={6} delay="1.6s" duration="1.2s" threshold={0.9} className="left-0 top-0 h-[6px] w-full" /></div>
          <span className="absolute left-[calc(5/13*100%)] top-11 h-6 w-[calc(2/13*100%)]"><Pen shape="bracket" delay="1s" duration=".5s" threshold={0.9} className="inset-0 h-full w-full" /></span>
        </div>
        <ol className="mt-16 grid grid-cols-4 gap-6 text-base">
          {marks.map(([k, d], i) => (
            <li key={k} className={`border-t pt-3 ${i === 1 ? 'border-wine' : 'border-taupe'}`}><span className="block font-semibold">{k}</span><span className="mt-1 block text-ink-soft">{d}</span></li>
          ))}
        </ol>
        <figcaption className="mt-6 text-base text-ink-soft">Verloop van de opname van oefening 3. Foto's van mijn volgeschreven aantekeningenblad en van mijn nieuwe indeling: <Todo /></figcaption>
      </figure>

      <h4>Hoe sluit dit aan op de indicatoren?</h4>
      <h5>Ik heb korte tijd nodig om effectief te gaan werken als omstandigheden zijn veranderd</h5>
      <Quote by="Oefening 3, het begin van deel 2">You said something about having a good foundation. Can you tell me a little bit more about the foundation you're currently having?</Quote>
      <p>Daarna vroeg ik door op de reactietijd van 10 uur en op de werkdruk van het team. Vervolgens vatte ik samen wat ik had gehoord. Toen kreeg ik de impact boven tafel: de top 20 klanten, 10 miljoen omzet per jaar. Binnen drie minuten na mijn terugkeer was het gesprek dus weer op het niveau van voor de black-out, met een bedrag erbij.</p>
      <h5>Ik onderneem acties om me zo snel mogelijk aan te passen aan nieuwe omstandigheden</h5>
      <p>Naar aanleiding van oefening 3 heb ik twee vluchtroutes voor als ik vastloop. In het tweede deel van oefening 3 zie je beide terug: het haakje “foundation” en de samenvatting.</p>
      <div className="my-10 grid grid-cols-2 gap-10">
        <div className="border-t-2 border-ink pt-5"><p className="text-base text-ink-soft">Vluchtroute 1</p><p className="font-display text-h3">Samenvatten</p><p className="mt-3">Ik vat samen wat ik heb gehoord, zodat ik mezelf tijd geef om nieuwe punten te vinden.</p></div>
        <div className="border-t-2 border-ink pt-5"><p className="text-base text-ink-soft">Vluchtroute 2</p><p className="font-display text-h3">Doorpakken</p><p className="mt-3">Ik pak door op het laatste wat de ander zei, zodat ik altijd een haakje heb.</p></div>
      </div>
      <p>Een tweede actie betreft het AI-bezwaar van de klant. In oefening 2 kwam dat op. Ik antwoordde toen kort en schoof het door: <span lang="en">“I will deep dive into that later”</span>. Daarna heb ik een betere reactie geoefend (<Todo>invullen: hoe en met wie</Todo>). In mijn laatste gesprek kwam het bezwaar opnieuw:</p>
      <Quote by="De klant in mijn laatste gesprek">Isn't this something AI can help us already?</Quote>
      <p>Ik vroeg eerst waar de vraag vandaan kwam, gaf antwoord en controleerde of mijn antwoord klopte (<span lang="en">“did I address your question correct?”</span>). Het is geen verrassing meer, want ik had het geoefend. Dat laat zien dat ik het na oefening 2 anders ben gaan aanpakken.</p>

      <h4>Belangrijkste inzicht</h4>
      <p>Op het moment zelf dacht ik dat het helemaal misging. De vier mensen in de kamer vonden het supergoed gaan, en dat had ik zelf niet door. Ik heb geleerd dat rust niet erg is en dat ik op het laatste punt kan doorvragen of kan gaan samenvatten.</p>
      <h4>Waar ben ik trots op?</h4>
      <p>Toen ze vroegen of ik wilde stoppen, zei ik nee en gingen we door. Bij de black-out merkte ik dat ik het moeilijk vond om te oefenen met een buyer die ik goed kende. Ik voelde ook een beetje prestatiedruk, omdat het anders niet goed genoeg zou zijn. Ik ben trots dat ik me herpakte en dat ik de black-out niet verder het gesprek in heb meegenomen, zodat het salesgesprek is blijven doorgaan.</p>
    </Bewijs>
  )
}

export function Bewijs4() {
  return (
    <Bewijs n="4" area="Aanpassingsvermogen" title="Het aanpassingslogboek"
      criteria={[
        ['Indicator', 'Ik pas op verzoek de manier van werken aan veranderende omstandigheden.'],
        ['Indicator', 'Ik laat het oude gemakkelijk los en ben nieuwsgierig naar nieuwe manieren van werken.'],
      ]}
      kern="Ik dacht altijd dat ik alles moest weten en alles moest noemen."
      notes={{
        materiaal: 'Michaels feedback (10 oktober), opening en rapport uit het gesprek met hem en uit mijn laatste gesprek.',
        ontwikkeling: 'Rapport van ongeveer drie minuten naar ongeveer één, keuzes maken in plaats van alles noemen.',
        bijlage: 'Bijlage 8, opnames en transcripties.',
      }}
      herkomst={<>Opname en transcriptie van de feedbacksessie met Michael (10 oktober, met Raymond erbij), van mijn oefengesprek met hem en van mijn laatste gesprek (15 oktober), bijlage 8. Toestemming van Michael en van de acteur: <Todo />. AI gebruikte ik om Michaels feedback om te zetten in concrete adviezen en zinnen. Of ik ze overnam, koos ik zelf <Todo>bevestigen</Todo>.</>}>
      <h4>Wat heb ik gedaan?</h4>
      <p>Op 10 oktober deed ik een oefengesprek met Michael, de winnaar van vorig jaar, en kreeg ik veel feedback van hem, met Raymond erbij. Bij hem duurde mijn rapport (de opening met small talk, voordat ik naar de situatie vraag) ongeveer drie minuten. Dat wordt in de opname van de feedback ook gezegd.</p>
      <Quote by="Feedbacksessie, 10 oktober">I think we were in rapport for three</Quote>
      <p>Ik liet meerdere cases per pijler zien, wat te veel denkwerk is in een competitie, en ik wist niet hoe diep ik de stof in moest.</p>
      <p>Michael adviseerde het rapport te beperken tot ongeveer een tot twee minuten (<span lang="en">“at a minute you need to be out of rapport”, “around one to two”</span>), minder techniek te gebruiken en te kiezen wat telt. Ik besloot om maximaal twee dingen te kiezen en daar dieper op in te gaan, en om een vaste case en een vaste opzet voor mijn presentatie te gebruiken, zodat ik efficiënter ben. Dit bewijs gaat over mijn werkwijze. De slides zelf staan in <a className="ink-link font-semibold text-wine" href="#bewijs-2">bewijs 2</a>.</p>

      <h4>Hoe sluit dit aan op de indicatoren?</h4>
      <h5>Ik pas op verzoek de manier van werken aan</h5>
      <p>In mijn laatste gesprek (15 oktober) houd ik de opening kort. Na de begroeting check ik de 15 minuten en vraag ik wat hij al van ReliaQuest weet. Het rapport duurde ongeveer een minuut, tegenover ongeveer drie minuten bij Michael.</p>
      <figure className="relative my-12">
        <figcaption className="sr-only">Duur van het rapport: ongeveer drie minuten op 10 oktober, ongeveer één minuut op 15 oktober.</figcaption>
        <div aria-hidden="true" className="space-y-6 text-base">
          <div className="grid grid-cols-[11rem_1fr] items-center gap-6">
            <span>10 okt, bij Michael</span>
            <span className="flex items-center gap-4"><span className="h-10 w-[75%] bg-taupe" /><span className="whitespace-nowrap font-display text-[1.75rem]"><span className="font-sans">±</span> 3 min</span></span>
          </div>
          <div className="grid grid-cols-[11rem_1fr] items-center gap-6">
            <span className="font-semibold">15 okt, laatste gesprek</span>
            <span className="flex items-center gap-4"><span className="h-10 w-[25%] bg-wine" /><span className="whitespace-nowrap font-display text-[1.75rem]"><span className="font-sans">±</span> 1 min</span></span>
          </div>
        </div>
        <span className="absolute inset-y-0 left-[calc(11rem+1.5rem)] right-0"><Pen shape="arrowDown" className="left-[58%] top-[30px] h-[60px] w-[16%]" /></span>
      </figure>
      <p>In mijn oefengesprek met Michael ging de small talk nog over Orlando, het weer, Duitsland en auto's. Het voelde erg onnatuurlijk om het kort te houden (“boom, gewoon door”), maar ik deed het wel. Het heeft me in de eerste ronde van de ICSC punten gekost, want de judges waren er geen fan van.</p>
      <h5>Ik laat het oude gemakkelijk los</h5>
      <p>Mijn oude werkwijze was alles noemen en alles willen weten. Nu kies ik een of twee grote punten en filter ik als een trechter. Dat zie je in mijn laatste gesprek terug in hoe ik doorvraag op wat hij zelf het belangrijkste vindt, het vertrouwen van klanten en de belasting van het team, in plaats van alles te willen afvinken. Ik kreeg het ook voor elkaar om zonder papier mijn presentatie uit mijn hoofd te doen. Het was moeilijk om tijdens het gesprek keuzes te maken, maar het werkte.</p>

      <h4>Belangrijkste inzicht</h4>
      <p>Dit gesprek heeft mij het meest bewogen, want het klikte dat het anders moest. Mijn kijk op SPIN is fundamenteel veranderd. Ik dacht dat ik alles moest weten, maar nu klamp ik me vast aan een of twee grote punten en filter ik als een trechter. Ook het advies om aan het eind van een zin terug te koppelen wat ik eerder hoorde (<span lang="en">“You told me that”</span>) houdt het persoonlijk en toch efficiënt.</p>
      <h4>Waar ben ik trots op?</h4>
      <p>In mijn laatste gesprek was ik veel sneller, bleef ik binnen de tijd en redde ik het bijna. Dat gaf mij een vertrouwd gevoel. Het korte rapport voelde erg onnatuurlijk. Het grappige is dat het me uiteindelijk mijn kop heeft gekost. De judges waren er geen fan van en ik heb daar punten laten liggen, terwijl rapport normaal de core van mijn gesprek is. Ik ging na de eerste ronde van de ICSC niet door, mede doordat ik die punten heb laten liggen. Ik heb geleerd om dichter bij mezelf en mijn eigen stijl te blijven en niet alles voor waar aan te nemen.</p>
      <h4>Wat wil ik nog verbeteren?</h4>
      <p>Ik wil mijn presentatie nog beter koppelen aan wat de klant zei en niet alles erbij halen, maar bij elk punt zeggen: dit zie je, dit doen we, zie je de waarde? Ik wil ook laten gaan dat ik denk dat ik niet goed ben in SPIN, en genieten door te weten dat ik het kan.</p>
    </Bewijs>
  )
}
