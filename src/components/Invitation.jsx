import { useEffect, useState } from 'react'
import { invitation as inv } from '../config'
import Calendar from './Calendar'
import Countdown from './Countdown'
import Program from './Program'
import Reveal from './Reveal'
import Sparkles from './Sparkles'
import {
  BotanicalCorner,
  DiamondDivider,
  HeroLanternArch,
  MiniDot,
  MiniHeart,
  MiniSun,
} from './Ornaments'
import { CalendarPlusIcon, MapPinFilledIcon, Rings } from './LineArt'

const title = `زفاف ${inv.groom} و${inv.bride}`

const googleCalUrl =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  `&text=${encodeURIComponent(title)}` +
  `&dates=${inv.calendar.start}/${inv.calendar.end}` +
  `&ctz=${inv.calendar.timeZone}` +
  `&location=${encodeURIComponent(`${inv.venue} - ${inv.city} ${inv.mapUrl}`)}` +
  `&details=${encodeURIComponent('بارك الله لهما وبارك عليهما وجمع بينهما في خير')}`

function downloadIcs() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//seif-invitation//AR',
    'BEGIN:VEVENT',
    `UID:${inv.calendar.start}-wedding@seif-invitation`,
    `DTSTART;TZID=${inv.calendar.timeZone}:${inv.calendar.start}`,
    `DTEND;TZID=${inv.calendar.timeZone}:${inv.calendar.end}`,
    `SUMMARY:${title}`,
    `LOCATION:${inv.venue} - ${inv.city}`,
    `URL:${inv.mapUrl}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'seif-and-hana-wedding.ics'
  a.click()
  URL.revokeObjectURL(url)
}

function useFlash() {
  const [msg, setMsg] = useState('')
  const flash = (text) => {
    setMsg(text)
    setTimeout(() => setMsg(''), 1800)
  }
  return [msg, flash]
}

const AUTO_SCROLL_DELAY = 4200
const AUTO_SCROLL_SPEED = 72
const AUTO_SCROLL_RESUME = 60000

function useAutoScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    let pos = 0
    let last = 0
    let timer = 0

    const step = (now) => {
      const dt = last ? (now - last) / 1000 : 0
      last = now
      const max = document.documentElement.scrollHeight - window.innerHeight
      pos = Math.min(max, pos + AUTO_SCROLL_SPEED * dt)
      window.scrollTo({ top: pos, behavior: 'instant' })
      if (pos < max - 1) frame = requestAnimationFrame(step)
    }

    const run = () => {
      pos = window.scrollY
      last = 0
      frame = requestAnimationFrame(step)
    }

    const pause = (e) => {
      if (e.target.closest?.('.music-toggle')) return
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      timer = setTimeout(run, AUTO_SCROLL_RESUME)
    }

    const events = ['wheel', 'touchstart', 'touchmove', 'pointerdown', 'keydown']
    events.forEach((e) => window.addEventListener(e, pause, { passive: true }))
    timer = setTimeout(run, AUTO_SCROLL_DELAY)

    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      events.forEach((e) => window.removeEventListener(e, pause))
    }
  }, [])
}

export default function Invitation() {
  const [toast, flash] = useFlash()
  useAutoScroll()

  const copyLocation = async () => {
    try {
      await navigator.clipboard.writeText(inv.mapUrl)
      flash('تم نسخ رابط الموقع')
    } catch {
      flash('تعذّر النسخ')
    }
  }

  const share = async () => {
    const data = { title, text: `يسعدنا دعوتكم لحضور ${title}`, url: window.location.href }
    if (navigator.share) {
      try {
        await navigator.share(data)
      } catch {
        /* cancelled */
      }
    } else {
      await navigator.clipboard.writeText(data.url)
      flash('تم نسخ رابط الدعوة')
    }
  }

  return (
    <div className="page-stage">
      <main className="page-sheet">
        {/* ========== 1. Warm Ivory Lantern-Arch Hero ========== */}
        <section className="hero">
          <BotanicalCorner className="hero-sprig hs-tl" />
          <BotanicalCorner className="hero-sprig hs-br" />
          <div className="petals" aria-hidden="true">
            <span className="petal p1" />
            <span className="petal p2" />
            <span className="petal p3" />
            <span className="petal p4" />
            <span className="petal p5" />
            <span className="petal p6" />
          </div>
          <HeroLanternArch />

          <div className="hero-inner">
            <p className="hero-basmala fade-up" style={{ animationDelay: '0.2s' }}>
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
            <p className="hero-kicker fade-up" style={{ animationDelay: '0.4s' }}>
              حفل زفاف
            </p>

            <Sparkles className="hero-names-wrap" auto>
              <h1 className="hero-names-ar fade-up" style={{ animationDelay: '0.6s' }}>
                <span>{inv.groom}</span>
                <span className="hero-waw">و</span>
                <span>{inv.bride}</span>
              </h1>
              <p className="hero-names-en fade-up" style={{ animationDelay: '0.85s' }} dir="ltr">
                {inv.groomEn} <i>&amp;</i> {inv.brideEn}
              </p>
            </Sparkles>

            <Rings className="hero-rings draw-now" />

            <div className="hero-dates fade-up" style={{ animationDelay: '1.1s' }}>
              <p className="hero-date">{inv.dateText}</p>
              <p className="hero-date-hijri">الموافق {inv.hijriText}</p>
              <p className="hero-hijri">
                {inv.timeText} · <span dir="ltr">{inv.dateShort}</span>
              </p>
            </div>

            <a
              className="hero-venue-chip fade-up"
              style={{ animationDelay: '1.4s' }}
              href={inv.mapUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MapPinFilledIcon />
              <span>{inv.venue} · {inv.city}</span>
            </a>
          </div>
        </section>

        {/* ========== 2. Quranic Verse ========== */}
        <section className="sec verse-sec" id="verse">
          <DiamondDivider />
          <Reveal className="verse-box">
            <p className="verse-text">
              <span className="verse-glue">﴿&nbsp;وَمِنْ</span> آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ
              أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً{' '}
              <span className="verse-glue">وَرَحْمَةً&nbsp;﴾</span>
            </p>
            <p className="verse-ref">سورة الروم · الآية ٢١</p>
          </Reveal>
        </section>

        {/* ========== 3. Save the Date Calendar (Mithaq Lantern-Arch Style) ========== */}
        <section className="sec sd" id="savedate">
          <DiamondDivider />
          <Reveal className="sec-top">
            <p className="eb" dir="ltr">SAVE THE DATE</p>
            <h2 className="ttl">احفظوا التاريخ</h2>
            <MiniHeart />
          </Reveal>

          <Reveal className="dual-dates" delay={80}>
            <div className="dd-col">
              <span className="dd-label">التاريخ الميلادي</span>
              <strong className="dd-val">{inv.dateText}</strong>
              <span className="dd-sub" dir="ltr">{inv.dateShort}</span>
            </div>
            <i className="dd-sep" aria-hidden="true" />
            <div className="dd-col">
              <span className="dd-label">التاريخ الهجري</span>
              <strong className="dd-val">{inv.hijriText}</strong>
              <span className="dd-sub">{inv.timeText}</span>
            </div>
          </Reveal>

          <Reveal className="calw" delay={140}>
            <BotanicalCorner className="cf-tl" />
            <BotanicalCorner className="cf-br" />
            <Calendar />
          </Reveal>

          <Reveal className="cal-links" delay={200}>
            <a className="cal-add" href={googleCalUrl} target="_blank" rel="noreferrer">
              <CalendarPlusIcon />
              <span>أضف إلى التقويم</span>
            </a>
            <button className="cal-add cal-add-sub" onClick={downloadIcs}>
              <span>حفظ في تقويم الهاتف (.ics)</span>
            </button>
          </Reveal>
        </section>

        {/* ========== 4. Wedding Timeline (Mithaq Airy Alternating Style) ========== */}
        <section className="sec tl" id="timeline">
          <DiamondDivider />
          <Reveal className="sec-top">
            <h2 className="ttl">الجدول الزمني للزفاف</h2>
            <MiniSun />
          </Reveal>
          <Program />
        </section>

        {/* ========== 5. Countdown ========== */}
        <section className="sec cd" id="countdown">
          <DiamondDivider />
          <Reveal className="sec-top">
            <h2 className="ttl">العد التنازلي</h2>
            <p className="cd-sub">حتى نلتقي في يومنا المميز</p>
          </Reveal>
          <Reveal delay={140}>
            <Countdown date={inv.date} />
          </Reveal>
        </section>

        {/* ========== 6. Venue & Live Embedded Google Maps ========== */}
        <section className="sec vn" id="venue">
          <DiamondDivider />
          <Reveal className="sec-top">
            <h2 className="ttl2">مكان الاحتفال</h2>
            <p className="vname">{inv.venue}</p>
            <p className="vsub">{inv.city}</p>
            <p className="vsub-date">
              {inv.dateText} · {inv.hijriText} · {inv.timeText}
            </p>
          </Reveal>

          {/* Live Interactive Embedded Google Map */}
          <Reveal className="mapw" delay={120}>
            <BotanicalCorner className="cf-tl" />
            <BotanicalCorner className="cf-br" />
            <div className="mapbox">
              <iframe
                title={inv.venue}
                src={inv.mapEmbedUrl}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal className="map-actions" delay={220}>
            <a className="mapgo" href={inv.mapUrl} target="_blank" rel="noreferrer">
              <MapPinFilledIcon />
              <span>الوصول للقاعة</span>
            </a>
            <button className="copy-link" onClick={copyLocation}>
              نسخ رابط الموقع
            </button>
          </Reveal>
        </section>

        {/* ========== 7. Closing Message Card (Mithaq Lantern-Arch Style) ========== */}
        <footer className="end" id="end">
          <Reveal className="card2">
            <BotanicalCorner className="cf-tl" />
            <BotanicalCorner className="cf-br" />

            <h2 className="ttl">شكرًا لمشاركتكم فرحتنا</h2>
            <MiniHeart />

            <p className="end-tx">
              وجودكم معنا ودعواتكم الطيبة هما أجمل هدية لنا، ومشاركتكم يومنا تجعل فرحتنا أجمل وأكمل.
            </p>
            <p className="end-tx">
              نسعد بأن تجمعنا بكم هذه اللحظة الجميلة، ونرجو أن يبقى هذا اليوم ذكرى دافئة في قلوبنا جميعًا.
            </p>
            <p className="end-dua">بارك الله لهما، وبارك عليهما، وجمع بينهما في خير</p>

            <p className="end-wait">ننتظركم بكل حب</p>
            <p className="end-sig">
              <span>{inv.groom}</span>
              <span className="and" aria-hidden="true">و</span>
              <span>{inv.bride}</span>
            </p>
            <p className="end-sig-en" dir="ltr">
              {inv.groomEn} &amp; {inv.brideEn}
            </p>

            <MiniDot />

            <button className="share-btn" onClick={share}>
              مشاركة الدعوة
            </button>
          </Reveal>
        </footer>
      </main>

      <div className={`toast ${toast ? 'show' : ''}`} role="status">
        {toast}
      </div>
    </div>
  )
}
