import { invitation } from '../config'
import { TimelineIllus } from './LineArt'
import { TimelineRosette } from './Ornaments'
import Reveal from './Reveal'

export default function Program() {
  return (
    <div className="tline">
      <i className="tline-top" aria-hidden="true" />
      <Reveal className="tline-spine" />

      {invitation.program.map((item, i) => {
        const isAlt = i % 2 === 1
        return (
          <Reveal key={item.title} className={`ev ${isAlt ? 'l' : 'r'}`} delay={i * 150}>
            <div className="ev-tx">
              <b className="et">{item.time}</b>
              <span className="el">{item.title}</span>
              {item.note && <small className="en">{item.note}</small>}
            </div>
            <div className="ev-ic">
              <TimelineIllus name={item.icon} />
            </div>
          </Reveal>
        )
      })}

      <TimelineRosette />
    </div>
  )
}
