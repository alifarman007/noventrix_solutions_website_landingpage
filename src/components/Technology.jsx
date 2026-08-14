import SectionHeader from './SectionHeader.jsx'
import Reveal from './Reveal.jsx'
import { techStack } from '../data/content.js'
import './Technology.css'

export default function Technology() {
  return (
    <section className="section section--panel" id="technology">
      <div className="container">
        <SectionHeader label="TECHNOLOGY" title="Engineered for Scale. Built for Intelligence." />

        <div className="tech-stack">
          {techStack.map((layer, index) => (
            <Reveal className="tech-layer" key={layer.title} delay={index * 70}>
              <h3>{layer.title}</h3>

              <div className="tech-items">
                {layer.items.map((item) => (
                  <span className="tech-item" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
