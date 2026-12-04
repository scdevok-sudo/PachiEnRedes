import { useEffect } from 'react'
import { initAnalytics } from './lib/analytics'
import { useScrollFallback } from './lib/useScrollFallback'
import { BackToTop } from './components/BackToTop'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { ContactDialog } from './components/ContactDialog'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Method } from './components/Method'
import { Situations } from './components/Situations'
import { ScrollProgress } from './components/ScrollProgress'
import { Services } from './components/Services'
import { Works } from './components/Works'

export default function App() {
  useScrollFallback()
  useEffect(() => {
    initAnalytics()
  }, [])

  return (
    <div id="inicio" className="page">
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <ScrollProgress />
      <Header />
      <main id="contenido">
        <Hero />
        <Situations />
        <Method />
        <Services />
        <Works />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <ContactDialog />
    </div>
  )
}
