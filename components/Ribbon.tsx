export function Ribbon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`ribbon ${className}`}
      viewBox="0 0 34 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M0 0H34V52L17 40L0 52V0Z" fill="var(--wine-600)" />
      <path d="M0 0H34V52L17 40L0 52V0Z" fill="url(#ribbonSheen)" fillOpacity="0.5" />
      <path d="M2 2H32V4H2V2Z" fill="var(--gold-soft)" fillOpacity="0.6" />
      <defs>
        <linearGradient id="ribbonSheen" x1="0" y1="0" x2="34" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" stopOpacity="0.25" />
          <stop offset="0.5" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="black" stopOpacity="0.25" />
        </linearGradient>
      </defs>
    </svg>
  );
}
