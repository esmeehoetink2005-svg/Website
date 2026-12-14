import { useRef, useState } from 'react'
import { Container, Note } from './ui.jsx'

/* Gedeelde opbouw van elk bewijs */
export function Bewijs({ n, area, title, kern, criteria, notes, herkomst, children }) {
  return (
    <article id={`bewijs-${n}`} aria-labelledby={`bewijs-${n}-t`} className="scroll-mt-20 border-t border-taupe py-40">
      <Container>
        <header className="grid grid-cols-12 gap-8">
          <p aria-hidden="true" className="col-span-2 font-display text-[7.5rem] leading-[0.8] text-wine">{n}</p>
          <div className="col-span-9">
            <p className="text-lead text-ink-soft">Bewijs {n}, {area}</p>
            <h3 id={`bewijs-${n}-t`} className="mt-2 font-display text-h2 text-balance">{title}</h3>
          </div>
        </header>

        <div className={`mt-16 grid gap-10 bg-blush px-12 py-11 ${criteria.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {criteria.map(([label, text]) => (
            <div key={text}>
              <p className="font-semibold">{label}</p>
              <p className={`mt-3 font-display ${criteria.length > 1 ? 'text-[1.75rem] leading-snug' : 'max-w-[30ch] text-[2.625rem] leading-[1.15]'}`}>{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-12 gap-8">
          <div className="prose-note col-span-7 col-start-2">
            {kern && <p className="text-lead">{kern}</p>}
            {children}
            <p className="mt-14 border-t border-taupe pt-5 text-base text-ink-soft"><span className="font-semibold text-ink">Herkomst.</span> {herkomst}</p>
          </div>
          <aside aria-label={`Kantlijn bij bewijs ${n}`} className="col-span-3 col-start-10">
            <div className="sticky top-28 space-y-6">
              <Note label="Materiaal">{notes.materiaal}</Note>
              <Note label="Ontwikkeling zichtbaar via">{notes.ontwikkeling}</Note>
              <Note label="Bijlage">{notes.bijlage}</Note>
            </div>
          </aside>
        </div>
      </Container>
    </article>
  )
}

/* Slides voor en na, met een vergroting in een dialoog */
export function SlideRows({ rows }) {
  const dlg = useRef(null)
  const [open, setOpen] = useState(null)
  const show = (s) => { setOpen(s); dlg.current?.showModal() }
  return (
    <div className="not-prose my-12 space-y-10">
      {rows.map(({ label, sub, prefix }) => (
        <figure key={prefix}>
          <figcaption className="mb-4"><span className="font-semibold">{label}</span> <span className="text-ink-soft">{sub}</span></figcaption>
          <ul className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => {
              const s = { src: `./img/slides/${prefix}-${i}.webp`, alt: `${label}, slide ${i} van 4` }
              return (
                <li key={i}>
                  <button type="button" onClick={() => show(s)} aria-label={`Vergroot ${s.alt}`}
                    className="block w-full cursor-zoom-in rounded-[2px] outline-offset-4 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_0_-2px_var(--color-peach)]">
                    <img src={s.src} alt="" loading="lazy" width="960" height="540" className="aspect-video w-full rounded-[2px] border border-taupe object-cover" />
                  </button>
                </li>
              )
            })}
          </ul>
        </figure>
      ))}
      <dialog ref={dlg} onClose={() => setOpen(null)} aria-label={open?.alt}
        className="m-auto max-w-[min(1100px,92vw)] bg-paper p-0 shadow-[0_30px_80px_rgba(43,34,34,.35)] backdrop:bg-ink/70">
        {open && <img src={open.src} alt={open.alt} className="block w-full" />}
        <div className="flex items-center justify-between px-6 py-3">
          <p className="text-base text-ink-soft">{open?.alt}</p>
          <form method="dialog"><button className="ink-link min-h-11 px-2 font-semibold text-wine" autoFocus>Sluiten</button></form>
        </div>
      </dialog>
    </div>
  )
}
