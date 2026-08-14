import AiCore from './AiCore.jsx'
import Reveal from './Reveal.jsx'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <Reveal className="hero-copy">
          <div className="eyebrow">AI-NATIVE ENTERPRISE ARCHITECTURE</div>

          <h1>
            Architecting the Future of <span>AI-Native</span> Enterprise Systems.
          </h1>

          <p>
            We engineer intelligent enterprise ecosystems where AI, automation, data, cloud,
            cybersecurity, and human expertise work as one.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn btn--primary">
              Build Your AI-Native Enterprise
            </a>

            <a href="#ai" className="btn btn--ghost">
              Explore Our Intelligence
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <AiCore />
        </Reveal>
      </div>
    </section>
  )
}
