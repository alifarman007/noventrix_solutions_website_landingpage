import SectionHeader from './SectionHeader.jsx'
import Reveal from './Reveal.jsx'
import { workforce } from '../data/content.js'
import './Workforce.css'

export default function Workforce() {
  return (
    <section className="section section--panel" id="workforce">
      <div className="container">
        <SectionHeader
          label="AI WORKFORCE"
          title="The Enterprise Workforce Is Evolving."
          text="AI is becoming an intelligent workforce layer — augmenting teams, automating processes, and accelerating execution."
        />

        <div className="workforce-grid">
          {workforce.map((agent, index) => (
            <Reveal className="agent-card" key={agent.title} delay={index * 80}>
              <div className="icon-badge">{agent.icon}</div>
              <h3>{agent.title}</h3>
              <p>{agent.text}</p>

              <div className="tags">
                {agent.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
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
