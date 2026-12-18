import { useState } from 'react'
import { invitation as inv } from '../config'
import { GeoStar, MinimalArch } from './Ornaments'

export default function Intro({ onOpen }) {
  const [opening, setOpening] = useState(false)

  const open = (byUser) => {
    if (opening) return
    setOpening(true)
    onOpen(byUser)
  }

  return (
    <div className={`curtain-intro ${opening ? 'is-opening' : ''}`} onClick={() => open(true)}>
      {/* Split matte obsidian curtains that glide apart on tap */}
      <div className="curtain-pane pane-left" aria-hidden="true" />
      <div className="curtain-pane pane-right" aria-hidden="true" />
      <div className="curtain-seam" aria-hidden="true" />

      <div className="curtain-center">
        <div className="curtain-arch-box">
          <MinimalArch className="curtain-arch-svg" />

          <p className="curtain-basmala">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>

          <div className="curtain-mark">
            <GeoStar size={32} />
            <p className="curtain-monogram" dir="ltr">
              {inv.groomEn} <span>/</span> {inv.brideEn}
            </p>
            <h1 className="curtain-names">
              {inv.groom} <span>&</span> {inv.bride}
            </h1>
            <p className="curtain-date" dir="ltr">
              {inv.dateShort}
            </p>
          </div>

          <button className="curtain-btn" aria-label="افتح الدعوة">
            <span>افتح الدعوة</span>
            <span className="curtain-btn-dot" aria-hidden="true" />
          </button>
        </div>

        <p className="curtain-sound">اضغط للدخول · يُفضّل تشغيل الصوت</p>
      </div>
    </div>
  )
}
