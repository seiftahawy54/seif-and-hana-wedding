import { invitation } from '../config'

// Saturday-first Arabic weekday headers (matching Mithaq lantern-arch)
const DAYS = ['سب', 'أح', 'إث', 'ثل', 'أر', 'خم', 'جم']

export default function Calendar() {
  const [year, monthNum, day] = invitation.date.slice(0, 10).split('-').map(Number)
  const month = monthNum - 1
  // JS getDay(): Sun=0..Sat=6 -> shift so Sat=0, Sun=1, Mon=2..Fri=6
  const firstSatBased = (new Date(year, month, 1).getDay() + 1) % 7
  const total = new Date(year, month + 1, 0).getDate()
  const cells = [
    ...Array(firstSatBased).fill(null),
    ...Array.from({ length: total }, (_, i) => i + 1),
  ]

  return (
    <div
      className="cal"
      role="img"
      aria-label={`تقويم شهر ${invitation.monthAr} ${year} — يوم الفرح ${invitation.dateText}`}
    >
      <p className="cal-m">
        <b>{invitation.monthAr}</b>
        <span dir="ltr">{year}</span>
      </p>
      <p className="cal-hijri">{invitation.hijriText}</p>
      <div className="cal-w" aria-hidden="true">
        {DAYS.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <i className="cal-ln" aria-hidden="true" />
      <div className="cal-g" aria-hidden="true">
        {cells.map((n, i) =>
          n === null ? (
            <i key={i} />
          ) : n === day ? (
            <b key={i} aria-current="date">
              <em>{n}</em>
            </b>
          ) : (
            <span key={i}>{n}</span>
          )
        )}
      </div>
    </div>
  )
}
