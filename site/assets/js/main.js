// Cijfers uit het logboek (tabel 5: start t/m ronde 8)
const DATA = {
  labels: ['Start', 'R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7', 'R8'],
  loyaliteit: [52.4, 65.2, 67.9, 60.9, 55.1, 67.1, 67.6, 68.6, 67.5],
  tevredenheid: [54.5, 71.9, 73.4, 76.2, 76.8, 76.7, 72.2, 72.9, 75.2],
  verzuim: [4, 4, 7, 6, 4, 5, 4, 4, 4],
  kosten: [755, 1090, 1315, 1849, 1591, 1425, 1419, 1466, 1517],
  kpi: [5.5, 5.94, 5.7, 5.94, 5.37, 5.62, 5.03, 5.31, 4.95],
  // werkdruk (%) uit de resultatenexport
  werkdruk: [88, 105, 62, 83, 42, 67, 39, 96, 72],
  // personeelskosten als % van de omzet, berekend uit de resultatenexport (personeelskosten / omzet)
  kostenPct: [12.3, 18.2, 10.5, 15.4, 16.2, 12.0, 16.2, 9.9, 12.4],
  // medewerkerskwaliteit (25–100): staat niet in de export; alleen de waarden uit mijn logboek
  kwaliteit: [null, null, null, '96 / 97 / 100', null, null, '100', null, null],
};

const WEIGHTS = [
  ['Rentabiliteit totaal vermogen', 20],
  ['Current ratio', 15],
  ['Marktaandeel', 15],
  ['Omzet', 15],
  ['Medewerkersloyaliteit', 15, true],
  ['MVO', 10],
  ['Marktkennis', 6],
  ['Innovatiegraad', 4],
];

// source: 'plan' = uit het plan, 'moment' = in het moment, 'mix' = uit de visie
const ROUNDS = [
  {
    season: 'winter', title: 'Als eerste bewegen', source: 'plan',
    sourceText: 'Uit het plan (aanbeveling 6, § 3.2)',
    situation: 'Alle vier de teams begonnen gelijk: pakket A op alle arbeidsvoorwaarden en 0,5% loonstijging. Niemand had nog iets gedaan.',
    chose: 'Het hele pakket in één ronde. Salaris +3% voor productie en +2% voor staf en sales, opleidingsbudget van 3/4/4 naar 7/7/8%, pensioen 9% volledig voor de werkgever, vakantie- en werkplekpakket C, winstdeling 8 en alle drie de HRM-marktonderzoeken.',
    result: 'Tevredenheid +17,4 naar 71,9 en loyaliteit +12,8 naar 65,2, bij € 334.458 hogere personeelskosten. Mijn KPI steeg 0,44. Bedrijfsbreed stonden we gedeeld eerste in de pool en vierde van twintig.',
    adjust: 'Doel omgezet naar een positie', ref: 'b1', refLabel: '§ 7.1',
  },
  {
    season: 'lente', title: 'De werkdruk oplossen', source: 'mix',
    sourceText: 'Uit onze visie (verzuim kost productie, § 2.2)',
    situation: 'De werkdruk stond op 105%. Het hele vorige kwartaal was niemand aangenomen, terwijl de derde ploeg eraan kwam.',
    chose: 'Twaalf productiemedewerkers geworven vóór de derde ploeg, salaris +4% en +3%, pensioenpremie van 9 naar 12 en het opleidingsbudget naar 9% op alle drie de afdelingen.',
    result: 'De werkdruk zakte naar 62%. Het verzuim liep op van 4,0% naar 7,0% en kostte 1.130.250 stuks productie. Mijn KPI zakte naar 5,70. Volgens het HRM-marktonderzoek stonden werkplek, verzekeringen en reiskosten inmiddels bij alle vier de teams gelijk.',
    adjust: 'Eerst werven, dan pas de ploeg', ref: 'b2', refLabel: '§ 7.2',
  },
  {
    season: 'zomer', title: 'Groeien zonder vraag', source: 'plan',
    sourceText: 'Uit het plan, met een misstap',
    situation: 'We rekenden op 24% marktgroei, een verwachting uit de testgame.',
    chose: 'Pensioen naar 15 en winstdeling naar 10, allebei het hoogste van de pool. Salaris +5,5% en dertien mensen voor een vierde ploeg.',
    result: 'De groei kwam er niet. We maakten 16,5 miljoen stuks en verkochten er 8,9 miljoen. Het bedrijf zakte van 5,96 naar 4,04, van plek 6 naar 17. Mijn loyaliteit daalde 7,0 punten. Mijn KPI steeg toch naar 5,94, omdat de loyaliteit bij de concurrentie harder zakte.',
    adjust: 'Van arbeidsvoorwaarden naar bezetting', ref: 'b3', refLabel: '§ 7.3',
  },
  {
    season: 'herfst', title: 'Bezuinigen onder druk', source: 'moment',
    sourceText: 'In het moment, tegen beslisregel 9',
    situation: 'De personeelskosten waren in drie ronden verdubbeld naar 15,4% van de omzet. De RTV-score stond op 1,29. Mijn eigen KPI was net gestegen. Toch was mijn budget het probleem.',
    chose: 'Het pakket liet ik staan, omdat terugdraaien de duurste ingreep is. Na het directieoverleg van 10 september ging het opleidingsbudget naar 9/7/5% en de salarisaanpassing naar 3,5% in plaats van 5,5%. Ik stemde in met de stap terug van vier naar drie ploegen. Twaalf mensen moesten weg.',
    why: 'Beslisregel 9 zegt dat er niet op personeel wordt bezuinigd om de marge te halen. Als CHRO had ik die regel op tafel moeten leggen. Dat deed ik niet. Onder financiële druk ging ik in het moment mee.',
    result: 'Verzuim 4,0% en tevredenheid 76,8, allebei het beste van het spel. De loyaliteit zakte van 60,9 naar 55,1, mijn KPI naar 5,37 en ik ging van plek 5 naar 11. De ontslagen kostten € 69.632.',
    adjust: 'Geen ontslagen meer, regel 9 weer hard', ref: 'b4', refLabel: '§ 7.4',
  },
  {
    season: 'winter', title: 'De krimp terugdraaien', source: 'plan',
    sourceText: 'Mijn eigen plan uit ronde 4, met één afwijking',
    chose: 'Geen ontslagen, één medewerker erbij bij Sales, salaris +2,0% en het pakket onaangeroerd. Omdat loyaliteit vertraagd reageert, draaide ik de krimp in één keer terug. Eén ding week af. Het opleidingsbudget ging omlaag van 9/7/5 naar 5/5/5%, omdat de medewerkerskwaliteit al rond de 100 stond. Volgens het plan moest mijn voorsprong vanaf ronde 5 in opleiding zitten.',
    result: 'Loyaliteit van 55,1 naar 67,1, twaalf punten in één kwartaal en bij alle drie de afdelingen. Mijn KPI ging naar 5,62. De werkdruk ging van 42% naar 67%. Er was weer werk.',
    adjust: 'Ploegen voortaan samen met productie', ref: 'b5', refLabel: '§ 7.5',
  },
  {
    season: 'lente', title: 'De slechtste ronde', source: 'moment',
    sourceText: 'In het moment, buiten het plan',
    situation: 'De RTV-score stond al drie kwartalen op 1,00 en de druk om dat te repareren was groot.',
    team: 'Het deposito ging van € 4,35 naar € 8,35 miljoen, de productie ging 44% omlaag terwijl er vraag was en de resellermarge op ice tea ging door een typefout naar 5,0%. Alle drie gingen tegen onze eigen beslisregels in.',
    chose: 'Salaris +2,0% voor productie en staf en +3,0% voor sales, opleidingsbudget naar 2% en Sales van vijf naar drie FTE. Het verzuim hield ik op 4,0%.',
    result: 'Een nettoverlies van € 1,10 miljoen, totaalscore 3,55 en plek 19 van 20. Mijn loyaliteit steeg naar 67,6, maar mijn KPI zakte naar 5,03 en de tevredenheid van 76,7 naar 72,2. Het salarisonderzoek liet zien dat ik op elke arbeidsvoorwaarde die de concurrentie kan zien onderaan stond.',
    adjust: 'Elk besluit vooraf toetsen aan de beslisregels', ref: 'b6', refLabel: '§ 7.6',
  },
  {
    season: 'zomer', title: 'Terug naar het plan', source: 'plan',
    sourceText: 'Bewuste correctie, onderbouwd met het salarisonderzoek',
    chose: 'Het pakket in één keer terug op het niveau van de pool: salaris +5,5%, +6,0% en +5,0%, pensioen naar 17 en winstdeling naar 8. Geen ontslagen. Ik accepteerde bewust 96% werkdruk voor deze ene ronde, in ruil voor een volle fabriek. Dat paste bij het directiebesluit van 11 september om terug te gaan naar het oorspronkelijke plan.',
    result: 'De beste ronde van het bedrijf: omzet € 14,77 miljoen, nettowinst € 1,59 miljoen en een RTV-score van 1,00 naar 6,01. Het verzuim bleef 4,0%. Ik gaf € 47.000 extra uit en mijn KPI steeg 0,28 naar 5,31.',
    adjust: 'Een plan voor ronde 8', ref: 'b7', refLabel: '§ 7.7',
  },
  {
    season: 'herfst', title: 'Krimpen en investeren in wie blijft', source: 'plan',
    sourceText: 'Mijn plan uit ronde 7',
    situation: 'Volgens het plan was de laatste ronde een stabiele ronde met een schone balans. De fabriek draaide al een tijd te weinig en er ging een ploeg af: productie van 40 naar 28 FTE.',
    chose: 'Ik ging mee in de krimp en investeerde in wie bleef: salaris +6,5% en opleidingsbudget van € 15.447 naar € 35.957. Pensioen bleef 17 en winstdeling 8.',
    result: 'De ice-teamarkt kromp met 31%, de omzet zakte 17,2% en we sloten af met een klein verlies van € 66.903. De balans bleef schoon: current ratio 6,20 en solvabiliteit 74,2%. De loyaliteit zakte maar 1,1 punt en de tevredenheid steeg naar 75,2. Mijn KPI eindigde op 4,95, op plek 16 (was 19).',
    adjLabel: 'Eindresultaat', adjust: 'De vergelijking met ronde 4', ref: 'vergelijking', refLabel: '§ 8.2',
  },
];

// Bewijs per ronde. type: 'quote' (letterlijk citaat), 'data' (cijfer uit de export of een grafiek), 'img' (screenshot uit de game)
const SHOT = {
  opleiding: { src: ['assets/img/bewijs/opleiding-productie.webp', 'assets/img/bewijs/opleiding-staf.webp', 'assets/img/bewijs/opleiding-sales.webp'], cap: 'Historische data opleidingsbudget (%) voor productie, staf en sales (T-Challenge, 2026)' },
  werkplek: { src: ['assets/img/bewijs/hrm-werkplek-k3.webp'], cap: 'HRM-marktonderzoek tertiaire arbeidsvoorwaarden, kwartaal 3: alle vier de teams op werkplekpakket C (T-Challenge, 2026)' },
  bezetting: { src: ['assets/img/bewijs/bezetting-machines.webp'], cap: 'Historische data bezettingsgraad machinecapaciteit (%) (T-Challenge, 2026)' },
};
const BG = 'Bijlage 2, BG-document, kwartaal';
const LOG = 'Bijlage 5D, besluitenlogboek';
const EXP = 'Bijlage 4, resultatenexport';
const PROOF = [
  [
    { type: 'quote', src: `${BG} 1, "aan de knoppen"`, text: 'Esmee (CHRO) — het volledige arbeidsvoorwaardenpakket: pensioen, vakantiepakket, verzekeringen, reiskosten, werkplek en winstdeling. Gedachte: alle teams starten op pakket A, dus de eerste stap is spotgoedkoop en levert direct relatief voordeel.' },
    { type: 'quote', src: `${LOG}, 9 september (opgesteld door Maud)`, text: 'Internationale focus (marketing en logistiek), werknemerstevredenheid, productontwikkeling (kwaliteit)' },
    { type: 'data', src: 'Bijlage 4, grafiek opleidingsbudget', text: 'Opleidingsbudget van 3/4/4 naar 7/7/8% (productie/staf/sales).' },
    { type: 'data', src: EXP, text: 'Loyaliteit 52,4 naar 65,2; personeelskosten € 755.462 naar € 1.089.920.' },
    { type: 'img', shot: 'opleiding' },
  ],
  [
    { type: 'quote', src: `${BG} 2, "aan de knoppen"`, text: 'Esmee — extra FTE en werkdrukmaatregelen rond de derde ploeg. Gedachte: elke extra ploeg drijft het verzuim op en elk procentpunt verzuim is circa 150.000 flesjes capaciteit.' },
    { type: 'data', src: EXP, text: 'Productie-FTE 27 naar 39; werkdruk 105% naar 62%; verzuim 4,0% naar 7,0%.' },
    { type: 'data', src: 'Bijlage 4, HRM-marktonderzoek kwartaal 3', text: 'Na ronde 2 hadden alle vier de teams werkplekpakket C, dat ik in ronde 1 als eerste invoerde.' },
    { type: 'img', shot: 'werkplek' },
  ],
  [
    { type: 'quote', src: `${BG} 3, "aan de knoppen"`, text: 'Esmee — verzuim teruggebracht van 7,0% naar 6,0% terwijl het personeelsbestand naar 52 FTE groeide.' },
    { type: 'data', src: EXP, text: 'Productie-FTE 39 naar 52; loyaliteit 67,9 naar 60,9.' },
    { type: 'data', src: 'Mijn logboek', text: 'Analyse per afdeling: Staf −11,4 en Sales −12,1 zonder nieuwe collega’s. Voor dit kwartaal is geen besluitenlogboek vastgelegd.' },
  ],
  [
    { type: 'quote', src: `${LOG}, 10 september (opgesteld door Maud)`, text: 'Marketingfocusgroep, prijs, voorraad en productie beter berekend, lonen verlaagd en opleidingsbudget verlaagd' },
    { type: 'quote', src: `${BG} 4, "aan de knoppen"`, text: 'Esmee — loonstijging en opleidingsbudget verlaagd. Gedachte was besparen zonder direct effect; het gemeten effect was loyaliteit van 60,9 naar 55,1 punten.' },
    { type: 'quote', src: `${BG} 4, Max (CEO)`, text: 'Gaf opdracht de kostenbasis te verlagen om de rentabiliteit te herstellen. Dat besluit was van mij en het was verkeerd; de rest van de directie voerde uit wat ik vroeg.' },
    { type: 'data', src: EXP, text: 'Productie-FTE 52 naar 40; personeelskosten € 1.849.340 naar € 1.591.441.' },
    { type: 'data', src: 'Bijlage 4, grafiek opleidingsbudget', text: 'Opleidingsbudget van 9/9/9 naar 9/7/5%.' },
    { type: 'img', shot: 'opleiding' },
  ],
  [
    { type: 'quote', src: `${BG} 5, Max (CEO)`, text: 'Besloot de bezuiniging van kwartaal 4 in één keer terug te draaien in plaats van geleidelijk.' },
    { type: 'data', src: EXP, text: 'Loyaliteit 55,1 naar 67,1; werkdruk 42% naar 67%; Sales-FTE 4 naar 5.' },
    { type: 'data', src: 'Bijlage 4, grafieken opleidingsbudget en bezetting', text: 'Opleidingsbudget van 9/7/5 naar 5/5/5%; bezettingsgraad machines van circa 23% naar 39%. Voor dit kwartaal is geen besluitenlogboek vastgelegd.' },
    { type: 'img', shot: 'bezetting' },
  ],
  [
    { type: 'quote', src: `${LOG}, 10 september (opgesteld door Max)`, text: 'RTV aanpassen door deposito te storten. Keuzes in marketing en contracten maken voor groei' },
    { type: 'quote', src: `${BG} 6, "aan de knoppen"`, text: 'Huyb — deposito van €4,35 naar €8,35 miljoen. […] Daniel — productieopdracht naar 5,65 miljoen stuks […] Raphael — resellermarge op ice tea teruggezet van 22,5% naar 5,0%. […] Esmee — verzuim terug op 4,0%.' },
    { type: 'data', src: 'Bijlage 4, grafiek opleidingsbudget', text: 'Opleidingsbudget van 5/5/5 naar 2/2/2%.' },
    { type: 'data', src: EXP, text: 'Sales-FTE 5 naar 3; werkdruk 39%; loyaliteit 67,6; KPI 5,03.' },
    { type: 'img', shot: 'opleiding' },
  ],
  [
    { type: 'quote', src: `${LOG}, 11 september (opgesteld door Max)`, text: 'Ploeg omlaag om op de juiste verhouding te komen, marges voor supermarkten aantrekkelijk maken, maximaal produceren voor optimale bezetting' },
    { type: 'quote', src: `${BG} 7, "aan de knoppen"`, text: 'Esmee — werkdruk op 96% bewust geaccepteerd voor deze ene ronde, in ruil voor een volle bezetting.' },
    { type: 'data', src: EXP, text: 'Werkdruk 96%; verzuim 4,0%; personeelskosten + € 47.234; RTV van −6,56% naar 7,86%.' },
  ],
  [
    { type: 'quote', src: `${BG} 8, "aan de knoppen"`, text: 'Esmee — loyaliteit op 67,5 punten gehouden ondanks de afbouw van het personeelsbestand.' },
    { type: 'data', src: EXP, text: 'Productie-FTE 40 naar 28; loyaliteit 68,6 naar 67,5; tevredenheid 72,9 naar 75,2.' },
    { type: 'data', src: 'Bijlage 4, grafiek opleidingsbudget', text: 'Opleidingsbudget van 2/2/2 naar 5/5/5%.' },
    { type: 'img', shot: 'opleiding' },
  ],
];

const nl = (n, d = 1) => n.toLocaleString('nl-NL', { minimumFractionDigits: d, maximumFractionDigits: d });
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- KPI-weging ---------- */
document.getElementById('weights').innerHTML = WEIGHTS.map(([name, w, mine]) => `
  <li class="${mine ? 'is-mine' : ''}">
    <span class="weights__name">${name}${mine ? ' <em>mijn KPI</em>' : ''}</span>
    <span class="weights__bar"><span style="--w:${w / 20}"></span></span>
    <span class="weights__val">${w}%</span>
  </li>`).join('');

/* ---------- Bewijs ---------- */
// welke bron hoort bij welk document in de viewer
function docFor(src) {
  if (src.includes('BG-document')) return 'bg';
  if (src.includes('besluitenlogboek')) return 'logboekD';
  if (src.includes('resultatenexport')) return 'kpi';
  if (src.startsWith('Mijn logboek')) return 'logboek';
  return null;
}
const PROOF_LABEL = { quote: 'Citaat', data: 'Cijfer' };
function shotHTML(key) {
  const s = SHOT[key];
  return `<li class="proof__item proof__item--img"><div class="proof__shots">${s.src.map(src =>
    `<button type="button" class="proof__shot" data-cap="${s.cap}"><img src="${src}" alt="${s.cap}" loading="lazy"><span class="sr-only">Vergroot screenshot</span></button>`).join('')}</div><p class="proof__cap">${s.cap}</p></li>`;
}
function proofHTML(list) {
  const n = list.filter(p => p.type !== 'img').length;
  return `<details class="proof"><summary>Bewijs <span class="proof__n">${n} bronnen${list.some(p => p.type === 'img') ? ' en screenshot' : ''}</span></summary><ul class="proof__list">${list.map(p => p.type === 'img' ? shotHTML(p.shot) :
    `<li class="proof__item proof__item--${p.type}"><p class="proof__src"><span class="proof__kind">${PROOF_LABEL[p.type]}</span>${docFor(p.src) ? `<button type="button" class="doc-link" data-doc="${docFor(p.src)}">${p.src}</button>` : p.src}</p>${p.type === 'quote' ? `<blockquote>${p.text}</blockquote>` : `<p>${p.text}</p>`}</li>`).join('')}</ul></details>`;
}

/* ---------- Rondes ---------- */
const SOURCE_LABEL = { plan: 'Uit het plan', moment: 'In het moment', mix: 'Uit de visie' };
document.getElementById('steps').innerHTML = ROUNDS.map((r, i) => `
  <li class="step" data-index="${i + 1}" id="r${i + 1}">
    <p class="step__meta">§ 5.${i + 1} · Ronde ${i + 1}, ${r.season}</p>
    <h3 class="step__title">${r.title}</h3>
    <p class="tag tag--${r.source}" title="${SOURCE_LABEL[r.source]}"><span aria-hidden="true"></span>${r.sourceText}</p>
    <dl class="step__body">
      ${r.situation ? `<div><dt>Situatie</dt><dd>${r.situation}</dd></div>` : ''}
      ${r.team ? `<div><dt>Wat het team besloot</dt><dd>${r.team}</dd></div>` : ''}
      <div><dt>${r.team ? 'Wat ik zelf koos' : 'Gekozen'}</dt><dd>${r.chose}</dd></div>
      ${r.why ? `<div><dt>Waarom dit tegen het plan inging</dt><dd>${r.why}</dd></div>` : ''}
      <div><dt>Resultaat</dt><dd>${r.result}</dd></div>
      <div><dt>${r.adjLabel || 'Bijgesteld'}</dt><dd>${r.adjust} <a class="step__ref" href="#${r.ref}">${r.refLabel}</a></dd></div>
    </dl>
    ${proofHTML(PROOF[i])}
  </li>`).join('');

/* ---------- Grafiek ---------- */
const SVG_NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs, parent) => {
  const n = document.createElementNS(SVG_NS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
};

function makeChart(svg, { w, h, pad, min, max, series, ticks }) {
  const xs = i => pad.l + (i * (w - pad.l - pad.r)) / (DATA.labels.length - 1);
  const ys = v => pad.t + ((max - v) * (h - pad.t - pad.b)) / (max - min);
  const grid = el('g', { class: 'grid' }, svg);
  ticks.forEach(t => {
    el('line', { x1: pad.l, x2: w - pad.r, y1: ys(t), y2: ys(t) }, grid);
    const tx = el('text', { x: pad.l - 8, y: ys(t) + 4, 'text-anchor': 'end' }, grid);
    tx.textContent = nl(t, t % 1 ? 1 : 0);
  });
  if (pad.b > 10) DATA.labels.forEach((l, i) => {
    const tx = el('text', { x: xs(i), y: h - 6, 'text-anchor': 'middle', class: 'xl' }, grid);
    tx.textContent = l;
  });
  const marker = el('line', { class: 'marker', x1: xs(0), x2: xs(0), y1: pad.t, y2: h - pad.b }, svg);
  const lines = series.map(({ key, cls }) => {
    const pts = DATA[key].map((v, i) => `${xs(i)},${ys(v)}`).join(' ');
    el('polyline', { class: `ghost ${cls}`, points: pts }, svg);
    const line = el('polyline', { class: `line ${cls}`, points: pts }, svg);
    const dot = el('circle', { class: `dot ${cls}`, r: 6, cx: xs(0), cy: ys(DATA[key][0]) }, svg);
    return { key, line, dot };
  });
  // cumulatieve lengte per punt, zodat de lijn precies tot de huidige ronde getekend wordt
  lines.forEach(o => {
    o.cum = [0];
    DATA[o.key].forEach((v, i) => {
      if (!i) return;
      const dx = xs(i) - xs(i - 1), dy = ys(v) - ys(DATA[o.key][i - 1]);
      o.cum.push(o.cum[i - 1] + Math.hypot(dx, dy));
    });
    o.len = o.cum[o.cum.length - 1];
    o.line.style.strokeDasharray = `${o.len} ${o.len}`;
  });
  return idx => {
    marker.setAttribute('x1', xs(idx));
    marker.setAttribute('x2', xs(idx));
    lines.forEach(o => {
      o.line.style.strokeDashoffset = o.len - o.cum[idx];
      o.dot.setAttribute('cx', xs(idx));
      o.dot.setAttribute('cy', ys(DATA[o.key][idx]));
    });
  };
}

const setMain = makeChart(document.getElementById('chart-main'), {
  w: 520, h: 260, pad: { l: 40, r: 14, t: 14, b: 30 }, min: 50, max: 80,
  ticks: [50, 60, 70, 80],
  series: [{ key: 'loyaliteit', cls: 'loy' }, { key: 'tevredenheid', cls: 'sat' }],
});
const setKpi = makeChart(document.getElementById('chart-kpi-line'), {
  w: 520, h: 90, pad: { l: 40, r: 14, t: 10, b: 10 }, min: 4.5, max: 6.5,
  ticks: [5, 6],
  series: [{ key: 'kpi', cls: 'kpi' }],
});
// startlijn 5,50 in de KPI-grafiek
(() => {
  const svg = document.getElementById('chart-kpi-line');
  const y = 10 + ((6.5 - 5.5) * 70) / 2;
  el('line', { class: 'baseline', x1: 40, x2: 506, y1: y, y2: y }, svg);
})();

const roundEl = document.getElementById('chart-round');
const kpiEl = document.getElementById('chart-kpi');
const verzuimEl = document.getElementById('st-verzuim');
const kostenEl = document.getElementById('st-kosten');
const werkdrukEl = document.getElementById('st-werkdruk');
const kostenPctEl = document.getElementById('st-kostenpct');

let current = -1;
function setRound(idx) {
  if (idx === current) return;
  current = idx;
  setMain(idx);
  setKpi(idx);
  roundEl.textContent = idx === 0 ? 'Start' : `Ronde ${idx}`;
  if (!reduceMotion) {
    roundEl.classList.remove('is-flip');
    void roundEl.offsetWidth;
    roundEl.classList.add('is-flip');
  }
  kpiEl.textContent = nl(DATA.kpi[idx], 2);
  verzuimEl.textContent = `${nl(DATA.verzuim[idx])}%`;
  kostenEl.textContent = `€ ${DATA.kosten[idx].toLocaleString('nl-NL')}k`;
  werkdrukEl.textContent = `${DATA.werkdruk[idx]}%`;
  kostenPctEl.textContent = `${nl(DATA.kostenPct[idx])}%`;
  document.querySelectorAll('.step').forEach(s => s.classList.toggle('is-active', +s.dataset.index === idx));
}
setRound(0);

const steps = [...document.querySelectorAll('.step')];
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) setRound(+e.target.dataset.index); });
}, { rootMargin: '-45% 0px -45% 0px' });
steps.forEach(s => io.observe(s));
// terug naar start als je boven de eerste ronde zit
new IntersectionObserver(([e]) => {
  if (e.isIntersecting && e.boundingClientRect.top > 0) setRound(0);
}, { rootMargin: '0px 0px -55% 0px' }).observe(document.querySelector('.rounds__lead'));

/* ---------- Tabel ---------- */
const rows = [
  ['Loyaliteitsscore', DATA.loyaliteit.map(v => nl(v))],
  ['Tevredenheid', DATA.tevredenheid.map(v => nl(v))],
  ['Ziekteverzuim', DATA.verzuim.map(v => nl(v) + '%')],
  ['Personeelskosten (× € 1.000)', DATA.kosten.map(v => v.toLocaleString('nl-NL'))],
  ['Personeelskosten (% van de omzet)*', DATA.kostenPct.map(v => nl(v) + '%')],
  ['Werkdruk', DATA.werkdruk.map(v => v + '%')],
  ['Medewerkerskwaliteit (25–100)**', DATA.kwaliteit.map(v => v === null ? '–' : v)],
  ['Mijn KPI', DATA.kpi.map(v => nl(v, 2))],
];
document.getElementById('data-table').innerHTML =
  `<thead><tr><th scope="col"></th>${DATA.labels.map(l => `<th scope="col">${l}</th>`).join('')}</tr></thead>` +
  `<tbody>${rows.map(([n, vs]) => `<tr><th scope="row">${n}</th>${vs.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody>`;

/* ---------- Koppen per regel laten opkomen ---------- */
document.querySelectorAll('.split').forEach(h => {
  const parts = h.innerHTML.split(/<br\s*\/?>/i);
  h.innerHTML = parts.map((p, i) => `<span class="line"><span style="--i:${i}">${p.trim()}</span></span>`).join('');
});
document.querySelectorAll('.stagger').forEach(list => {
  [...list.children].forEach((c, i) => c.style.setProperty('--i', i));
});

/* ---------- Tellers ---------- */
function countUp(node) {
  const to = parseFloat(node.dataset.to);
  const dec = +node.dataset.dec || 0;
  const fmt = v => (v < 0 ? '−' : '') + nl(Math.abs(v), dec);
  if (reduceMotion) { node.textContent = fmt(to); return; }
  const start = performance.now(), dur = 1400;
  const tick = now => {
    const t = Math.min(1, (now - start) / dur);
    node.textContent = fmt(to * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---------- Zichtbaar worden bij scrollen ---------- */
const revealIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    e.target.querySelectorAll('.count').forEach(countUp);
    revealIO.unobserve(e.target);
  });
}, { rootMargin: '0px 0px -12% 0px' });
document.querySelectorAll('.split, .reveal, .stagger').forEach(n => revealIO.observe(n));

/* ---------- Parallax en leesvoortgang ---------- */
const bar = document.querySelector('.progress span');
const pxEls = reduceMotion ? [] : [...document.querySelectorAll('.px')];
let ticking = false;
function onScroll() {
  ticking = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  const mid = innerHeight / 2;
  pxEls.forEach(n => {
    const r = n.getBoundingClientRect();
    if (r.bottom < -200 || r.top > innerHeight + 200) return;
    const d = r.top + r.height / 2 - mid;
    const speed = +n.dataset.speed || 0;
    const rot = (+n.dataset.rotate || 0) * Math.max(-1, Math.min(1, d / innerHeight));
    n.style.transform = `translate3d(0, ${(-d * speed).toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
  });
}
addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
}, { passive: true });
addEventListener('resize', onScroll);
onScroll();

/* ---------- Video van het blikje (optioneel) ---------- */
const video = document.querySelector('.hero__video');
if (video) {
  const sources = [...video.querySelectorAll('source')];
  let failed = 0;
  sources.forEach(s => s.addEventListener('error', () => {
    if (++failed === sources.length) video.remove();
  }));
  video.addEventListener('loadeddata', () => {
    document.body.classList.add('has-video');
    if (reduceMotion) return;
    video.play().catch(() => {});
  });
}

/* ---------- Bubbels: het "pssht"-moment bij het openen ---------- */
(function bubbles() {
  const canvas = document.querySelector('.hero__bubbles');
  if (!canvas || reduceMotion) { if (canvas) canvas.remove(); return; }
  const ctx = canvas.getContext('2d');
  const hero = canvas.parentElement;
  let w, h, dpr, parts = [], visible = true, burstDone = false;

  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  // herkomst: bovenkant van het blikje
  function origin() {
    const can = document.querySelector('.hero__can');
    const hr = hero.getBoundingClientRect();
    if (!can || document.body.classList.contains('has-video')) return { x: w * 0.75, y: h * 0.3 };
    const r = can.getBoundingClientRect();
    return { x: r.left + r.width * 0.55 - hr.left, y: r.top + r.height * 0.06 - hr.top };
  }
  function spawn(burst) {
    const o = burst ? origin() : { x: Math.random() * w, y: h + 10 };
    const a = burst ? -Math.PI / 2 + (Math.random() - 0.5) * 1.6 : -Math.PI / 2;
    const v = burst ? 2 + Math.random() * 5 : 0.3 + Math.random() * 0.7;
    parts.push({
      x: o.x, y: o.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
      r: burst ? 1.5 + Math.random() * 4 : 1 + Math.random() * 3.5,
      life: 1, decay: burst ? 0.006 + Math.random() * 0.01 : 0.0012 + Math.random() * 0.002,
      wob: Math.random() * Math.PI * 2,
    });
  }
  function frame() {
    if (!visible) return;
    ctx.clearRect(0, 0, w, h);
    if (parts.length < 46 && Math.random() < 0.25) spawn(false);
    parts = parts.filter(p => p.life > 0 && p.y > -20);
    parts.forEach(p => {
      p.wob += 0.04;
      p.vy = p.vy * 0.985 - 0.012;
      p.vx *= 0.97;
      p.x += p.vx + Math.sin(p.wob) * 0.35;
      p.y += p.vy;
      p.life -= p.decay;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(190, 255, 223, ${0.55 * p.life})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = `rgba(190, 255, 223, ${0.12 * p.life})`;
      ctx.fill();
    });
    requestAnimationFrame(frame);
  }
  size();
  addEventListener('resize', size);
  new IntersectionObserver(([e]) => {
    const was = visible;
    visible = e.isIntersecting;
    if (visible && !was) requestAnimationFrame(frame);
  }).observe(hero);
  // de burst valt samen met het moment dat het blikje landt
  setTimeout(() => {
    if (burstDone) return;
    burstDone = true;
    for (let i = 0; i < 70; i++) spawn(true);
  }, 1300);
  requestAnimationFrame(frame);
})();

/* ---------- Screenshot vergroten ---------- */
const box = document.getElementById('lightbox');
if (box) {
  const boxImg = box.querySelector('img'), boxCap = box.querySelector('p');
  document.addEventListener('click', e => {
    const b = e.target.closest('.proof__shot');
    if (b) {
      const img = b.querySelector('img');
      boxImg.src = img.src; boxImg.alt = img.alt; boxCap.textContent = b.dataset.cap;
      box.showModal();
    } else if (e.target === box || e.target.closest('.lightbox__close')) box.close();
  });
}

/* ---------- Documentviewer ---------- */
const docview = document.getElementById('docview');
if (docview && typeof DOCS !== 'undefined') {
  const dvTitle = docview.querySelector('h2'), dvSrc = docview.querySelector('.docview__src'), dvBody = docview.querySelector('.docview__body');
  const openDoc = key => {
    const d = DOCS[key];
    if (!d) return;
    dvTitle.textContent = d.title;
    dvSrc.textContent = `Bron: ${d.src}`;
    dvBody.innerHTML = d.html;
    dvBody.querySelectorAll('img[data-img]').forEach(img => { img.src = DOC_IMG[img.dataset.img]; img.loading = 'lazy'; });
    dvBody.scrollTop = 0;
    docview.showModal();
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-doc]');
    if (b) { openDoc(b.dataset.doc); return; }
    if (e.target === docview || e.target.closest('.docview__close')) docview.close();
  });
}

/* ---------- Intro ---------- */
if (!reduceMotion) requestAnimationFrame(() => document.body.classList.add('is-loaded'));
else document.body.classList.add('is-loaded', 'no-motion');

/* Hoofdmenu: markeer de paragraaf waar je bent */
(() => {
  const links = [...document.querySelectorAll('.nav__list a')];
  const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const secs = [...map.keys()].map(id => document.getElementById(id)).filter(Boolean);
  if (!('IntersectionObserver' in window) || !secs.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.removeAttribute('aria-current'));
      const a = map.get(e.target.id);
      if (!a) return;
      a.setAttribute('aria-current', 'true');
      const ul = a.closest('ul');
      if (ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(s => io.observe(s));
  ['top', 'inhoud'].forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
})();
