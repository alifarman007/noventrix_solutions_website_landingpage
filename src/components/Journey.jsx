import SectionHeader from './SectionHeader.jsx'
import Reveal from './Reveal.jsx'
import { journey } from '../data/content.js'
import './Journey.css'

export default function Journey() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          label="TRANSFORMATION JOURNEY"
          title="From Business Complexity to Intelligent Operations."
        />

        <ol className="journey-line">
          {journey.map((item, index) => (
            <Reveal as="li" className="journey-step" key={item.step} delay={index * 60}>
              <div className="journey-dot">{item.step}</div>

              <div className="journey-text">
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
