import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { About } from './components/About'
import { Process } from './components/Process'
import { Differentials } from './components/Differentials'
import { CtaBanner } from './components/CtaBanner'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { useReveal } from './hooks/useReveal'

export default function App() {
  useReveal()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Process />
        <Differentials />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
