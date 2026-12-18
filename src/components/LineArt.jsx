// Clean minimalist single-stroke architectural icons.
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

const ICONS = {
  arch: (
    <>
      <P d="M10 42 V20 Q24 4 38 20 V42 M6 42 H42" />
      <P d="M24 34 L28 28 L24 22 L20 28 Z" className="accent" />
    </>
  ),
  rings: (
    <>
      <P d="M19 29 m-10 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0" />
      <P d="M30 29 m-10 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0" />
      <P d="M27 15 L30 11 L33 15 L30 19 Z" className="accent" />
    </>
  ),
  moon: (
    <>
      <P d="M26 9 A16 16 0 1 0 40 32 A12 12 0 1 1 26 9 Z" />
      <P d="M37 11 l1.3 3 3 1.3 -3 1.3 -1.3 3 -1.3 -3 -3 -1.3 3 -1.3z" className="accent" />
    </>
  ),
}

export function ProgramIcon({ name, className = '' }) {
  return (
    <svg className={`line-art ${className}`} viewBox="0 0 48 48" aria-hidden="true">
      {ICONS[name] ?? ICONS.arch}
    </svg>
  )
}

export function ArrowIcon({ className = '' }) {
  return (
    <svg className={`ui-icon ${className}`} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M12.5 5.5L8 10l4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function MapPinIcon({ className = '' }) {
  return (
    <svg className={`ui-icon ${className}`} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 17.5s5.5-4.7 5.5-9.2a5.5 5.5 0 1 0-11 0c0 4.5 5.5 9.2 5.5 9.2Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="10" cy="8.3" r="2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}
