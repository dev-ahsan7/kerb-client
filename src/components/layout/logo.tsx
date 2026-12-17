import Link from 'next/link';

// A "K" made of a kerb line and two roads
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
        <rect width="32" height="32" rx="9" fill={light ? '#d8f24b' : '#14532f'} />
        <path
          d="M9 7.5v17M9 16.5c6.2 0 11-3.4 11.8-9M9 16.5c6.2 0 12 2.8 13.5 8"
          fill="none"
          stroke={light ? '#0b2619' : '#d8f24b'}
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`text-xl font-semibold tracking-[-0.04em] ${light ? 'text-white' : 'text-foreground'}`}
      >
        Kerb
      </span>
    </Link>
  );
}
