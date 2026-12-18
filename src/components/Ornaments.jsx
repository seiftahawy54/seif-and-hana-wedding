// Minimalist contemporary Islamic geometric marks:
// Crisp hairline 8-point Rub el Hizb star, architectural arch aperture, and minimal crescent mark.

export function GeoStar({ className = '', size = 28 }) {
  return (
    <svg
      className={`geo-star ${className}`}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden="true"
    >
      <rect
        x="9"
        y="9"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <rect
        x="9"
        y="9"
        width="22"
        height="22"
        transform="rotate(45 20 20)"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="20" cy="20" r="2.2" fill="currentColor" />
    </svg>
  )
}

export function MinimalArch({ className = '' }) {
  return (
    <svg className={`minimal-arch ${className}`} viewBox="0 0 320 420" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M12 408 V160 C12 72 86 24 160 12 C234 24 308 72 308 160 V408 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M22 398 V164 C22 84 91 38 160 26 C229 38 298 84 298 164 V398 Z"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="0.8"
      />
    </svg>
  )
}

export function CrescentMark({ className = '' }) {
  return (
    <svg className={`crescent-mark ${className}`} viewBox="0 0 48 48" aria-hidden="true">
      <path
        d="M27 8 A16 16 0 1 0 39 32 A12.5 12.5 0 1 1 27 8 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <polygon points="34,11 35.6,14.8 39.4,16.4 35.6,18 34,21.8 32.4,18 28.6,16.4 32.4,14.8" fill="currentColor" />
    </svg>
  )
}
