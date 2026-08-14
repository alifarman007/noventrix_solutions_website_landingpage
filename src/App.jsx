import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Architecture from './components/Architecture.jsx'
import IntelligenceMap from './components/IntelligenceMap.jsx'
import Workforce from './components/Workforce.jsx'
import Solutions from './components/Solutions.jsx'
import Industries from './components/Industries.jsx'
import Journey from './components/Journey.jsx'
import Technology from './components/Technology.jsx'
import FinalCta from './components/FinalCta.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Architecture />
        <IntelligenceMap />
        <Workforce />
        <Solutions />
        <Industries />
        <Journey />
        <Technology />
        <FinalCta />
      </main>

      <Footer />
    </>
  )
}
