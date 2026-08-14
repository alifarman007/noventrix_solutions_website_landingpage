import Reveal from './Reveal.jsx'
import './FinalCta.css'

export default function FinalCta() {
  return (
    <section className="final-cta" id="contact">
      <Reveal className="container">
        <h2>Ready to Build Your AI-Native Enterprise?</h2>

        <p>
          Let's architect the intelligence, systems, and technology that will move your organization
          into the next era of enterprise operations.
        </p>

        <a href="#contact" className="btn btn--primary">
          Book an AI Discovery Session
        </a>
      </Reveal>
    </section>
  )
}
