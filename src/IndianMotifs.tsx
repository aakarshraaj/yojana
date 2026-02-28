type MotifProps = {
  className?: string;
};

export function MandalaMotif({ className = '' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="120" cy="120" r="104" stroke="currentColor" strokeOpacity="0.22" />
      <circle cx="120" cy="120" r="82" stroke="currentColor" strokeOpacity="0.18" />
      <circle cx="120" cy="120" r="52" stroke="currentColor" strokeOpacity="0.2" />
      <circle cx="120" cy="120" r="20" fill="currentColor" fillOpacity="0.18" />

      {[...Array(12)].map((_, i) => {
        const angle = i * 30;
        return (
          <g key={angle} transform={`rotate(${angle} 120 120)`}>
            <ellipse
              cx="120"
              cy="42"
              rx="12"
              ry="22"
              fill="currentColor"
              fillOpacity="0.17"
            />
            <ellipse
              cx="120"
              cy="70"
              rx="8"
              ry="14"
              fill="currentColor"
              fillOpacity="0.14"
            />
          </g>
        );
      })}
    </svg>
  );
}

export function FloralBorder({ className = '' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 1200 80"
      className={className}
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 50C110 25 210 25 320 50C430 75 530 75 640 50C750 25 850 25 960 50C1045 70 1120 74 1200 60V80H0V50Z"
        fill="currentColor"
        fillOpacity="0.08"
      />
      {[...Array(24)].map((_, i) => {
        const x = 28 + i * 50;
        return (
          <g key={x} transform={`translate(${x} 38)`}>
            <circle cx="0" cy="0" r="5.5" fill="currentColor" fillOpacity="0.28" />
            <ellipse cx="0" cy="-10" rx="3" ry="6" fill="currentColor" fillOpacity="0.2" />
            <ellipse cx="0" cy="10" rx="3" ry="6" fill="currentColor" fillOpacity="0.2" />
            <ellipse cx="-10" cy="0" rx="6" ry="3" fill="currentColor" fillOpacity="0.2" />
            <ellipse cx="10" cy="0" rx="6" ry="3" fill="currentColor" fillOpacity="0.2" />
          </g>
        );
      })}
    </svg>
  );
}
