import Reveal from './Reveal.jsx'

export default function SectionHeader({ label, title, text }) {
  return (
    <Reveal className="section-header">
      <div className="section-label">{label}</div>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </Reveal>
  )
}
