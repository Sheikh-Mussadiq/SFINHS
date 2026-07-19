type Props = { size?: number; className?: string; light?: boolean };

export default function Logo({ size = 40, className = "", light = false }: Props) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* 8-pointed star mark */}
      <div
        className="relative grid place-items-center"
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none">
          {/* Outer 8-pointed star */}
          <path
            d="M24 2 L29 12 L39 7 L34 17 L44 22 L34 27 L39 37 L29 32 L24 42 L19 32 L9 37 L14 27 L4 22 L14 17 L9 7 L19 12 Z"
            fill={light ? "var(--accent)" : "var(--primary)"}
          />
          {/* Inner cross — medical + geometric */}
          <path
            d="M24 14 V32 M16 22 H32"
            stroke={light ? "var(--primary-dark)" : "var(--background)"}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="leading-tight">
        <p
          className={`font-heading text-lg font-medium tracking-tight ${
            light ? "text-background" : "text-text"
          }`}
        >
          SFINHS
        </p>
        <p
          className={`text-[10px] font-medium ${
            light ? "text-background/60" : "text-muted"
          }`}
        >
          Nursing & Allied Health
        </p>
      </div>
    </div>
  );
}
