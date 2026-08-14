import SectionHeader from './SectionHeader.jsx'
import Reveal from './Reveal.jsx'
import { solutions } from '../data/content.js'
import './Solutions.css'

export default function Solutions() {
  return (
    <section className="section" id="solutions">
      <div className="container">
        <SectionHeader label="SOLUTIONS" title="Technology Engineered Around Your Business." />

        <div className="solutions-grid">
          {solutions.map((solution, index) => (
            <Reveal className="solution-card" key={solution.title} delay={(index % 4) * 80}>
              <div className="icon-badge">{solution.icon}</div>
              <h3>{solution.title}</h3>
              <p>{solution.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
