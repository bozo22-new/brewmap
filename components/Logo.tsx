// The BrewMap mark: a cup inside a map pin. app/icon.svg is the same drawing; change both together.
export default function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path fill="#c99d6c" d="M16 31C13.4 31 4 20.7 4 13a12 12 0 0 1 24 0c0 7.7-9.4 18-12 18z" />
      <circle cx="16" cy="13" r="9.6" fill="#4a2b17" />
      <g transform="translate(-1.8 -2.2) scale(1.12)">
        <path fill="#f1eae0" d="M10.7 8.5h7.6v5a2.8 2.8 0 0 1-2.8 2.8h-2a2.8 2.8 0 0 1-2.8-2.8z" />
        <path fill="none" stroke="#f1eae0" strokeWidth="1.3" d="M17.8 9.9H19a1.7 1.7 0 0 1 0 3.4h-1.2" />
        <path fill="none" stroke="#f1eae0" strokeWidth="1.2" strokeLinecap="round" d="M11.1 18.1h6.8" />
      </g>
    </svg>
  );
}
