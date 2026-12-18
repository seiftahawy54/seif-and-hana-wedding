import { invitation } from '../config'
import { ProgramIcon } from './LineArt'
import Reveal from './Reveal'

export default function Program() {
  return (
    <div className="timeline">
      <Reveal className="tl-spine" />

      {invitation.program.map((item, i) => (
        <Reveal
          key={item.title}
          className={`tl-item ${i % 2 === 1 ? 'is-alt' : ''}`}
          delay={i * 150}
        >
          <div className="tl-opposite">
            <span className="tl-step" dir="ltr">0{i + 1}</span>
            <span className="tl-time-lg">{item.time}</span>
          </div>

          <div className="tl-node">
            <ProgramIcon name={item.icon} className="program-icon" />
          </div>

          <div className="tl-card">
            <div className="tl-card-meta">
              <span className="tl-card-step" dir="ltr">0{i + 1}</span>
              <span className="tl-card-time">{item.time}</span>
            </div>
            <h3 className="tl-title">{item.title}</h3>
            <p className="tl-note">{item.note}</p>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
