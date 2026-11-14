import { useEffect } from 'react'
import { initAnalytics } from './lib/analytics'
import { useScrollFallback } from './lib/useScrollFallback'
import { BackToTop } from './components/BackToTop'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ScrollProgress } from './components/ScrollProgress'
import { Services } from './components/Services'
import { ServicesStrip } from './components/ServicesStrip'
import { Works } from './components/Works'

export default function App() {
  useScrollFallback()
  useEffect(() => {
    initAnalytics()
  }, [])

  return (
    <div id="inicio" className="page">
      <a className="skip" href="#servicios">Saltar al contenido</a>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <ServicesStrip />
        <Services />
        <Works />
        <About />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
