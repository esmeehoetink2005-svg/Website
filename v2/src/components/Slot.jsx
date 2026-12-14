import { Fragment } from 'react'
import { Container, ChapterHead, Pen, Todo } from './ui.jsx'

export function Conclusie() {
  return (
    <section id="conclusie" aria-labelledby="conclusie-t" className="scroll-mt-20 border-t border-taupe py-40">
      <Container>
        <ChapterHead n="4" id="conclusie-t" title="Je verliest nooit als je niet meedoet" />
        <div className="mt-20 grid grid-cols-12 gap-8">
          <div className="col-span-6 col-start-2 space-y-5">
            <p className="text-lead">De ICSC zelf ging anders dan ik hoopte. Ik kwam niet door de eerste ronde.</p>
            <p>Dat was een grote teleurstelling voor me, omdat ik dit absoluut wel had verwacht, en het maakte het erg moeilijk. Ik ging door naar de wildcard en werd daar vijfde in de room. Dat gesprek ging helemaal niet goed. Ik was moe en uit het veld geslagen, ook al had ik me na de teleurstelling goed herpakt. Het was moeilijk om er nog te zijn, omdat ik dit eerder zo had meegemaakt, alsof ik dan niet goed genoeg zou zijn. Toch heb ik me kunnen herpakken.</p>
            <figure className="!my-12 border-y border-taupe py-6">
              <figcaption className="sr-only">Scores van twee judges voor hetzelfde gesprek: de ene gaf vijf keer een 9, de andere vijf keer een 5.</figcaption>
              <div aria-hidden="true" className="grid grid-cols-[9rem_1fr] items-baseline gap-y-3">
                <span className="text-base text-ink-soft">Judge 1</span><span className="font-display text-[2.6rem] leading-none tracking-[0.3em]">99999</span>
                <span className="text-base text-ink-soft">Judge 2</span><span className="font-display text-[2.6rem] leading-none tracking-[0.3em]">55555</span>
              </div>
              <p aria-hidden="true" className="mt-4 text-base text-ink-soft">Hetzelfde gesprek, twee judges.</p>
            </figure>
            <p>Toen ik mijn scores terugkreeg, zag ik bij de ene judge alleen maar 9'en en bij de andere alleen maar 5'en, voor hetzelfde gesprek. Daardoor zag ik later in dat je soms ook geluk moet hebben, want goed is natuurlijk niet objectief. Dat maakte het makkelijker te accepteren, al wil ik niet zeggen dat ik niet meer teleurgesteld was. Mijn eerste interne reactie was dat ik niet goed genoeg was. Later besefte ik dat je nooit verliest als je niet meedoet. Ik blijf meedoen, ook al is dat soms spannend, en dat leert me veel over mezelf.</p>
          </div>
          <div className="col-span-4 col-start-9 space-y-6">
            <img src="./img/role-play-day-2.webp" alt="Esmee tijdens role play day 2 van de ICSC" width="1000" height="1627" loading="lazy" className="aspect-[4/5] w-full rounded-[2px] object-cover" />
            <img src="./img/team-coaches.webp" alt="Het ICSC-team met de coaches" width="1100" height="1410" loading="lazy" className="aspect-[4/3] w-full rounded-[2px] object-cover" />
          </div>
        </div>

        <div className="mt-28 grid grid-cols-12 gap-8">
          <div className="col-span-4">
            <h3 className="font-display text-h3">Nulmeting en eindmeting</h3>
            <dl className="mt-8 grid grid-cols-2 gap-6">
              <div><dt className="text-base text-ink-soft">Aanpassen, aan het begin</dt><dd className="mt-2 font-display text-[4.5rem] leading-none">4</dd></div>
              <div><dt className="text-base text-ink-soft">Aanpassen, na de ICSC</dt><dd className="relative mt-2 inline-block font-display text-[4.5rem] leading-none text-wine">4,5<Pen shape="circle" className="-left-6 -top-4 h-[calc(100%+30px)] w-[calc(100%+48px)]" /></dd></div>
            </dl>
            <p className="mt-3 text-base text-ink-soft">Op een schaal van 1 tot 5.</p>
          </div>
          <p className="col-span-6 col-start-6 text-lead">Deze ervaring heeft me veel veerkrachtiger gemaakt, maar het zou een leugen zijn als ik zeg dat ik naar een 5 ben gegaan. Ik denk dat het me ergens ook heeft afgeschrikt. Rationeel doet dit wel veel. Vroeger deed aanpassen veel met me op emotioneel vlak. Nu betrek ik het minder snel op mezelf en zie ik het eerder situationeel.</p>
        </div>

        <div className="mt-28 grid grid-cols-12 gap-8">
          {[
            ['Leerdoel 1', 'De behoefte achterhalen', <>In oefening 2 vroeg ik al naar het team en de klanten, maar kreeg ik weinig concrete getallen en wist ik niet dat je met een mede-eigenaar op businessniveau moet praten. In mijn laatste gesprek kreeg ik per groep een getal, vroeg ik naar het besluitvormingsproces en vatte ik samen voor ik ging presenteren. In mijn presentatie liet ik waarde op meer manieren zien (tijd, capaciteit van het team, vertrouwen en groei) met één klantcase in plaats van meerdere (bewijs 1 en 2). Dit neem ik mee. Ik stel open vragen en weet waar ik het over heb, zonder dingen in te vullen. Ik moet wel verbanden kunnen leggen. Ik vat veel samen en laat de klant prioriteren, zodat ik weet waar ik me het meest op moet focussen. Na een samenvatting check ik altijd of dit alles is wat hij nu <span lang="en">“on his mind”</span> heeft.</>],
            ['Leerdoel 2', 'Overzicht bewaren', <>In oefening 3 liep ik ongeveer twee minuten vast. Ik heb sindsdien twee vluchtroutes, samenvatten of doorpakken op het laatste wat de ander zei, en in mijn laatste gesprek kon ik een lastig bezwaar rustig oppakken. Na Michaels feedback koos ik maximaal twee punten om dieper op in te gaan, en mijn rapport ging van ongeveer drie minuten naar ongeveer een minuut (bewijs 3 en 4). Dat korte rapport voelde onnatuurlijk en kostte me in de eerste ronde punten, omdat de judges er geen fan van waren. Ik heb geleerd om dichter bij mezelf en mijn eigen stijl te blijven en niet alles voor waar aan te nemen.</>],
          ].map(([k, t, d]) => (
            <article key={k} className="col-span-5 border-t-2 border-ink pt-5 first:col-start-2">
              <h3><span className="block text-base text-ink-soft">{k}</span><span className="mt-1 block font-display text-h3">{t}</span></h3>
              <p className="mt-4">{d}</p>
            </article>
          ))}
          <article className="col-span-10 col-start-2 mt-10 bg-blush px-12 py-10">
            <h3 className="font-display text-h3">Ontwikkeling op commercieel vlak</h3>
            <p className="mt-4 max-w-[62ch]">Commercieel leerde ik dat een gesprek meer oplevert als ik per betrokkene vraag naar getallen (team, klanten, groei) en mijn voorstel daaraan koppel. Eén passende klantcase is sterker dan veel losse onderdelen. <Todo>bevestigen en aanvullen in je eigen woorden</Todo></p>
          </article>
        </div>
      </Container>
    </section>
  )
}

const starr = [
  ['Oefening 1, 22 september', [
    ['Situatie', 'Mijn eerste oefengesprek voor de ICSC, 15 minuten. Ik had er veel zin in en het voelde goed. Ik kwam iets te laat doordat ik de verkeerde trein had gepakt.'],
    ['Taak', 'Een goede eerste toon zetten; ik had me goed voorbereid en veel gelezen en video\'s bekeken.'],
    ['Actie', 'Ik wilde de small talk en de SPIN heel goed doen en hield de tijd niet genoeg in de gaten, want ik ben een kletser. Aan het begin was ik mijn pen kwijt en zocht ik chaotisch ernaar, tot ik er een van een docent kreeg.'],
    ['Resultaat', 'Ik kwam tot de afsluiting, maar maakte geen vervolgafspraak en miste laatste punten.'],
    ['Reflectie', 'Ik wilde meer productkennis opbouwen, maar achteraf hoeft het niet technischer: het gaat om de unique buying reasons, dus wat het de klant oplevert (tijd, kosten, doelen, visibility) en niet wat het product doet. Voortaan bewaak ik de tijd, houd ik de small talk korter en leg ik mijn pen vooraf klaar.'],
  ]],
  ['Oefening 2, 28 september', [
    ['Situatie', 'Mijn tweede oefengesprek. We kwamen net uit een harde sessie met de coaches, waarin we op ons kop kregen omdat we een eerder onderdeel niet goed genoeg hadden gedaan. Daardoor zat de druk erop en was het lastig om erin te komen. Ik had ook weinig tijd: de school ging nog maar 20 minuten open, er ging halverwege een bel dat we binnen 5 minuten het gebouw uit moesten en we werden steeds onderbroken.'],
    ['Taak', 'Het gesprek voeren en de situatie en het probleem uitvragen.'],
    ['Actie', 'Er zat structuur in, maar ik wist nog niet goed hoe ik het moest zeggen en wat de essentie was. Ik wilde efficiënt zijn: iets zeggen en dan door naar het volgende. Ik denk dat dit met vertrouwen te maken had. De needs-ID ging volgens mij wel goed.'],
    ['Resultaat', 'Het gesprek was matig, niet super; ik vond mijn eerste gesprek beter. Ik sloot af met een voorstel voor een demo met Max.'],
    ['Reflectie', 'Er waren veel externe factoren, waardoor ik me er slecht over voelde. Wat ik leerde: dit soort gesprekken mogen er ook tussen zitten, ik doe gewoon mijn best. Ik ga eraan werken om te weten welke woorden en zinnen ik wil gebruiken en wat de essentie is.'],
  ]],
  ['Oefening 3, 9 oktober', [
    ['Situatie', 'Derde oefengesprek, dat heel goed begon. We hadden veel feedback gekregen op oefening 1 en 2, waardoor ik niet meer goed wist wat ik moest aanpassen en wat van mezelf was.'],
    ['Taak', 'De structuur goed aanhouden om efficiënt te zijn; op advies van de Finnen (een eerdere oefening) probeerden we als team een doelvraag uit.'],
    ['Actie', 'Ik had veel op mijn blaadjes geschreven om structuur te houden, maar had daardoor weinig schrijfruimte en kreeg stress. Ik had ook formuleringen als “What brought you into employee benefits consultancy?” die simpeler moeten: “What was the reason you started working at FBMC?”. Na vijf minuten begon ik pas aan mijn eerste SPIN-vraag en dacht ik dat ik het aan het verkloten was. Ik ben perfectionistisch, dus ik dacht: dit gaat helemaal slecht.'],
    ['Resultaat', 'Ik kreeg een black-out. Ik stopte met opnemen en zei dat ik even niet wist hoe ik verder moest, en sprak met de mensen om me heen (we zaten met vier in de kamer). Zij vroegen of ik wilde stoppen; ik zei nee en we gingen door. Zij vonden het juist supergoed, wat ik zelf niet doorhad en wat mij motivatie gaf. Daarna pakte ik het op met “foundation”.'],
    ['Reflectie', 'Ik heb twee vluchtroutes: samenvatten wat ik gehoord heb, zodat ik mezelf tijd geef om nieuwe punten te vinden, of doorpakken op het laatste wat hij zei, zodat ik altijd een haakje heb. Vragen moeten simpeler, want ik heb maar 15 minuten.'],
  ]],
  ['Gesprek met Michael, 10 oktober', [
    ['Situatie', 'Oefengesprek en feedbacksessie met de winnaar van vorig jaar.'],
    ['Taak', 'Leren wat een gesprek efficiënter en sterker maakt.'],
    ['Actie', 'Eerder hadden de Finnen een doelvraag aangeraden, die we in oefening 3 probeerden en daarna schrapten omdat hij niet paste. Michael adviseerde om hem toch weer in te koppelen, zodat je altijd een mogelijkheid hebt om te bewegen als je uit de SPIN niet genoeg krijgt. Over efficiëntie: als iemand “trust” noemt als beslissingscriterium is doorvragen in het echte leven goed, maar in 15 minuten kom je er niet uit. We concludeerden dat we moesten vragen naar wat er op het blaadje van de koper staat. Verder adviseerde hij het rapport te beperken tot ongeveer een minuut, getallen uit te vergroten en drie korte slides te gebruiken.'],
    ['Resultaat', 'Een lijst concrete aanpassingen. Ik voelde wel druk, want ik zat kort binnen de tijd en alles gaat nu om tijd.'],
    ['Reflectie', 'Dit gesprek heeft mij het meest bewogen: het klikte dat het anders moest. Michael gaf veel goede feedback over hoe je een salesgesprek aangaat, over timemanagement (op welke minuut je waar moet zitten) en over de presentatie, die ik gewoon uit mijn hoofd moet leren. Aan het eind van elke zin terugkoppelen wat ik eerder hoorde (“You told me that”) houdt het persoonlijk en toch efficiënt. Fundamenteel veranderde mijn kijk op SPIN: ik dacht dat ik alles moest weten, nu klamp ik me vast aan een of twee grote punten en filter ik als een trechter.'],
  ]],
  ['Oefening 5, 15 oktober', [
    ['Situatie', 'Mijn laatste oefengesprek, na Michaels feedback.'],
    ['Taak', 'Zijn adviezen toepassen: de tijd bewaken, de small talk kort houden, een vaste presentatie, terugkoppelen met “You told me that” en me richten op een of twee grote punten.'],
    ['Actie', 'Ik hield de small talk kort (“boom, gewoon door”), wat onnatuurlijk voelde, gebruikte mijn presentatie uit mijn hoofd en koppelde terug op wat de klant eerder zei.'],
    ['Resultaat', 'Ik was veel sneller, bleef binnen de tijd en redde het bijna. Dat gaf mij een vertrouwd gevoel.'],
    ['Reflectie', 'Ik moet blijven oefenen; kort small talk voelt nog onnatuurlijk. Ik wil mijn presentatie nog beter koppelen aan wat de klant zei, niet alles erbij halen, en genieten door te weten dat ik het kan.'],
  ]],
]

const ai = [
  ['Transcripties van de oefeningen', 'Tekst per spreker verdeeld en namen van het bedrijf en product gecorrigeerd', 'Ik controleerde cijfers en namen (bijvoorbeeld 1.500+ klanten en 1.200+ teamleden)'],
  ['Beoordeling van de gesprekken', 'Het gesprek vergeleken met het ICSC-beoordelingsformulier', <Todo>invullen: wat ik overnam en wat niet</Todo>],
  ['Feedback van Michael en coach', 'Omgezet in concrete adviezen en zinnen', 'Ik paste ze toe in mijn slides en gesprek'],
  ['Intakeformulier en leerdoelen', 'Hielp met formuleren', <>De doelen, mijn ervaring en mijn keuzes zijn van mij <Todo /></>],
  ['Opzet van dit portfolio', 'Stelde de structuur en de bewijzen voor', 'Ik koos de bewijzen en schrijf mijn reflecties zelf'],
  ['Spindiagram', <Todo>invullen: of de scores van mij of van AI kwamen</Todo>, <Todo />],
]

function Bijlage({ n, title, children }) {
  return (
    <details className="group border-t border-taupe">
      <summary className="grid cursor-pointer list-none grid-cols-12 items-baseline gap-8 py-6 marker:hidden hover:bg-blush/40 [&::-webkit-details-marker]:hidden">
        <span className="col-span-2 font-display text-h3 text-wine">{n}</span>
        <h3 className="col-span-9 text-lead font-semibold">{title}</h3>
        <span aria-hidden="true" className="col-span-1 justify-self-end text-[2rem] font-semibold leading-none text-wine transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="grid grid-cols-12 gap-8 pb-12">
        <div className="col-span-9 col-start-3 space-y-4">{children}</div>
      </div>
    </details>
  )
}

export function Bijlagen() {
  return (
    <section id="bijlagen" aria-labelledby="bijlagen-t" className="scroll-mt-20 border-t border-taupe py-40">
      <Container>
        <ChapterHead n="5" id="bijlagen-t" title="Extra randvoorwaarden en bijlagen">
          De verplichte onderdelen van het portfolio staan als bijlage, en elk bewijs heeft zijn eigen ondersteunende bijlage.
        </ChapterHead>
        <div className="mt-20 border-b border-taupe">
          <Bijlage n="1" title="Intakeformulier, inclusief leerdoelen">
            <p>Nog aanvullen: spindiagram op dia 2, semester en HUB. <Todo>link naar bijlage</Todo></p>
          </Bijlage>
          <Bijlage n="2" title="Reflectiemethode (STARR)">
            <p>Direct na elke oefening reflecteer ik binnen 24 uur, ongeveer 10 minuten: eerst inspreken, daarna uittypen volgens STARR. Na een mijlpaal (de feedback van Michael, de competitie) schrijf ik een uitgebreidere reflectie. Elke reflectie eindigt met één concrete aanpassing voor de volgende keer.</p>
            <p>STARR: Situatie (wat was het gesprek), Taak (wat wilde ik bereiken), Actie (wat deed ik), Resultaat (wat gebeurde er), Reflectie (wat leerde ik en wat doe ik anders).</p>
            <p><span className="font-semibold">Waarom STARR.</span> Ik ken deze methode al, dus ik kan hem direct na een gesprek goed toepassen. STARR scheidt wat er gebeurde (Situatie, Taak, Actie, Resultaat) van wat ik ervan leer (Reflectie). Dat past bij mijn skill Aanpassingsvermogen, waar ik wil zien hoe ik na een onverwachte wending weer effectief werk, en bij mijn leerdoel om overzicht te bewaren. In elke reflectie noem ik ook hoe ik me voelde (zelfvertrouwen, druk), omdat dat mijn gesprekken beïnvloedt.</p>
            {starr.map(([t, rows]) => (
              <section key={t} className="!mt-10">
                <h4 className="font-display text-h3">{t}</h4>
                <dl className="mt-4 grid grid-cols-[8rem_1fr] gap-x-6 gap-y-3">
                  {rows.map(([k, v]) => <Fragment key={k}><dt className="font-semibold">{k}</dt><dd>{v}</dd></Fragment>)}
                </dl>
              </section>
            ))}
          </Bijlage>
          <Bijlage n="3" title="Ondertekend logboek">
            <p>Per activiteit of mijlpaal, met een totaal van 140 SBU, getekend door trainer, expert of begeleider. Nu staan alleen de vijf oefengesprekken erin; voorbereiding, script, slides, onderzoek, oefenen, feedback, reflectie en de competitieweek moeten er nog bij. <Todo>link naar logboek</Todo></p>
          </Bijlage>
          <Bijlage n="4" title="Toepassing van AI">
            <p><span className="font-semibold">Tool:</span> Claude <Todo>invullen: andere tools</Todo>. <span className="font-semibold">Principe:</span> AI hielp met structuur en taal, de inhoud van de gesprekken, mijn keuzes en mijn reflecties zijn van mij.</p>
            <p><span className="font-semibold">Niet met AI gedaan:</span> de oefengesprekken zelf, mijn antwoorden daarin en mijn reflecties.</p>
            <p><span className="font-semibold">Controle en privacy:</span> cijfers controleerde ik tegen de ReliaQuest-bron; opnames en namen deelde ik alleen met toestemming <Todo />.</p>
            <table className="!mt-8 w-full text-base">
              <caption className="sr-only">Waarvoor ik AI gebruikte en wat ik zelf deed</caption>
              <thead><tr className="border-b-2 border-ink text-left"><th scope="col" className="pb-3 pr-6 font-semibold">Waarvoor</th><th scope="col" className="pb-3 pr-6 font-semibold">Wat AI deed</th><th scope="col" className="pb-3 font-semibold">Wat ik zelf deed en controleerde</th></tr></thead>
              <tbody>{ai.map(([a, b, c], i) => <tr key={i} className="border-b border-taupe align-top"><th scope="row" className="py-3 pr-6 text-left font-semibold">{a}</th><td className="py-3 pr-6">{b}</td><td className="py-3">{c}</td></tr>)}</tbody>
            </table>
            <p><span className="font-semibold">Gebruikte prompts:</span> <Todo>invullen: voeg de belangrijkste prompts toe als bijlage</Todo></p>
          </Bijlage>
          <Bijlage n="5–8" title="Ondersteuning bij bewijs 1 tot en met 4">
            <p>Opnames en transcripties van de gesprekken, per bewijs: bijlage 5 bij bewijs 1, bijlage 6 bij bewijs 2, bijlage 7 bij bewijs 3 en bijlage 8 bij bewijs 4. De gesprekken zijn in het Engels; de transcripties zijn automatisch gemaakt, dus namen en cijfers kunnen fouten bevatten. <Todo>links naar bijlagen</Todo></p>
          </Bijlage>
        </div>
      </Container>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-ink pb-14 pt-32 text-paper">
      <Container>
        <p className="font-display text-[clamp(72px,8vw,120px)] leading-[0.95]">Ik blijf meedoen.</p>
        <div className="mt-20 flex items-end justify-between border-t border-paper/25 pt-6 text-base">
          <p className="text-paper/85">Esmee Hoetink, Portfolio Vrije Ruimte VRIRUJ20. Begeleider Raymond Jansen, beoordelaar Carl Dahmen.</p>
          <a href="#top" className="ink-link py-2 font-semibold">Terug naar boven</a>
        </div>
      </Container>
    </footer>
  )
}
