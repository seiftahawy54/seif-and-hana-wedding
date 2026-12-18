// Warm ivory & antique-gold Islamic wedding ornaments with delicate blush-pink floral touches.

export function DiamondDivider({ className = '' }) {
  return (
    <div className={`dv ${className}`} aria-hidden="true">
      <svg viewBox="0 0 250 22" fill="none">
        <path d="M0 11h96M154 11h96" stroke="currentColor" strokeWidth="1" opacity="0.72" />
        <circle cx="104" cy="11" r="1.6" fill="currentColor" />
        <circle cx="111" cy="11" r="1.6" fill="currentColor" />
        <circle cx="139" cy="11" r="1.6" fill="currentColor" />
        <circle cx="146" cy="11" r="1.6" fill="currentColor" />
        <path d="M125 2l9 9-9 9-9-9z" stroke="currentColor" strokeWidth="1.1" />
        <path d="M125 7l4 4-4 4-4-4z" fill="currentColor" />
      </svg>
    </div>
  )
}

export function MiniHeart({ className = '' }) {
  return (
    <div className={`mini-rule ${className}`} aria-hidden="true">
      <i />
      <svg viewBox="-4 -4 32 32" fill="currentColor">
        <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.6 4.5c2.1 0 3.6 1.2 5.4 3.2 1.8-2 3.3-3.2 5.4-3.2 3.6 0 5.7 3.8 4.2 7.2C19.5 16.4 12 21 12 21z" />
      </svg>
      <i />
    </div>
  )
}

export function MiniSun({ className = '' }) {
  return (
    <div className={`mini-rule ${className}`} aria-hidden="true">
      <i />
      <svg viewBox="-4 -4 32 32" fill="none" stroke="currentColor" strokeWidth="1.35">
        <circle cx="12" cy="12" r="3.2" />
        <path d="M12 2.5v3.2M12 18.3v3.2M2.5 12h3.2M18.3 12h3.2M5.3 5.3l2.2 2.2M16.5 16.5l2.2 2.2M5.3 18.7l2.2-2.2M16.5 7.5l2.2-2.2" />
      </svg>
      <i />
    </div>
  )
}

export function MiniDot({ className = '' }) {
  return (
    <div className={`mini-rule ${className}`} aria-hidden="true">
      <i />
      <svg viewBox="-6 -6 20 20" fill="none" stroke="currentColor" strokeWidth="1.1">
        <circle cx="4" cy="4" r="3.5" />
      </svg>
      <i />
    </div>
  )
}

// Delicate blush-pink rose helper
function PinkRose({ cx = 0, cy = 0, scale = 1, rotate = 0 }) {
  const outerAngles = [0, 60, 120, 180, 240, 300]
  const innerAngles = [30, 90, 150, 210, 270, 330]
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotate}) scale(${scale})`}>
      {outerAngles.map((a, idx) => (
        <ellipse
          key={`o-${a}`}
          cx="0"
          cy="-11"
          rx="9.5"
          ry="12"
          fill={idx % 2 === 0 ? '#fde6ec' : '#f7cdd8'}
          fillOpacity="0.92"
          stroke="#e59db0"
          strokeOpacity="0.4"
          strokeWidth="0.6"
          transform={`rotate(${a})`}
        />
      ))}
      {innerAngles.map((a, idx) => (
        <ellipse
          key={`m-${a}`}
          cx="0"
          cy="-6.8"
          rx="6.4"
          ry="8.2"
          fill={idx % 2 === 0 ? '#f1b2c3' : '#e99fb3'}
          fillOpacity="0.88"
          stroke="#d9829a"
          strokeOpacity="0.35"
          strokeWidth="0.55"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r="5.4" fill="#e2879f" fillOpacity="0.88" />
      <path
        d="M-3 -0.8 C-2 -3.6 2 -3.6 3 -0.8 C3.6 1.6 1.2 3.4 -1 2.8 C-2.5 2.2 -2.6 0.2 -1 -0.5"
        fill="none"
        stroke="#fff4f7"
        strokeOpacity="0.82"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
      <circle r="1.9" fill="#e0b563" fillOpacity="0.88" />
    </g>
  )
}

// Small 5-petal pink blossom helper
function PinkBlossom({ cx = 0, cy = 0, scale = 1, rotate = 0 }) {
  const angles = [0, 72, 144, 216, 288]
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotate}) scale(${scale})`}>
      {angles.map((a) => (
        <ellipse
          key={a}
          cx="0"
          cy="-6"
          rx="4.2"
          ry="6"
          fill="#fce0e8"
          stroke="#e59db0"
          strokeOpacity="0.48"
          strokeWidth="0.55"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r="2.6" fill="#ec9eb3" />
      <circle r="1.3" fill="#dfb35b" />
    </g>
  )
}

// Delicate rosebud helper
function PinkBud({ cx = 0, cy = 0, scale = 1, rotate = 0 }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 6.5 C-4.5 2.5 -4.5 -4.5 0 -8.5 C4.5 -4.5 4.5 2.5 0 6.5 Z" fill="#f3b2c3" stroke="#d9859b" strokeWidth="0.6" />
      <path d="M-3 4.5 Q0 8 3 4.5 Q0 10 0 12" fill="none" stroke="#96a68c" strokeWidth="1" strokeLinecap="round" />
    </g>
  )
}

// 8-petal floral rosette anchoring the bottom of the wedding timeline
export function TimelineRosette({ className = '' }) {
  const angles = [0, 45, 90, 135, 180, 225, 270, 315]
  return (
    <div className={`tl-rosette ${className}`} aria-hidden="true">
      <svg viewBox="0 0 46 46" fill="none">
        <g transform="translate(23 23)">
          {angles.map((a) => (
            <ellipse
              key={a}
              rx="3.4"
              ry="8.8"
              cy="-9"
              fill="#fbe0e7"
              fillOpacity="0.68"
              stroke="#c99562"
              strokeWidth="0.95"
              transform={`rotate(${a})`}
            />
          ))}
          <circle r="3.4" fill="#e294a8" />
        </g>
      </svg>
    </div>
  )
}

// Light blush-pink & gold botanical corner sprig for cards & hero top corners
export function BotanicalCorner({ className = '' }) {
  return (
    <svg className={`bot-corner ${className}`} viewBox="0 0 150 150" aria-hidden="true">
      <path d="M12 138 Q32 76 110 22" fill="none" stroke="#9da992" strokeOpacity="0.62" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M16 136 Q66 102 128 74" fill="none" stroke="#b8924c" strokeOpacity="0.48" strokeWidth="1.05" strokeLinecap="round" />
      {/* Soft sage & champagne leaves */}
      <path d="M46 88 C35 76 38 61 52 57 C57 69 54 81 46 88 Z" fill="#c0ccb5" fillOpacity="0.58" stroke="#8d9d82" strokeWidth="0.65" />
      <path d="M72 62 C63 48 68 35 81 33 C84 44 80 55 72 62 Z" fill="#e8d6b2" fillOpacity="0.6" stroke="#b8924c" strokeWidth="0.65" />
      <path d="M66 104 C80 96 92 101 97 112 C83 115 73 110 66 104 Z" fill="#c0ccb5" fillOpacity="0.54" stroke="#8d9d82" strokeWidth="0.65" />
      <path d="M30 68 C21 57 24 44 35 40 C39 51 37 61 30 68 Z" fill="#ccd6c3" fillOpacity="0.54" stroke="#8d9d82" strokeWidth="0.6" />
      {/* Main pink rose + two delicate blossoms + buds */}
      <PinkRose cx={32} cy={114} scale={1.0} rotate={-10} />
      <PinkRose cx={60} cy={88} scale={0.64} rotate={20} />
      <PinkBlossom cx={26} cy={80} scale={0.86} rotate={14} />
      <PinkBud cx={108} cy={24} scale={0.82} rotate={42} />
      <PinkBud cx={126} cy={74} scale={0.74} rotate={68} />
      <circle cx="92" cy="52" r="2.2" fill="#f1a9bc" />
    </svg>
  )
}

// Blind-debossed floral filigree for the ivory envelope flaps
export function EmbossedFlapArt({ className = '' }) {
  return (
    <svg className={`emboss-svg ${className}`} viewBox="0 0 280 150" aria-hidden="true">
      <g fill="none" stroke="rgba(166, 146, 114, 0.36)" strokeWidth="1.15" strokeLinecap="round">
        <circle cx="140" cy="54" r="16" fill="rgba(255,252,245,0.45)" />
        <circle cx="140" cy="54" r="10" />
        <circle cx="140" cy="54" r="4" fill="rgba(166, 146, 114, 0.28)" />
        <path d="M124 54 C96 42 74 28 42 22" />
        <path d="M156 54 C184 42 206 28 238 22" />
        <path d="M132 68 C114 88 94 102 74 114" />
        <path d="M148 68 C166 88 186 102 206 114" />
        <path d="M140 70 V118" />
        <path d="M104 44 C96 32 84 30 78 38 C88 44 96 46 104 44 Z" fill="rgba(255,252,245,0.45)" />
        <path d="M176 44 C184 32 196 30 202 38 C192 44 184 46 176 44 Z" fill="rgba(255,252,245,0.45)" />
        <path d="M80 34 C70 22 58 22 52 30 C64 36 72 36 80 34 Z" fill="rgba(255,252,245,0.4)" />
        <path d="M200 34 C210 22 222 22 228 30 C216 36 208 36 200 34 Z" fill="rgba(255,252,245,0.4)" />
        <path d="M120 82 C108 78 100 84 102 94 C112 94 118 88 120 82 Z" fill="rgba(255,252,245,0.4)" />
        <path d="M160 82 C172 78 180 84 178 94 C168 94 162 88 160 82 Z" fill="rgba(255,252,245,0.4)" />
        <circle cx="108" cy="64" r="6" fill="rgba(255,252,245,0.45)" />
        <circle cx="172" cy="64" r="6" fill="rgba(255,252,245,0.45)" />
        <circle cx="140" cy="122" r="3" fill="rgba(166, 146, 114, 0.35)" />
      </g>
    </svg>
  )
}

// Delicate blush-pink rose spray cradling the Basmala wax seal on the closed envelope
export function SealFloralWreath({ className = '' }) {
  return (
    <svg className={`seal-wreath ${className}`} viewBox="0 0 300 150" aria-hidden="true">
      <path d="M150 75 C118 72 86 56 54 34" fill="none" stroke="#96a68c" strokeOpacity="0.62" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M150 75 C182 72 214 56 246 34" fill="none" stroke="#96a68c" strokeOpacity="0.62" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M150 80 C122 92 96 104 68 112" fill="none" stroke="#b8924c" strokeOpacity="0.45" strokeWidth="1" strokeLinecap="round" />
      <path d="M150 80 C178 92 204 104 232 112" fill="none" stroke="#b8924c" strokeOpacity="0.45" strokeWidth="1" strokeLinecap="round" />

      <path d="M98 64 C86 50 73 48 65 58 C78 66 88 68 98 64 Z" fill="#becab3" fillOpacity="0.72" stroke="#8b9c80" strokeWidth="0.65" />
      <path d="M202 64 C214 50 227 48 235 58 C222 66 212 68 202 64 Z" fill="#becab3" fillOpacity="0.72" stroke="#8b9c80" strokeWidth="0.65" />
      <path d="M108 94 C94 94 84 102 82 112 C95 112 103 104 108 94 Z" fill="#e6d3b0" fillOpacity="0.65" stroke="#b8924c" strokeWidth="0.65" />
      <path d="M192 94 C206 94 216 102 218 112 C205 112 197 104 192 94 Z" fill="#e6d3b0" fillOpacity="0.65" stroke="#b8924c" strokeWidth="0.65" />

      {/* Twin delicate pink roses flanking the seal */}
      <PinkRose cx={94} cy={76} scale={0.96} rotate={-14} />
      <PinkRose cx={206} cy={76} scale={0.96} rotate={14} />
      <PinkBlossom cx={70} cy={58} scale={0.85} rotate={-16} />
      <PinkBlossom cx={230} cy={58} scale={0.85} rotate={16} />
      <PinkBud cx={54} cy={35} scale={0.8} rotate={-54} />
      <PinkBud cx={246} cy={35} scale={0.8} rotate={54} />
    </svg>
  )
}

// Pointed scalloped Islamic Lantern Arch with a subtle pink rose accent on each shoulder
export function HeroLanternArch({ className = '' }) {
  return (
    <svg className={`hero-lantern-arch ${className}`} viewBox="0 0 420 520" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
      <defs>
        <radialGradient id="lan-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f5d58a" stopOpacity="0.65" />
          <stop offset="65%" stopColor="#c89e4f" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#c89e4f" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer pointed ogee Islamic arch */}
      <path
        d="M28 506 V218 C28 134 94 98 152 80 C180 71 198 54 210 34 C222 54 240 71 268 80 C326 98 392 134 392 218 V506"
        fill="none"
        stroke="#b8924c"
        strokeOpacity="0.62"
        strokeWidth="1.5"
      />
      {/* Inner companion hairline arch */}
      <path
        d="M40 506 V222 C40 144 102 110 158 92 C183 84 199 69 210 50 C221 69 237 84 262 92 C318 110 380 144 380 222 V506"
        fill="none"
        stroke="#b8924c"
        strokeOpacity="0.34"
        strokeWidth="1"
      />
      {/* Apex gold diamond finial */}
      <polygon points="210,18 215,26 210,34 205,26" fill="#b8924c" fillOpacity="0.75" />

      {/* Delicate left pink rose accent on the arch shoulder */}
      <g opacity="0.94">
        <path d="M58 142 C46 133 43 121 50 114 C58 122 61 132 58 142 Z" fill="#c0ccb5" fillOpacity="0.7" stroke="#8b9c80" strokeWidth="0.6" />
        <path d="M94 106 C87 96 91 85 101 84 C104 93 101 101 94 106 Z" fill="#e6d3b0" fillOpacity="0.65" stroke="#b8924c" strokeWidth="0.55" />
        <path d="M44 170 C32 163 29 152 36 146 C44 153 46 162 44 170 Z" fill="#c9d4bf" fillOpacity="0.65" stroke="#8b9c80" strokeWidth="0.55" />
        <PinkRose cx={68} cy={134} scale={0.72} rotate={-20} />
        <PinkBlossom cx={88} cy={112} scale={0.72} rotate={14} />
        <PinkBlossom cx={48} cy={160} scale={0.64} rotate={-14} />
        <PinkBud cx={108} cy={98} scale={0.66} rotate={48} />
      </g>

      {/* Delicate right pink rose accent on the arch shoulder */}
      <g opacity="0.94">
        <path d="M362 142 C374 133 377 121 370 114 C362 122 359 132 362 142 Z" fill="#c0ccb5" fillOpacity="0.7" stroke="#8b9c80" strokeWidth="0.6" />
        <path d="M326 106 C333 96 329 85 319 84 C316 93 319 101 326 106 Z" fill="#e6d3b0" fillOpacity="0.65" stroke="#b8924c" strokeWidth="0.55" />
        <path d="M376 170 C388 163 391 152 384 146 C376 153 374 162 376 170 Z" fill="#c9d4bf" fillOpacity="0.65" stroke="#8b9c80" strokeWidth="0.55" />
        <PinkRose cx={352} cy={134} scale={0.72} rotate={20} />
        <PinkBlossom cx={332} cy={112} scale={0.72} rotate={-14} />
        <PinkBlossom cx={372} cy={160} scale={0.64} rotate={14} />
        <PinkBud cx={312} cy={98} scale={0.66} rotate={-48} />
      </g>

      {/* Left Hanging Lantern */}
      <g className="hero-lan left">
        <line x1="68" y1="146" x2="68" y2="208" stroke="#b8924c" strokeWidth="1" strokeOpacity="0.75" />
        <ellipse cx="68" cy="238" rx="22" ry="26" fill="url(#lan-glow)" />
        <path d="M58 220 Q68 207 78 220 Z" fill="#e6cfa0" fillOpacity="0.55" stroke="#9d7837" strokeWidth="1.1" />
        <path d="M57 220 L54 232 V252 L59 260 H77 L82 252 V232 L79 220" fill="#fff6df" fillOpacity="0.6" stroke="#9d7837" strokeWidth="1.1" />
        <path d="M68 234 Q71 240 68 245 Q65 240 68 234 Z" fill="#d9a441" />
        <line x1="68" y1="260" x2="68" y2="272" stroke="#9d7837" strokeWidth="1" />
        <circle cx="68" cy="274" r="2" fill="#b8924c" />
      </g>

      {/* Right Hanging Lantern */}
      <g className="hero-lan right">
        <line x1="352" y1="146" x2="352" y2="208" stroke="#b8924c" strokeWidth="1" strokeOpacity="0.75" />
        <ellipse cx="352" cy="238" rx="22" ry="26" fill="url(#lan-glow)" />
        <path d="M342 220 Q352 207 362 220 Z" fill="#e6cfa0" fillOpacity="0.55" stroke="#9d7837" strokeWidth="1.1" />
        <path d="M341 220 L338 232 V252 L343 260 H361 L366 252 V232 L363 220" fill="#fff6df" fillOpacity="0.6" stroke="#9d7837" strokeWidth="1.1" />
        <path d="M352 234 Q355 240 352 245 Q349 240 352 234 Z" fill="#d9a441" />
        <line x1="352" y1="260" x2="352" y2="272" stroke="#9d7837" strokeWidth="1" />
        <circle cx="352" cy="274" r="2" fill="#b8924c" />
      </g>
    </svg>
  )
}
