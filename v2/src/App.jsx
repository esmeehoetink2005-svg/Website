import { Header, Hero, Waarom } from './components/Intro.jsx'
import { Startpunt, Ontwikkeling } from './components/Start.jsx'
import { BewijzenIndex, Bewijs1, Bewijs2, Bewijs3, Bewijs4 } from './components/Bewijzen.jsx'
import { Conclusie, Bijlagen, Footer } from './components/Slot.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main id="inhoud">
        <Hero />
        <Waarom />
        <Startpunt />
        <Ontwikkeling />
        <BewijzenIndex />
        <Bewijs1 />
        <Bewijs2 />
        <Bewijs3 />
        <Bewijs4 />
        <Conclusie />
        <Bijlagen />
      </main>
      <Footer />
    </>
  )
}
