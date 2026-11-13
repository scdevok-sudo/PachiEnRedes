import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { ServicesStrip } from './components/ServicesStrip'
import { Works } from './components/Works'

export default function App() {
  return (
    <div id="inicio" className="page">
      <a className="skip" href="#servicios">Saltar al contenido</a>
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
    </div>
  )
}
