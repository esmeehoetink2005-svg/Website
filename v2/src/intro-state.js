// Gedeelde status van de openingsscène: penlijnen wachten tot de intro klaar is.
let playing = false
const waiting = new Set()
export const isIntroPlaying = () => playing
export function setIntroPlaying(v) {
  playing = v
  document.documentElement.classList.toggle('intro-playing', v)
  if (!v) { waiting.forEach((fn) => fn()); waiting.clear() }
}
export function whenIntroDone(fn) {
  if (!playing) { fn(); return () => {} }
  waiting.add(fn)
  return () => waiting.delete(fn)
}
