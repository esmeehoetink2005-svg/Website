import { useEffect, useRef, useState } from 'react'
import { whenIntroDone } from '../intro-state.js'

/* Voegt één keer 'is-drawn' toe zodra het element in beeld komt */
export function useDrawn(threshold = 0.6) {
  const ref = useRef(null)
  const [drawn, setDrawn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setDrawn(true); return }
    let io
    // tijdens de openingsscène nog niet tekenen: de lijn hoort bij het eerste beeld daarna
    const stop = whenIntroDone(() => {
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { setDrawn(true); io.disconnect() }
      }, { threshold })
      io.observe(el)
    })
    return () => { stop(); io?.disconnect() }
  }, [threshold])
  return [ref, drawn]
}

/* Handgetekende penlijnen in wijnrood. Decoratief: aria-hidden. */
const shapes = {
  underline: { vb: '0 0 400 20', d: ['M3 13 C 70 5, 150 4, 230 9 S 360 15, 397 7'] },
  circle: { vb: '0 0 200 100', d: ['M150 14 C 96 -1, 22 9, 9 47 C -1 80, 58 97, 118 92 C 174 87, 199 60, 188 33 C 178 14, 142 5, 92 10'] },
  arrow: { vb: '0 0 160 80', d: ['M6 62 C 44 72, 104 60, 150 20', 'M126 17 L150 20 L144 43'] },
  arrowDown: { vb: '0 0 160 80', d: ['M152 6 C 130 44, 80 66, 14 68', 'M32 56 L14 68 L32 78'] },
  bracket: { vb: '0 0 200 24', d: ['M2 2 C 2 12, 6 12, 22 12 L 86 12 C 95 12, 100 16, 100 22 C 100 16, 105 12, 114 12 L 178 12 C 194 12, 198 12, 198 2'] },
  check: { vb: '0 0 32 26', d: ['M3 14 C 7 17, 9 20, 12 23 C 17 14, 23 7, 29 3'] },
  line: { vb: '0 0 100 6', d: ['M1 3.4 C 30 2.6, 70 3.6, 99 2.8'] },
}

export function Pen({ shape, className = '', width = 2.25, threshold, color = 'var(--color-wine)', delay, duration }) {
  const [ref, drawn] = useDrawn(threshold)
  const s = shapes[shape]
  return (
    <svg ref={ref} viewBox={s.vb} preserveAspectRatio="none" aria-hidden="true" focusable="false"
      style={delay || duration ? { '--pen-delay': delay, '--pen-dur': duration } : undefined}
      className={`pen pointer-events-none absolute overflow-visible ${drawn ? 'is-drawn' : ''} ${className}`}>
      {s.d.map((d) => (
        <path key={d} d={d} pathLength="1" fill="none" stroke={color} strokeWidth={width}
          strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  )
}

/* Plek waar Esmee nog iets moet invullen of bevestigen: zichtbaar, maar rustig */
export function Todo({ children = 'invullen' }) {
  return <mark className="bg-peach/70 px-1.5 py-0.5 text-[0.85em] font-semibold text-ink [box-decoration-break:clone]">[{children}]</mark>
}

export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-12 ${className}`}>{children}</div>
}

/* Hoofdstuktitel: nummer is echt een volgorde (de vijf schoolpagina's) */
export function ChapterHead({ n, title, children, id }) {
  return (
    <header className="grid grid-cols-12 gap-8">
      <p className="col-span-1 pt-4 font-display text-h3 text-wine" aria-hidden="true">{n}</p>
      <div className="col-span-8">
        <h2 id={id} className="font-display text-h2 text-balance">{title}</h2>
        {children && <div className="mt-6 max-w-[60ch] text-lead text-ink-soft">{children}</div>}
      </div>
    </header>
  )
}

export function Quote({ children, by }) {
  return (
    <figure className="my-10 border-l-2 border-wine pl-6" lang="en">
      <blockquote className="font-display text-[1.75rem] leading-snug">“{children}”</blockquote>
      <figcaption lang="nl" className="mt-3 text-base text-ink-soft">{by}</figcaption>
    </figure>
  )
}

/* Kantlijnnotitie: klein, in de marge, met een dun wijnrood streepje */
export function Note({ label, children }) {
  return (
    <div className="border-t border-taupe pt-3 text-base leading-relaxed">
      <p className="font-semibold">{label}</p>
      <div className="mt-1 text-ink-soft">{children}</div>
    </div>
  )
}
