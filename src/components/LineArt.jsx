// Single-stroke warm-gold line illustrations & clean UI icons.
const P = (props) => <path pathLength="1" {...props} />

export function Rings({ className = '' }) {
  return (
    <svg className={`line-art ${className}`} viewBox="0 0 120 76" aria-hidden="true">
      <P d="M48 48 m-20 0 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0" />
      <P d="M72 48 m-20 0 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0" />
      <P d="M67 23 L72 16 L77 23 L72 29 Z" className="accent" />
    </svg>
  )
}

// Clean minimalist pitched-roof house / villa illustration for Diva Hall
export function WeddingHall({ className = '' }) {
  return (
    <svg className={`line-art ${className}`} viewBox="0 0 200 124" aria-hidden="true">
      {/* Ground line & front step */}
      <P d="M14 114 H186 M78 114 V108 H122 V114" />
      {/* House walls */}
      <P d="M42 114 V60 H158 V114" />
      {/* Pitched gable roof with clean eaves */}
      <P d="M26 62 L100 20 L174 62" />
      {/* Arched front double door */}
      <P d="M86 108 V78 Q100 66 114 78 V108 M100 72 V108" />
      {/* Symmetrical left & right windows */}
      <P d="M54 74 H72 V96 H54 Z M128 74 H146 V96 H128 Z" />
      {/* Gold gable circular window & warm porch lights */}
      <P d="M93 47 A7 7 0 1 0 107 47 A7 7 0 1 0 93 47" className="accent" />
      <P d="M79 80 V87 M121 80 V87" className="accent" />
    </svg>
  )
}

// Airy golden-arched timeline illustrations inspired by Mithaq lantern-arch
export function TimelineIllus({ name, className = '' }) {
  return (
    <svg className={`line-art tl-illus ${className}`} viewBox="0 0 140 128" aria-hidden="true">
      {/* Soft pointed Islamic arch frame behind each event emblem */}
      <P d="M24 116 V56 C24 30 48 20 70 10 C92 20 116 30 116 56 V116" />
      <P d="M32 116 V58 C32 36 52 27 70 19 C88 27 108 36 108 58 V116" className="accent" />
      <P d="M16 116 H124" />

      {name === 'arch' && (
        <>
          {/* Open welcoming double doors inside the arch */}
          <P d="M46 116 V64 Q70 46 94 64 V116" className="accent" />
          <P d="M46 64 L58 72 V116 M94 64 L82 72 V116" />
          <P d="M70 40 L74 45 L70 50 L66 45 Z" className="accent" />
        </>
      )}

      {name === 'rings' && (
        <>
          {/* Intertwined Nikah rings & diamond inside the arch */}
          <P d="M60 76 m-17 0 a17 17 0 1 0 34 0 a17 17 0 1 0 -34 0" />
          <P d="M80 76 m-17 0 a17 17 0 1 0 34 0 a17 17 0 1 0 -34 0" />
          <P d="M75 52 L80 45 L85 52 L80 58 Z" className="accent" />
          <P d="M80 35 V40 M71 40 L74 43 M89 40 L86 43" className="accent" />
        </>
      )}

      {name === 'moon' && (
        <>
          {/* Waxing crescent moon & warm lantern for evening blessing */}
          <P d="M72 44 A22 22 0 1 0 92 78 A17 17 0 1 1 72 44 Z" className="accent" />
          <P d="M86 46 l2 4.5 4.5 2 -4.5 2 -2 4.5 -2 -4.5 -4.5 -2 4.5 -2 Z" className="accent" />
          <P d="M52 104 H88 M58 96 Q70 88 82 96" />
        </>
      )}
    </svg>
  )
}

export function CalendarPlusIcon({ className = '' }) {
  return (
    <svg className={`ui-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4M12 12.5v5M9.5 15h5" />
    </svg>
  )
}

export function MapPinFilledIcon({ className = '' }) {
  return (
    <svg className={`ui-icon ${className}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.5a7 7 0 0 0-7 7c0 5.1 6 11.3 6.3 11.6a1 1 0 0 0 1.4 0C13 20.8 19 14.6 19 9.5a7 7 0 0 0-7-7zm0 9.6a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2z" />
    </svg>
  )
}
