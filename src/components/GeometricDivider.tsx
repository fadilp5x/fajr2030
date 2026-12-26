interface GeometricDividerProps {
  color?: string;
  className?: string;
}

export function GeometricDivider({
  color = '#D4AF37',
  className = '',
}: GeometricDividerProps) {
  return (
    <div
      className={`flex items-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span
        className="h-px w-12 sm:w-20 opacity-50"
        style={{ backgroundColor: color }}
      />
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 opacity-90"
      >
        {/* Minimalist Islamic eight-point geometric star */}
        <rect
          x="5"
          y="5"
          width="14"
          height="14"
          stroke={color}
          strokeWidth="1.4"
        />
        <rect
          x="5"
          y="5"
          width="14"
          height="14"
          transform="rotate(45 12 12)"
          stroke={color}
          strokeWidth="1.4"
        />
        <circle cx="12" cy="12" r="2.2" fill={color} />
      </svg>
      <span
        className="h-px w-12 sm:w-20 opacity-50"
        style={{ backgroundColor: color }}
      />
    </div>
  );
}
