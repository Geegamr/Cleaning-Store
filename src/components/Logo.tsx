export function Logo() {
  return (
    <svg
      className="brand__mark"
      viewBox="0 0 24 24"
      width={26}
      height={26}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 2.2v2.6M12 19.2v2.6M2.2 12h2.6M19.2 12h2.6M5.1 5.1l1.85 1.85M17.05 17.05l1.85 1.85M18.9 5.1l-1.85 1.85M6.95 17.05 5.1 18.9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="3.2" fill="currentColor" />
    </svg>
  );
}
