import SectionHeader from './SectionHeader.jsx'
import Reveal from './Reveal.jsx'
import { intelligenceMap } from '../data/content.js'
import './IntelligenceMap.css'

export default function IntelligenceMap() {
  return (
    <section className="section map">
      <div className="container">
        <SectionHeader
          label="ENTERPRISE INTELLIGENCE MAP"
          title="Your Enterprise. Reimagined as an Intelligent System."
        />

        <div className="map-flow">
          {intelligenceMap.map((item, index) => (
            <Reveal className="flow-card" key={item.number} delay={index * 70}>
              <div className="flow-number">{item.number}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
