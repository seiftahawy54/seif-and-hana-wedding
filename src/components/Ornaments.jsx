// Warm ivory & antique-gold Islamic wedding ornaments inspired by lantern-arch:
// Diamond section dividers, mini heart/sunburst/dot flourishes, botanical corner sprigs,
// hanging lantern arch, timeline end rosette, and embossed envelope filigree.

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

// 8-petal floral rosette anchoring the bottom of the wedding timeline
export function TimelineRosette({ className = '' }) {
  const angles = [0, 45, 90, 135, 180, 225, 270, 315]
  return (
    <div className={`tl-rosette ${className}`} aria-hidden="true">
      <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.1">
        <g transform="translate(22 22)">
          {angles.map((a) => (
            <ellipse key={a} rx="3.4" ry="8.5" cy="-9" transform={`rotate(${a})`} />
          ))}
          <circle r="3.2" fill="currentColor" />
        </g>
      </svg>
    </div>
  )
}

// Delicate ivory-and-gold botanical corner cluster for calendar & closing cards
export function BotanicalCorner({ className = '' }) {
  return (
    <svg className={`bot-corner ${className}`} viewBox="0 0 130 130" aria-hidden="true">
      {/* Arching golden stems */}
      <path d="M12 118 Q28 64 96 20" fill="none" stroke="#b8924c" strokeOpacity="0.6" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M16 116 Q58 84 114 58" fill="none" stroke="#b8924c" strokeOpacity="0.45" strokeWidth="1" strokeLinecap="round" />
      <path d="M14 116 Q22 50 48 12" fill="none" stroke="#b8924c" strokeOpacity="0.45" strokeWidth="1" strokeLinecap="round" />
      {/* Ivory & champagne leaves */}
      <path d="M40 76 C30 66 32 54 44 50 C48 60 46 70 40 76 Z" fill="#dcc08a" fillOpacity="0.45" stroke="#b8924c" strokeWidth="0.7" />
      <path d="M62 54 C54 42 58 30 70 28 C72 38 69 48 62 54 Z" fill="#e8d6b2" fillOpacity="0.6" stroke="#b8924c" strokeWidth="0.7" />
      <path d="M56 88 C68 82 78 86 82 96 C70 98 62 94 56 88 Z" fill="#dcc08a" fillOpacity="0.4" stroke="#b8924c" strokeWidth="0.7" />
      <path d="M84 70 C94 64 104 68 108 76 C96 78 89 75 84 70 Z" fill="#e8d6b2" fillOpacity="0.55" stroke="#b8924c" strokeWidth="0.7" />
      <path d="M26 56 C18 46 20 34 30 30 C34 40 32 50 26 56 Z" fill="#e8d6b2" fillOpacity="0.55" stroke="#b8924c" strokeWidth="0.7" />
      {/* Soft cream-gold blossoms */}
      <g transform="translate(26 98)">
        <circle r="13" fill="#fffaf0" stroke="#c8a666" strokeWidth="0.9" />
        <circle r="8.5" fill="#f5ead4" stroke="#c8a666" strokeWidth="0.7" />
        <circle r="4" fill="#c8a666" fillOpacity="0.55" />
      </g>
      <g transform="translate(49 74)">
        <circle r="8.5" fill="#fffaf0" stroke="#c8a666" strokeWidth="0.8" />
        <circle r="4.5" fill="#f3e4c6" />
        <circle r="2" fill="#b8924c" />
      </g>
      <g transform="translate(18 72)">
        <circle r="7" fill="#fffaf0" stroke="#c8a666" strokeWidth="0.8" />
        <circle r="2.2" fill="#b8924c" />
      </g>
      {/* Tiny gold buds */}
      <circle cx="96" cy="20" r="2.3" fill="#b8924c" fillOpacity="0.7" />
      <circle cx="114" cy="58" r="2" fill="#b8924c" fillOpacity="0.6" />
      <circle cx="48" cy="12" r="2" fill="#b8924c" fillOpacity="0.6" />
    </svg>
  )
}

// Blind-debossed floral/arabesque filigree for the ivory envelope flaps
export function EmbossedFlapArt({ className = '' }) {
  return (
    <svg className={`emboss-svg ${className}`} viewBox="0 0 280 150" aria-hidden="true">
      <g fill="none" stroke="rgba(166, 146, 114, 0.36)" strokeWidth="1.15" strokeLinecap="round">
        {/* Center rosette blossom */}
        <circle cx="140" cy="54" r="16" fill="rgba(255,252,245,0.45)" />
        <circle cx="140" cy="54" r="10" />
        <circle cx="140" cy="54" r="4" fill="rgba(166, 146, 114, 0.28)" />
        {/* Symmetrical curved vines */}
        <path d="M124 54 C96 42 74 28 42 22" />
        <path d="M156 54 C184 42 206 28 238 22" />
        <path d="M132 68 C114 88 94 102 74 114" />
        <path d="M148 68 C166 88 186 102 206 114" />
        <path d="M140 70 V118" />
        {/* Embossed leaf sprigs */}
        <path d="M104 44 C96 32 84 30 78 38 C88 44 96 46 104 44 Z" fill="rgba(255,252,245,0.45)" />
        <path d="M176 44 C184 32 196 30 202 38 C192 44 184 46 176 44 Z" fill="rgba(255,252,245,0.45)" />
        <path d="M80 34 C70 22 58 22 52 30 C64 36 72 36 80 34 Z" fill="rgba(255,252,245,0.4)" />
        <path d="M200 34 C210 22 222 22 228 30 C216 36 208 36 200 34 Z" fill="rgba(255,252,245,0.4)" />
        <path d="M120 82 C108 78 100 84 102 94 C112 94 118 88 120 82 Z" fill="rgba(255,252,245,0.4)" />
        <path d="M160 82 C172 78 180 84 178 94 C168 94 162 88 160 82 Z" fill="rgba(255,252,245,0.4)" />
        {/* Small companion buds */}
        <circle cx="108" cy="64" r="6" fill="rgba(255,252,245,0.45)" />
        <circle cx="172" cy="64" r="6" fill="rgba(255,252,245,0.45)" />
        <circle cx="140" cy="122" r="3" fill="rgba(166, 146, 114, 0.35)" />
      </g>
    </svg>
  )
}

// Pointed scalloped Islamic Lantern Arch framing the Hero with twin warm glowing lanterns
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

      {/* Left Hanging Lantern */}
      <g className="hero-lan left">
        <line x1="68" y1="138" x2="68" y2="206" stroke="#b8924c" strokeWidth="1" strokeOpacity="0.75" />
        <ellipse cx="68" cy="236" rx="22" ry="26" fill="url(#lan-glow)" />
        <path d="M58 218 Q68 205 78 218 Z" fill="#e6cfa0" fillOpacity="0.55" stroke="#9d7837" strokeWidth="1.1" />
        <path d="M57 218 L54 230 V250 L59 258 H77 L82 250 V230 L79 218" fill="#fff6df" fillOpacity="0.6" stroke="#9d7837" strokeWidth="1.1" />
        <path d="M68 232 Q71 238 68 243 Q65 238 68 232 Z" fill="#d9a441" />
        <line x1="68" y1="258" x2="68" y2="270" stroke="#9d7837" strokeWidth="1" />
        <circle cx="68" cy="272" r="2" fill="#b8924c" />
      </g>

      {/* Right Hanging Lantern */}
      <g className="hero-lan right">
        <line x1="352" y1="138" x2="352" y2="206" stroke="#b8924c" strokeWidth="1" strokeOpacity="0.75" />
        <ellipse cx="352" cy="236" rx="22" ry="26" fill="url(#lan-glow)" />
        <path d="M342 218 Q352 205 362 218 Z" fill="#e6cfa0" fillOpacity="0.55" stroke="#9d7837" strokeWidth="1.1" />
        <path d="M341 218 L338 230 V250 L343 258 H361 L366 250 V230 L363 218" fill="#fff6df" fillOpacity="0.6" stroke="#9d7837" strokeWidth="1.1" />
        <path d="M352 232 Q355 238 352 243 Q349 238 352 232 Z" fill="#d9a441" />
        <line x1="352" y1="258" x2="352" y2="270" stroke="#9d7837" strokeWidth="1" />
        <circle cx="352" cy="272" r="2" fill="#b8924c" />
      </g>
    </svg>
  )
}
