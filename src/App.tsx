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
import { Marquee } from './components/Marquee'
import { Method } from './components/Method'
import { Situations } from './components/Situations'
import { ScrollProgress } from './components/ScrollProgress'
import { Services } from './components/Services'
import { Works } from './components/Works'

export default function App() {
  useScrollFallback()
  useEffect(() => {
    initAnalytics()
    // Extras de movimiento (chunk lazy): después de la carga y con el hilo libre
    const load = () => void import('./lib/extras').then((m) => m.init()).catch(() => {})
    const idle = () => ('requestIdleCallback' in window ? window.requestIdleCallback(load, { timeout: 3000 }) : setTimeout(load, 1500))
    if (document.readyState === 'complete') idle()
    else window.addEventListener('load', idle, { once: true })
  }, [])

  return (
    <div id="inicio" className="page">
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <ScrollProgress />
      <Header />
      <main id="contenido">
        <Hero />
        <Marquee />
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
