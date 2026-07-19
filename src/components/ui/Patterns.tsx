type Props = { className?: string; color?: string; opacity?: number };

/** 8-pointed star (Khatim) — the core Islamic geometric motif */
export function Star8({ className = "", color = "currentColor", opacity = 1 }: Props) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" opacity={opacity}>
      <path
        d="M50 5 L61 24 L80 13 L69 32 L88 43 L69 54 L80 73 L61 62 L50 81 L39 62 L20 73 L31 54 L12 43 L31 32 L20 13 L39 24 Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M50 5 L61 24 L80 13 L69 32 L88 43 L69 54 L80 73 L61 62 L50 81 L39 62 L20 73 L31 54 L12 43 L31 32 L20 13 L39 24 Z"
        fill={color}
        opacity="0.08"
      />
    </svg>
  );
}

/** Repeating 8-pointed star tessellation pattern as SVG background */
export function StarPattern({ className = "", color = "currentColor", opacity = 0.06 }: Props) {
  const id = `star-pat-${Math.random().toString(36).slice(2, 8)}`;
  return (
    <svg className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id={id} width="80" height="80" patternUnits="userSpaceOnUse" patternTransform="rotate(0)">
          <path
            d="M40 5 L48 20 L63 12 L55 27 L70 35 L55 43 L63 58 L48 50 L40 65 L32 50 L17 58 L25 43 L10 35 L25 27 L17 12 L32 20 Z"
            stroke={color}
            strokeWidth="1"
            fill="none"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} opacity={opacity} />
    </svg>
  );
}

/** Hexagonal tessellation pattern */
export function HexPattern({ className = "", color = "currentColor", opacity = 0.05 }: Props) {
  const id = `hex-pat-${Math.random().toString(36).slice(2, 8)}`;
  return (
    <svg className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id={id} width="56" height="100" patternUnits="userSpaceOnUse">
          <path
            d="M28 0 L56 16 L56 48 L28 64 L0 48 L0 16 Z M28 64 L56 80 L56 100 L28 100 M28 64 L0 80 L0 100"
            stroke={color}
            strokeWidth="0.8"
            fill="none"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} opacity={opacity} />
    </svg>
  );
}

/** Arabesque-style horizontal divider with central star */
export function ArabesqueDivider({ className = "", color = "currentColor" }: Props) {
  return (
    <svg viewBox="0 0 400 24" className={className} fill="none" preserveAspectRatio="none">
      <line x1="0" y1="12" x2="170" y2="12" stroke={color} strokeWidth="1" opacity="0.4" />
      <line x1="230" y1="12" x2="400" y2="12" stroke={color} strokeWidth="1" opacity="0.4" />
      <path
        d="M200 2 L207 9 L214 2 L221 9 L214 16 L207 9 L200 16 L193 9 L200 2 Z M200 6 L204 9 L200 12 L196 9 Z"
        stroke={color}
        strokeWidth="1"
        fill={color}
        fillOpacity="0.15"
      />
    </svg>
  );
}

/** Geometric corner ornament for framing */
export function CornerOrnament({ className = "", color = "currentColor" }: Props) {
  return (
    <svg viewBox="0 0 60 60" className={className} fill="none">
      <path d="M0 0 L60 0 L60 6 L6 6 L6 60 L0 60 Z" stroke={color} strokeWidth="1" fill={color} fillOpacity="0.1" />
      <path d="M12 12 L24 12 L24 14 L14 14 L14 24 L12 24 Z" stroke={color} strokeWidth="0.8" fill={color} fillOpacity="0.2" />
      <circle cx="18" cy="18" r="2" fill={color} opacity="0.4" />
    </svg>
  );
}
