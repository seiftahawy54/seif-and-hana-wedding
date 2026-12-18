import { invitation } from '../config'

const DAYS = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'] // Sun → Sat

export default function Calendar() {
  // Read the calendar day straight from the config string, independent of the viewer's timezone
  const [year, monthNum, day] = invitation.date.slice(0, 10).split('-').map(Number)
  const month = monthNum - 1
  const first = new Date(year, month, 1).getDay()
  const total = new Date(year, month + 1, 0).getDate()
  const cells = [...Array(first).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)]

  return (
    <div className="calendar">
      <p className="cal-month">
        {invitation.dateEn.month} <span>{year}</span>
      </p>
      <div className="cal-grid">
        {DAYS.map((d) => (
          <span key={d} className="cal-head">
            {d}
          </span>
        ))}
        {cells.map((n, i) => (
          <span key={i} className={`cal-day ${n === day ? 'is-day' : ''}`}>
            {n === day && (
              <svg viewBox="0 0 40 40" className="cal-star" aria-hidden="true">
                {/* 8-point Islamic Rub el Hizb star */}
                <path
                  d="M20 2.5 L25.1 7.6 L32.4 7.6 L32.4 14.9 L37.5 20 L32.4 25.1 L32.4 32.4 L25.1 32.4 L20 37.5 L14.9 32.4 L7.6 32.4 L7.6 25.1 L2.5 20 L7.6 14.9 L7.6 7.6 L14.9 7.6 Z"
                  pathLength="1"
                />
              </svg>
            )}
            <b>{n}</b>
          </span>
        ))}
      </div>
    </div>
  )
}
