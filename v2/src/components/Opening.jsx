import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { setIntroPlaying } from '../intro-state.js'

/*
  Openingsscène: het notitieboek van de oefengesprekken gaat open, er wordt geschreven,
  de naam verschijnt en de camera zoomt de pagina in tot de homepage.
  - één keer per bezoek (sessionStorage), nooit bij een link naar een onderdeel (#hash)
  - prefers-reduced-motion: geen intro
  - overslaan met de knop, een klik, Esc of Enter
  - de echte inhoud staat er vanaf het begin onder; deze laag is aria-hidden
*/

const KEY = 'portfolio-intro-gezien'
const EASE = 'cubic-bezier(.6,.05,.25,1)'
const SOFT = 'cubic-bezier(.33,0,.15,1)'

function shouldPlay() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if (location.hash && location.hash !== '#top') return false
  try { if (sessionStorage.getItem(KEY)) return false } catch { /* privémodus */ }
  return true
}

const lines = [
  '22 september. Pen kwijt.',
  'Vijf oefengesprekken,',
  'veel feedback, één competitie.',
  'Blader door mijn aantekeningen.',
]

// papiertextuur, alleen in de intro
const grain = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .17 0 0 0 0 .13 0 0 0 0 .13 0 0 0 .05 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

export default function Opening() {
  const [play] = useState(shouldPlay)
  const [gone, setGone] = useState(!play)
  const r = {
    root: useRef(null), wrap: useRef(null), book: useRef(null), cover: useRef(null),
    shadow: useRef(null), lines: useRef([]), name: useRef(null), under: useRef(null),
    star: useRef(null), photo: useRef(null), fly: useRef(null), skip: useRef(null), grain: useRef(null),
    camera: useRef(null), curtain: useRef(null), title: useRef(null), barTop: useRef(null), barBottom: useRef(null), vignette: useRef(null),
  }
  const anims = useRef([])
  const finished = useRef(false)
  const endRef = useRef(null)

  // vóór de eerste paint: scroll vast en homepage-elementen nog verborgen
  useLayoutEffect(() => {
    if (!play) return
    setIntroPlaying(true)
    document.documentElement.style.overflow = 'hidden'
    window.scrollTo(0, 0)
  }, [play])

  useEffect(() => {
    if (!play) return
    const $ = (k) => r[k].current
    const run = (el, frames, opts) => {
      const a = el.animate(frames, { fill: 'both', easing: SOFT, ...opts })
      anims.current.push(a)
      return a
    }
    const small = window.innerWidth < 760

    const end = (viaSkip) => {
      if (finished.current) return
      finished.current = true
      const hadFocus = document.activeElement === $('skip')
      anims.current.forEach((a) => a.cancel())
      try { sessionStorage.setItem(KEY, '1') } catch { /* privémodus */ }
      document.documentElement.style.overflow = ''
      setIntroPlaying(false)
      setGone(true)
      // toetsenbordgebruiker: focus naar het begin van de inhoud, niet terug naar boven in de pagina
      if (hadFocus) document.getElementById('naam')?.focus({ preventScroll: true })
    }

    endRef.current = end
    const onKey = (e) => { if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); end(true) } }
    window.addEventListener('keydown', onKey)

    // ---- de tijdlijn (ms) ----
    const reveal = (el, delay, duration) => run(el,
      [{ clipPath: 'inset(-20% 100% -20% 0)' }, { clipPath: 'inset(-20% 0% -20% 0)' }],
      { delay, duration, easing: 'cubic-bezier(.45,.1,.6,.95)' })

    if (small) {
      // telefoon: boek staat al open, één regel, dan door
      ;['curtain', 'barTop', 'barBottom', 'vignette'].forEach((k) => { $(k).style.display = 'none' })
      $('cover').style.transform = 'rotateY(-178deg)'
      $('book').style.transform = 'translateX(50%)'
      run($('wrap'), [{ opacity: 0 }, { opacity: 1 }], { duration: 400 })
      reveal($('lines')[3], 400, 900)
      run($('root'), [{ opacity: 1 }, { opacity: 0 }], { delay: 1700, duration: 500 })
        .finished.then(() => end(false)).catch(() => {})
      return () => window.removeEventListener('keydown', onKey)
    }

    // filmkorrel die licht trilt, zoals op een projector
    run($('grain'), [{ backgroundPosition: '0 0' }, { backgroundPosition: '-60px 40px' }], { duration: 480, iterations: Infinity, easing: 'steps(4)', fill: 'none' })
    // 0,1–1,6 s: titelkaart in het donker, dan gaat het licht aan
    run($('title'), [{ opacity: 0, letterSpacing: '0.01em' }, { opacity: 1, offset: 0.5 }, { opacity: 1, offset: 0.75 }, { opacity: 0, letterSpacing: '0.05em' }], { delay: 100, duration: 1000, easing: 'linear' })
    run($('curtain'), [{ opacity: 1 }, { opacity: 0 }], { delay: 950, duration: 650, easing: 'cubic-bezier(.4,0,.6,1)' })
    // 0,95–1,75 s: het boek komt scherp in beeld (focus trekken)
    run($('book'), [{ opacity: 0, translate: '0 18px', filter: 'blur(9px)' }, { opacity: 1, translate: '0 0', filter: 'blur(0px)' }], { delay: 950, duration: 800 })
    run($('shadow'), [{ opacity: 0 }, { opacity: 1 }], { delay: 950, duration: 900 })
    // de camera schuift de hele scène langzaam naar het boek toe
    run($('camera'), [{ transform: 'scale(.93)' }, { transform: 'scale(1)' }], { delay: 950, duration: 3750, easing: 'cubic-bezier(.3,0,.6,1)' })
    // 1,4–2,3 s: de kaft gaat open, het boek schuift naar het midden
    run($('cover'), [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-178deg)' }], { delay: 1400, duration: 950, easing: EASE })
    run($('book'), [{ transform: 'translate(0,0)' }, { transform: 'translate(50%,0)' }], { delay: 1400, duration: 950, easing: EASE })
    run($('shadow'), [{ transform: 'scaleX(1)' }, { transform: 'scaleX(1.9)' }], { delay: 1400, duration: 950, easing: EASE })
    // 2,35–3,9 s: vier regels met de pen
    $('lines').forEach((el, i) => reveal(el, 2350 + i * 380, 360))
    run($('star'), [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { delay: 3650, duration: 280 })
    // 3,9–4,7 s: regels vervagen, de naam wordt geschreven
    ;[...$('lines'), $('star')].forEach((el) => run(el, [{ opacity: 1 }, { opacity: 0 }], { delay: 3950, duration: 300 }))
    reveal($('name'), 4050, 550)
    run($('under'), [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { delay: 4450, duration: 260 })

    // 4,75–5,9 s: inzoomen tot de handgeschreven naam op de plek van de echte naam ligt
    const zoomAt = 4750
    const t = setTimeout(() => {
      if (finished.current) return
      const h1 = document.getElementById('naam')
      const hero = document.querySelector('.hero-photo')
      const w = $('wrap').getBoundingClientRect()
      const n = $('name').getBoundingClientRect()
      const parts = [...h1.querySelectorAll('.name-part')].map((c) => c.getBoundingClientRect())
      const target = { left: Math.min(...parts.map((b) => b.left)), top: parts[0].top, width: Math.max(...parts.map((b) => b.right)) - Math.min(...parts.map((b) => b.left)), height: parts.at(-1).bottom - parts[0].top }
      const s = Math.min(3.2, (target.width * 0.92) / n.width)
      const nc = { x: n.left + n.width / 2, y: n.top + n.height / 2 }
      const tc = { x: target.left + target.width / 2, y: target.top + target.height * 0.62 }
      const tx = tc.x - w.left - s * (nc.x - w.left)
      const ty = tc.y - w.top - s * (nc.y - w.top)
      run($('wrap'), [{ transform: 'translate(0,0) scale(1)' }, { transform: `translate(${tx}px,${ty}px) scale(${s})` }], { duration: 1100, easing: 'cubic-bezier(.55,0,.2,1)' })
      run($('wrap'), [{ opacity: 1 }, { opacity: 0 }], { delay: 600, duration: 500 })
      run($('root'), [{ backgroundColor: 'rgba(248,244,239,1)' }, { backgroundColor: 'rgba(248,244,239,0)' }], { delay: 350, duration: 750 })
      run($('grain'), [{ opacity: 1 }, { opacity: 0 }], { duration: 500 })
      run($('vignette'), [{ opacity: 1 }, { opacity: 0 }], { duration: 600 })
      // lichte bewegingsonscherpte tijdens de camerarit
      run($('wrap'), [{ filter: 'blur(0px)' }, { filter: 'blur(2.5px)', offset: 0.6 }, { filter: 'blur(1px)' }], { duration: 1100 })
      // de filmbalken schuiven weg: van film naar website
      run($('barTop'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }], { delay: 200, duration: 850, easing: EASE })
      run($('barBottom'), [{ transform: 'translateY(0)' }, { transform: 'translateY(100%)' }], { delay: 200, duration: 850, easing: EASE })
      // de foto uit het boekje schuift naar de hero
      if (hero) {
        const p = $('photo').getBoundingClientRect()
        const hRect = hero.getBoundingClientRect()
        const fly = $('fly')
        Object.assign(fly.style, { left: `${p.left}px`, top: `${p.top}px`, width: `${p.width}px`, height: `${p.height}px`, display: 'block' })
        $('photo').style.visibility = 'hidden'
        const fs = hRect.width / p.width
        run(fly, [
          { transform: 'translate(0,0) scale(1) rotate(-3deg)', borderRadius: '2px' },
          { transform: `translate(${hRect.left - p.left}px,${hRect.top - p.top}px) scale(${fs}, ${hRect.height / p.height}) rotate(0deg)`, borderRadius: '62% 38% 54% 46% / 48% 56% 44% 52%' },
        ], { duration: 1050, easing: 'cubic-bezier(.5,0,.15,1)' })
      }
      // echte naam, blush-vorm en menu komen tevoorschijn
      const show = (el, delay) => el && run(el, [{ opacity: 0 }, { opacity: 1 }], { delay, duration: 500 })
      show(h1, 650)
      show(document.querySelector('.hero-blush'), 700)
      run($('root'), [{ opacity: 1 }, { opacity: 1 }], { duration: 1150 }).finished.then(() => end(false)).catch(() => {})
    }, zoomAt)

    return () => { clearTimeout(t); window.removeEventListener('keydown', onKey) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [play])

  if (gone) return null

  return (
    <>
      <div ref={r.root} aria-hidden="true" onClick={() => endRef.current?.(true)}
        className="fixed inset-0 z-50 cursor-pointer overflow-hidden bg-paper">
        <div ref={r.grain} className="pointer-events-none absolute inset-0" style={{ backgroundImage: grain }} />
        <div ref={r.camera} className="absolute inset-0">
        <div ref={r.wrap} className="absolute left-[calc(50%-210px)] top-[calc(50%-270px)] h-[540px] w-[420px] origin-top-left">
          <div ref={r.shadow} className="absolute -bottom-8 left-[6%] h-10 w-[88%] origin-left rounded-[50%] bg-ink/25 blur-xl" />
          <div ref={r.book} className="relative h-full w-full [perspective:1900px]">
            {/* rechterpagina: gelinieerd papier */}
            <div className="absolute inset-0 rounded-r-[6px] bg-sheet shadow-[inset_10px_0_18px_-12px_rgba(43,34,34,.35)]"
              style={{ backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0 39px, var(--color-taupe) 39px 40px)', backgroundPosition: '0 22px' }}>
              <div className="absolute inset-y-0 left-10 w-px bg-blush" />
              <div className="absolute left-14 right-6 top-[71px] font-hand text-[21px] leading-[40px] text-ink">
                {lines.map((l, i) => (
                  <p key={l} ref={(el) => (r.lines.current[i] = el)} style={{ clipPath: 'inset(-20% 100% -20% 0)' }} className="whitespace-nowrap">{l}</p>
                ))}
              </div>
              <svg ref={r.star} viewBox="0 0 24 24" className="absolute left-[14px] top-[199px] h-5 w-5" style={{ strokeDasharray: 1, strokeDashoffset: 1 }}>
                <path pathLength="1" d="M12 2 L12 22 M3 7 L21 17 M21 7 L3 17" fill="none" stroke="var(--color-wine)" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <p ref={r.name} style={{ clipPath: 'inset(-20% 100% -20% 0)' }}
                className="absolute left-14 top-[224px] whitespace-nowrap font-hand text-[44px] leading-none text-ink">Esmee Hoetink</p>
              <svg viewBox="0 0 400 20" preserveAspectRatio="none" className="absolute left-14 top-[282px] h-4 w-[260px]">
                <path ref={r.under} pathLength="1" d="M3 13 C 70 5, 150 4, 230 9 S 360 15, 397 7" fill="none" stroke="var(--color-wine)" strokeWidth="2.5" strokeLinecap="round" style={{ strokeDasharray: 1, strokeDashoffset: 1 }} />
              </svg>
            </div>
            {/* kaft: voorkant blush linnen, binnenkant papier met de foto erin gestoken */}
            <div ref={r.cover} className="absolute inset-0 origin-left [transform-style:preserve-3d]">
              <div className="absolute inset-0 rounded-r-[6px] bg-blush [backface-visibility:hidden] shadow-[0_18px_40px_-18px_rgba(43,34,34,.45)]"
                style={{ backgroundImage: 'repeating-linear-gradient(45deg, rgba(43,34,34,.035) 0 2px, transparent 2px 5px), repeating-linear-gradient(-45deg, rgba(248,244,239,.12) 0 2px, transparent 2px 5px)' }}>
                <div className="absolute inset-y-0 right-9 w-3 bg-wine" />
                <div className="absolute left-10 top-16 bg-sheet px-5 py-4">
                  <p className="font-display text-[26px] leading-none text-ink">ICSC</p>
                  <p className="mt-2 font-hand text-[20px] leading-none text-ink">Esmee, najaar 2026</p>
                </div>
              </div>
              <div className="absolute inset-0 rounded-l-[6px] bg-sheet [backface-visibility:hidden] [transform:rotateY(180deg)] shadow-[inset_-10px_0_18px_-12px_rgba(43,34,34,.35)]">
                <img ref={r.photo} src="./img/team-icsc-hero.webp" alt="" className="absolute left-12 top-16 h-[300px] w-[240px] -rotate-3 object-cover shadow-[0_8px_20px_-10px_rgba(43,34,34,.5)]" />
                <div className="absolute left-[118px] top-[52px] h-7 w-24 -rotate-6 bg-peach/70" />
              </div>
            </div>
          </div>
        </div>
        </div>
        <div ref={r.vignette} className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 65% at 50% 48%, transparent 45%, rgba(43,34,34,.28) 100%)' }} />
        <img ref={r.fly} src="./img/team-icsc-hero.webp" alt="" className="fixed hidden origin-top-left object-cover" />
        {/* filmbalken boven en onder */}
        <div ref={r.barTop} className="absolute inset-x-0 top-0 h-[9vh] bg-ink" />
        <div ref={r.barBottom} className="absolute inset-x-0 bottom-0 h-[9vh] bg-ink" />
        {/* titelkaart in het donker */}
        <div ref={r.curtain} className="absolute inset-0 grid place-items-center bg-ink">
          <p ref={r.title} className="font-display text-[44px] text-paper opacity-0">Portfolio Vrije Ruimte</p>
        </div>
      </div>
      <button ref={r.skip} type="button" onClick={() => endRef.current?.(true)}
        className="fixed bottom-[max(10px,calc(4.5vh-22px))] right-10 z-[60] min-h-11 border border-paper/45 bg-ink px-5 font-semibold text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink">
        Intro overslaan
      </button>
    </>
  )
}
