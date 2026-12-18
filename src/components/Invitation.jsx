import { useEffect, useState } from 'react'
import { invitation as inv } from '../config'
import Calendar from './Calendar'
import Countdown from './Countdown'
import Program from './Program'
import Reveal from './Reveal'
import Sparkles from './Sparkles'
import { CrescentMark, GeoStar, MinimalArch } from './Ornaments'
import { ArrowIcon, MapPinIcon, Rings, WeddingHall } from './LineArt'

const title = `زفاف ${inv.groom} و${inv.bride}`

const googleCalUrl =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  `&text=${encodeURIComponent(title)}` +
  `&dates=${inv.calendar.start}/${inv.calendar.end}` +
  `&ctz=${inv.calendar.timeZone}` +
  `&location=${encodeURIComponent(`${inv.venue} ${inv.mapUrl}`)}` +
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
    `LOCATION:${inv.venue}`,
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

function SectionHeading({ en, ar, dark = false }) {
  return (
    <Reveal className={`mod-head ${dark ? 'is-dark' : ''}`}>
      <div className="mod-head-tag" dir="ltr">
        <GeoStar size={14} />
        <span>{en}</span>
      </div>
      <h2 className="mod-head-title">{ar}</h2>
    </Reveal>
  )
}

const AUTO_SCROLL_DELAY = 4200
const AUTO_SCROLL_SPEED = 75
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
  const { dateEn } = inv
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
    <main className="invitation">
      {/* ========== 1. Modern Architectural Limestone Hero ========== */}
      <section className="mod-hero">
        <div className="mod-hero-shell">
          {/* Editorial Top Bar */}
          <header className="hero-topbar fade-up" style={{ animationDelay: '0.15s' }}>
            <span className="topbar-basmala">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>
            <span className="topbar-meta" dir="ltr">
              {inv.hijriEn} · {inv.dateShort}
            </span>
          </header>

          {/* Center Sculptural Arch & Typography */}
          <div className="hero-centerpiece">
            <div className="hero-arch-backdrop" aria-hidden="true">
              <MinimalArch className="hero-arch-svg" />
            </div>

            <div className="hero-eyebrow fade-up" style={{ animationDelay: '0.35s' }}>
              <CrescentMark className="hero-crescent" />
              <span>دعوة لحضور حفل زفاف</span>
            </div>

            <Sparkles className="hero-title-group" auto>
              <h1 className="hero-names-ar fade-up" style={{ animationDelay: '0.55s' }}>
                <span>{inv.groom}</span>
                <GeoStar className="hero-name-star" size={26} />
                <span>{inv.bride}</span>
              </h1>
              <p className="hero-names-en fade-up" style={{ animationDelay: '0.8s' }} dir="ltr">
                {inv.groomEn} <i>&amp;</i> {inv.brideEn}
              </p>
            </Sparkles>

            <div className="hero-rings-wrap fade-up" style={{ animationDelay: '0.95s' }}>
              <Rings className="hero-rings-art draw-now" />
            </div>
          </div>

          {/* Modern 3-Cell Bento Info Strip */}
          <div className="hero-bento fade-up" style={{ animationDelay: '1.15s' }}>
            <div className="hb-cell">
              <span className="hb-label">التاريخ</span>
              <strong className="hb-value">{inv.dateText}</strong>
              <span className="hb-sub">{inv.hijriText}</span>
            </div>
            <div className="hb-cell">
              <span className="hb-label">الوقت</span>
              <strong className="hb-value">{inv.timeText}</strong>
              <span className="hb-sub" dir="ltr">{dateEn.time} · Cairo</span>
            </div>
            <a className="hb-cell hb-link" href={inv.mapUrl} target="_blank" rel="noreferrer">
              <span className="hb-label">المكان</span>
              <strong className="hb-value">{inv.venue}</strong>
              <span className="hb-sub">عرض الموقع على الخرائط ↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* ========== 2. Matte Obsidian Minimalist Quranic Verse ========== */}
      <section className="mod-band band-dark verse-section" id="verse">
        <div className="mod-container narrow">
          <Reveal className="verse-card-min">
            <span className="hairline-accent" aria-hidden="true" />
            <p className="verse-quote">
              ﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا
              وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ﴾
            </p>
            <span className="verse-badge">سورة الروم · الآية ٢١</span>
          </Reveal>
        </div>
      </section>

      {/* ========== 3. Save the Date — 2-Column Modern Bento Dashboard ========== */}
      <section className="mod-band band-stone">
        <div className="mod-container">
          <SectionHeading en="SAVE THE DATE" ar="احفظوا الموعد" />

          <div className="std-bento">
            {/* Dark Obsidian Calendar Card */}
            <Reveal className="bento-panel panel-dark" delay={80}>
              <Calendar />
            </Reveal>

            {/* Stacked Limestone Detail Panels */}
            <div className="std-stack">
              <Reveal className="bento-panel panel-date-hero" delay={140}>
                <div className="date-big-num" dir="ltr">{dateEn.day}</div>
                <div className="date-big-meta">
                  <span className="panel-kicker" dir="ltr">
                    {dateEn.weekday} · {dateEn.month} {dateEn.year}
                  </span>
                  <p className="panel-main">{inv.dateText}</p>
                  <p className="panel-sub">{inv.hijriText}</p>
                </div>
              </Reveal>

              <Reveal className="bento-panel panel-split-meta" delay={200}>
                <div>
                  <span className="panel-kicker">موعد الحفل</span>
                  <p className="panel-main">{inv.timeText}</p>
                </div>
                <div>
                  <span className="panel-kicker">القاعة</span>
                  <p className="panel-main">{inv.venue}</p>
                  {inv.address && <p className="panel-sub">{inv.address}</p>}
                </div>
              </Reveal>

              <Reveal className="bento-actions" delay={260}>
                <a className="mod-btn btn-dark" href={googleCalUrl} target="_blank" rel="noreferrer">
                  <span>أضف إلى تقويم جوجل</span>
                  <ArrowIcon />
                </a>
                <button className="mod-btn btn-light" onClick={downloadIcs}>
                  <span>حفظ في تقويم الهاتف</span>
                  <ArrowIcon />
                </button>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 4. Modern Bento Countdown ========== */}
      <section className="mod-band band-dark countdown-section">
        <div className="mod-container">
          <div className="live-pill-wrap">
            <span className="live-pill">
              <i className="live-dot" aria-hidden="true" />
              العد التنازلي ليوم الزفاف
            </span>
          </div>
          <SectionHeading en="COUNTDOWN" ar="على الموعد بإذن الله" dark />
          <Reveal delay={120}>
            <Countdown date={inv.date} />
          </Reveal>
        </div>
      </section>

      {/* ========== 5. Order of the Evening — Modern Timeline ========== */}
      <section className="mod-band band-stone">
        <div className="mod-container">
          <SectionHeading en="ITINERARY" ar="فقرات الليلة" />
          <Program />
        </div>
      </section>

      {/* ========== 6. Venue — Diva Wedding Hall Modern Split Showcase ========== */}
      <section className="mod-band band-light">
        <div className="mod-container">
          <SectionHeading en="LOCATION" ar="موقع الحفل" />

          <Reveal className="venue-bento" delay={100}>
            <div className="vb-art">
              <span className="vb-chip">
                <MapPinIcon />
                {inv.venue}
              </span>
              <div className="vb-arch">
                <WeddingHall className="vb-hall" />
              </div>
              <span className="vb-date" dir="ltr">{inv.dateShort}</span>
            </div>

            <div className="vb-details">
              <span className="panel-kicker">بانتظار تشريفكم</span>
              <h3 className="vb-title">{inv.venue}</h3>
              {inv.address && <p className="vb-meta">{inv.address}</p>}
              <p className="vb-meta">
                {inv.dateText} · {inv.timeText}
              </p>
              <div className="vb-actions">
                <a className="mod-btn btn-dark" href={inv.mapUrl} target="_blank" rel="noreferrer">
                  <span>افتح في خرائط جوجل</span>
                  <ArrowIcon />
                </a>
                <button className="mod-btn btn-light" onClick={copyLocation}>
                  <span>نسخ رابط الموقع</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ========== 7. Minimalist Obsidian Footer ========== */}
      <footer className="mod-footer">
        <div className="mod-container narrow">
          <Reveal className="footer-stack">
            <GeoStar size={34} className="footer-star" />
            <p className="footer-dua-mod">بارك الله لكما، وبارك عليكما، وجمع بينكما في خير</p>
            <p className="footer-brand" dir="ltr">
              {inv.groomEn} &amp; {inv.brideEn} — {inv.dateShort}
            </p>
            <p className="footer-note">بحضوركم تكتمل فرحتنا</p>
            <button className="mod-btn btn-gold" onClick={share}>
              <span>شارك الدعوة</span>
              <ArrowIcon />
            </button>
          </Reveal>
        </div>
      </footer>

      <div className={`toast ${toast ? 'show' : ''}`} role="status">
        {toast}
      </div>
    </main>
  )
}
