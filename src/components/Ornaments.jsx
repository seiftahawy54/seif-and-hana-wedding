// Hand-built Islamic architectural & geometric SVG ornaments:
// Rub el Hizb 8-point stars, Andalusian arches, arabesque corner filigree,
// hanging fanoos lanterns, golden starlight, and a crescent & olive crest.

// Reusable 8-point Islamic star (Rub el Hizb) centered at (cx, cy)
export function RubElHizb({ cx = 0, cy = 0, r = 10, fill = 'none', stroke = '#c59d52', strokeWidth = 1.1 }) {
  const s = r * 1.4142
  const half = s / 2
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <rect
        x={-half}
        y={-half}
        width={s}
        height={s}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
      <rect
        x={-half}
        y={-half}
        width={s}
        height={s}
        transform="rotate(45)"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
      <circle r={r * 0.24} fill={stroke} />
    </g>
  )
}

// Ornate Islamic arabesque filigree corner anchored at top-right of its box.
export function ArabesqueCorner({ className = '' }) {
  return (
    <svg className={`orn-corner ${className}`} viewBox="0 0 140 140" aria-hidden="true">
      {/* Stepped outer & inner gold framing */}
      <path
        d="M14 14 H126 V126"
        fill="none"
        stroke="#c59d52"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M34 22 H118 V106"
        fill="none"
        stroke="#c59d52"
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      {/* Corner scalloped bevel */}
      <path
        d="M126 32 Q108 32 108 14"
        fill="none"
        stroke="#c59d52"
        strokeWidth="1.1"
      />
      {/* Corner 8-point star rosette */}
      <RubElHizb cx={102} cy={38} r={11} fill="rgba(197, 157, 82, 0.12)" stroke="#c59d52" strokeWidth="1" />
      {/* Arabesque scroll along the top edge */}
      <path
        d="M84 30 C72 22 60 36 46 28 C36 22 26 26 18 22"
        fill="none"
        stroke="#c59d52"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M72 28 C68 35 61 36 57 31 C62 28 67 28 72 28 Z"
        fill="#1a5648"
        fillOpacity="0.72"
      />
      <path
        d="M44 27 C40 34 33 34 29 29 C34 26 39 26 44 27 Z"
        fill="#c59d52"
        fillOpacity="0.55"
      />
      {/* Arabesque scroll down the right edge */}
      <path
        d="M110 56 C118 68 104 80 112 94 C118 104 114 114 118 122"
        fill="none"
        stroke="#c59d52"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M112 68 C105 72 104 79 109 83 C112 78 112 73 112 68 Z"
        fill="#1a5648"
        fillOpacity="0.72"
      />
      <path
        d="M113 96 C106 100 106 107 111 111 C114 106 114 101 113 96 Z"
        fill="#c59d52"
        fillOpacity="0.55"
      />
      {/* Delicate gold diamond dots */}
      <polygon points="10,14 14,11 18,14 14,17" fill="#c59d52" />
      <polygon points="126,122 129,126 126,130 123,126" fill="#c59d52" />
      <circle cx="88" cy="52" r="1.8" fill="#c59d52" />
    </svg>
  )
}

// Pointed Andalusian arch crown for the top of the hero & venue cards.
export function ArchCrown({ className = '' }) {
  return (
    <svg className={`arch-crown ${className}`} viewBox="0 0 360 96" aria-hidden="true">
      {/* Outer pointed ogee arch */}
      <path
        d="M16 92 C24 54 64 38 116 34 C150 31 168 20 180 8 C192 20 210 31 244 34 C296 38 336 54 344 92"
        fill="none"
        stroke="#c59d52"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Inner delicate companion arch */}
      <path
        d="M28 92 C36 60 72 46 120 42 C152 39 169 29 180 18 C191 29 208 39 240 42 C288 46 324 60 332 92"
        fill="none"
        stroke="#c59d52"
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      {/* Finial star & crescent at the apex */}
      <RubElHizb cx={180} cy={38} r={9.5} fill="rgba(197, 157, 82, 0.14)" stroke="#c59d52" strokeWidth="1" />
      <circle cx="180" cy="8" r="2.2" fill="#c59d52" />
      {/* Symmetrical accent pearls along the arch shoulders */}
      <circle cx="136" cy="36" r="1.6" fill="#c59d52" />
      <circle cx="224" cy="36" r="1.6" fill="#c59d52" />
      <circle cx="92" cy="46" r="1.4" fill="#c59d52" fillOpacity="0.7" />
      <circle cx="268" cy="46" r="1.4" fill="#c59d52" fillOpacity="0.7" />
    </svg>
  )
}

// Centered Islamic geometric star divider (replaces floral sprig).
export function StarDivider({ className = '' }) {
  return (
    <svg className={`star-divider ${className}`} viewBox="0 0 240 34" aria-hidden="true">
      <path
        d="M12 17 H88 M152 17 H228"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="0.9"
      />
      <path
        d="M44 17 Q66 8 92 17 Q66 26 44 17 Z"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.4"
        strokeWidth="0.85"
      />
      <path
        d="M196 17 Q174 8 148 17 Q174 26 196 17 Z"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.4"
        strokeWidth="0.85"
      />
      <polygon points="10,17 14,14 18,17 14,20" fill="currentColor" fillOpacity="0.7" />
      <polygon points="230,17 226,14 222,17 226,20" fill="currentColor" fillOpacity="0.7" />
      <circle cx="99" cy="17" r="2" fill="currentColor" />
      <circle cx="141" cy="17" r="2" fill="currentColor" />
      <RubElHizb cx={120} cy={17} r={10} fill="none" stroke="currentColor" strokeWidth="1.05" />
    </svg>
  )
}

// Floating golden starlight motes for the hero background.
export function Starlight({ count = 20 }) {
  const motes = Array.from({ length: count }, (_, i) => {
    const r = (n) => {
      const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5453
      return v - Math.floor(v)
    }
    return {
      left: `${r(1) * 100}%`,
      size: 6 + r(2) * 8,
      delay: `${-r(3) * 18}s`,
      dur: `${12 + r(4) * 10}s`,
      drift: `${(r(5) - 0.5) * 120}px`,
      kind: i % 3 === 0 ? 'star' : 'diamond',
    }
  })

  return (
    <div className="starlight" aria-hidden="true">
      {motes.map((m, i) => (
        <span
          key={i}
          className={`mote mote-${m.kind}`}
          style={{
            left: m.left,
            width: m.size,
            height: m.size,
            animationDelay: m.delay,
            animationDuration: m.dur,
            '--drift': m.drift,
          }}
        />
      ))}
    </div>
  )
}

// Hanging Islamic lantern (fanoos) for section edges with gentle sway.
export function HangingLantern({ side = 'right', className = '' }) {
  const gradId = `lantern-glow-${side}-${className.replace(/\s+/g, '') || 'top'}`
  return (
    <svg className={`hanging-lantern ${side} ${className}`} viewBox="0 0 80 250" aria-hidden="true">
      <defs>
        <radialGradient id={gradId} cx="50%" cy="52%" r="50%">
          <stop offset="0%" stopColor="#f7e3a8" stopOpacity="0.85" />
          <stop offset="65%" stopColor="#c59d52" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#c59d52" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="lantern-body">
        {/* Suspension chain */}
        <line x1="40" y1="0" x2="40" y2="112" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
        <circle cx="40" cy="36" r="2.2" fill="currentColor" fillOpacity="0.75" />
        <circle cx="40" cy="74" r="2.2" fill="currentColor" fillOpacity="0.75" />
        <circle cx="40" cy="116" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.2" />

        {/* Soft warm candle glow */}
        <ellipse cx="40" cy="166" rx="24" ry="28" fill={`url(#${gradId})`} />

        {/* Lantern dome & cap */}
        <path
          d="M27 136 Q40 118 53 136 Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <line x1="23" y1="136" x2="57" y2="136" stroke="currentColor" strokeWidth="1.4" />

        {/* Lantern hexagonal frame */}
        <path
          d="M26 136 L22 150 V184 L28 196 H52 L58 184 V150 L54 136"
          fill="currentColor"
          fillOpacity="0.06"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        {/* Inner pointed Islamic arch window */}
        <path
          d="M31 190 V160 Q40 144 49 160 V190"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.85"
        />
        {/* Candle flame inside */}
        <path d="M40 162 Q43 169 40 174 Q37 169 40 162 Z" fill="#f3d68b" />

        {/* Lantern base & finial tassel */}
        <line x1="26" y1="196" x2="54" y2="196" stroke="currentColor" strokeWidth="1.3" />
        <path d="M31 196 Q40 207 49 196" fill="none" stroke="currentColor" strokeWidth="1.15" />
        <line x1="40" y1="202" x2="40" y2="220" stroke="currentColor" strokeWidth="1" />
        <polygon points="40,218 43.5,225 40,232 36.5,225" fill="currentColor" fillOpacity="0.85" />
      </g>
    </svg>
  )
}

// Footer emblem: crescent moon, 8-point star, and olive laurel wreath.
export function IslamicCrest({ className = '' }) {
  const leaf = 'M0 0 C4 -5 4 -12 0 -16 C-4 -12 -4 -5 0 0 Z'
  const leftLeaves = [
    { x: 64, y: 122, r: -115, s: 0.78 },
    { x: 52, y: 106, r: -95, s: 0.85 },
    { x: 46, y: 86, r: -72, s: 0.88 },
    { x: 48, y: 66, r: -48, s: 0.82 },
    { x: 58, y: 48, r: -26, s: 0.74 },
  ]
  return (
    <svg className={`islamic-crest ${className}`} viewBox="0 0 220 156" aria-hidden="true">
      {/* Left olive arc */}
      <path
        d="M110 138 C64 134 38 98 48 56 C52 44 60 34 70 28"
        fill="none"
        stroke="#c59d52"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Right olive arc (mirrored) */}
      <path
        d="M110 138 C156 134 182 98 172 56 C168 44 160 34 150 28"
        fill="none"
        stroke="#c59d52"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Symmetrical olive leaves */}
      {leftLeaves.map((l, i) => (
        <g key={i}>
          <path
            d={leaf}
            fill={i % 2 === 0 ? '#185446' : '#c59d52'}
            fillOpacity={i % 2 === 0 ? 0.82 : 0.75}
            transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`}
          />
          <path
            d={leaf}
            fill={i % 2 === 0 ? '#185446' : '#c59d52'}
            fillOpacity={i % 2 === 0 ? 0.82 : 0.75}
            transform={`translate(${220 - l.x} ${l.y}) rotate(${-l.r}) scale(${l.s})`}
          />
        </g>
      ))}

      {/* Inner delicate halo ring */}
      <circle cx="110" cy="78" r="44" fill="none" stroke="#c59d52" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 4" />

      {/* Ornate crescent moon */}
      <path
        d="M120 42 A36 36 0 1 0 144 102 A28 28 0 1 1 120 42 Z"
        fill="rgba(197, 157, 82, 0.2)"
        stroke="#c59d52"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />

      {/* Central 8-point star */}
      <RubElHizb cx={122} cy={74} r={14} fill="rgba(15, 59, 49, 0.08)" stroke="#c59d52" strokeWidth="1.2" />

      {/* Bottom knot diamond */}
      <polygon points="110,132 116,138 110,144 104,138" fill="#c59d52" />
    </svg>
  )
}
