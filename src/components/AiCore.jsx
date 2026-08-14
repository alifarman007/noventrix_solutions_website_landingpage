import { coreNodes, coreStatus } from '../data/content.js'
import './AiCore.css'

export default function AiCore() {
  return (
    <div className="ai-core">
      <div className="core-field">
        <div className="core-stage">
          <div className="core-orbit" aria-hidden="true" />
          <div className="core-orbit core-orbit--outer" aria-hidden="true" />

          <div className="core">
            <div className="core-inner">
              <strong>AI CORE</strong>
              <small>ACTIVE</small>
            </div>
          </div>
        </div>

        <ul className="core-nodes">
          {coreNodes.map((node, index) => (
            <li key={node} className={`node node--${index + 1}`}>
              {node}
            </li>
          ))}
        </ul>

        <div className="status-card">
          <div className="status-title">NOVENTRIX INTELLIGENCE CORE</div>

          <div className="status-active">
            <span aria-hidden="true">●</span> SYSTEM ACTIVE
          </div>

          {coreStatus.map((row) => (
            <div className="status-row" key={row.label}>
              <span>{row.label}</span>
              <strong>{row.value}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
