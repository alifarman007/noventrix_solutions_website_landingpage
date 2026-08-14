import SectionHeader from './SectionHeader.jsx'
import Reveal from './Reveal.jsx'
import { architectureItems, architecturePillars } from '../data/content.js'
import './Architecture.css'

export default function Architecture() {
  return (
    <section className="section section--panel architecture" id="ai">
      <div className="container">
        <SectionHeader
          label="THE AI CORE"
          title="One Intelligence Layer. An Entire Enterprise Ecosystem."
          text="Connect business processes, enterprise software, AI, data, automation, cloud, cybersecurity, and IoT into one intelligent architecture."
        />

        <div className="arch-grid">
          <Reveal className="arch-core">
            <div className="arch-center">
              NOVENTRIX
              <br />
              AI CORE
            </div>

            <ul className="arch-items">
              {architectureItems.map((item) => (
                <li key={item.id} className={`arch-item arch-item--${item.id}`}>
                  {item.label}
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="arch-pillars">
            {architecturePillars.map((pillar, index) => (
              <Reveal className="flow-card" key={pillar.number} delay={index * 90}>
                <div className="flow-number">{pillar.number}</div>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
