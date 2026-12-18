import { useState } from 'react'
import { BotanicalCorner, EmbossedFlapArt, SealFloralWreath } from './Ornaments'

export default function Intro({ onOpen }) {
  const [opening, setOpening] = useState(false)

  const open = (byUser) => {
    if (opening) return
    setOpening(true)
    onOpen(byUser)
  }

  return (
    <div className={`env-intro ${opening ? 'is-opening' : ''}`} onClick={() => open(true)}>
      <div className="env-backdrop" aria-hidden="true" />

      <div className="env-shell">
        {/* Two light diagonal pink-rose corner sprigs on the outside of the envelope */}
        <BotanicalCorner className="env-sprig es-tl" />
        <BotanicalCorner className="env-sprig es-br" />

        {/* Warm golden light beam glowing out as the envelope opens */}
        <div className="env-light" aria-hidden="true" />

        {/* Left & Right embossed side flaps */}
        <div className="env-flap-side side-left" aria-hidden="true">
          <span className="side-vine-emboss" />
        </div>
        <div className="env-flap-side side-right" aria-hidden="true">
          <span className="side-vine-emboss" />
        </div>

        {/* Bottom embossed V-flap */}
        <div className="env-flap-bot" aria-hidden="true">
          <EmbossedFlapArt className="emboss-bot" />
        </div>

        {/* Top embossed V-flap carrying the delicate pink floral collar & creamy Basmala wax seal */}
        <div className="env-flap-top">
          <EmbossedFlapArt className="emboss-top" />
          <SealFloralWreath />
          <button className="basmala-seal" aria-label="اضغط على الختم لفتح الدعوة">
            <span className="seal-edge" aria-hidden="true" />
            <span className="seal-callig">
              <span>بِسْمِ اللَّهِ</span>
              <span>الرَّحْمَٰنِ الرَّحِيمِ</span>
            </span>
          </button>
        </div>

        {/* Bottom prompt pill */}
        <div className="env-prompt-wrap">
          <span className="env-prompt">اضغط على الختم لفتح الدعوة</span>
          <span className="env-sparkle" aria-hidden="true">✦</span>
        </div>
      </div>
    </div>
  )
}
