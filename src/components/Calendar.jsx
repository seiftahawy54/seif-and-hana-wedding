import { invitation } from '../config'

const DAYS = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'] // Sun → Sat

export default function Calendar() {
  const [year, monthNum, day] = invitation.date.slice(0, 10).split('-').map(Number)
  const month = monthNum - 1
  const first = new Date(year, month, 1).getDay()
  const total = new Date(year, month + 1, 0).getDate()
  const cells = [...Array(first).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)]

  return (
    <div className="mod-cal">
      <div className="mod-cal-top">
        <p className="mod-cal-month" dir="ltr">
          {invitation.dateEn.month} <span>{year}</span>
        </p>
        <span className="mod-cal-hijri">{invitation.hijriText}</span>
      </div>
      <div className="mod-cal-grid">
        {DAYS.map((d) => (
          <span key={d} className="mod-cal-head">
            {d}
          </span>
        ))}
        {cells.map((n, i) => (
          <span key={i} className={`mod-cal-day ${n === day ? 'is-day' : ''}`}>
            <b>{n}</b>
          </span>
        ))}
      </div>
    </div>
  )
}
