// De A van Addendum als dak, met een lens waar het streepje hoort.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <path d="M5 35 20 6l15 29" fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="20" cy="27.5" r="5.6" className="logo-lens" />
      <circle cx="21.8" cy="25.7" r="1.5" fill="#fff" />
    </svg>
  )
}

export function Logo() {
  return (
    <span className="logo">
      <LogoMark />
      <span>
        <strong>Addendum</strong>
        <small>Networks &amp; Security</small>
      </span>
    </span>
  )
}
