import { useRef, useState } from 'react'
import SectionHeader from './SectionHeader.jsx'
import Reveal from './Reveal.jsx'
import { industries } from '../data/content.js'
import './Industries.css'

export default function Industries() {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef([])
  const active = industries[activeIndex]

  // Arrow-key navigation, as expected of an ARIA tablist.
  const onKeyDown = (event) => {
    const keys = {
      ArrowRight: (activeIndex + 1) % industries.length,
      ArrowLeft: (activeIndex - 1 + industries.length) % industries.length,
      Home: 0,
      End: industries.length - 1,
    }

    const next = keys[event.key]
    if (next === undefined) return

    event.preventDefault()
    setActiveIndex(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section className="section section--panel" id="industries">
      <div className="container">
        <SectionHeader label="INDUSTRIES" title="Intelligence Built for the Real World." />

        <Reveal>
          <div className="industry-tabs" role="tablist" aria-label="Industries" onKeyDown={onKeyDown}>
            {industries.map((industry, index) => (
              <button
                type="button"
                key={industry.id}
                id={`tab-${industry.id}`}
                ref={(node) => {
                  tabRefs.current[index] = node
                }}
                role="tab"
                aria-selected={index === activeIndex}
                aria-controls="industry-panel"
                tabIndex={index === activeIndex ? 0 : -1}
                className={`industry-tab${index === activeIndex ? ' is-active' : ''}`}
                onClick={() => setActiveIndex(index)}
              >
                {industry.label}
              </button>
            ))}
          </div>

          <div
            className="industry-display"
            id="industry-panel"
            role="tabpanel"
            aria-labelledby={`tab-${active.id}`}
            tabIndex={0}
          >
            <div className="industry-cell">
              <span>CHALLENGE</span>
              <h3>{active.challenge}</h3>
            </div>

            <div className="industry-arrow" aria-hidden="true">
              →
            </div>

            <div className="industry-cell">
              <span>NOVENTRIX INTELLIGENCE</span>
              <h3>{active.solution}</h3>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
