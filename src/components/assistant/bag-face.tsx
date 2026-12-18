// Our assistant is a waste bag with a face. It hops while it thinks
export function BagFace({ className, thinking }: { className?: string; thinking?: boolean }) {
  return (
    <svg
      viewBox="96 4 128 130"
      className={`${className} ${thinking ? 'bag-thinks' : ''}`}
      aria-hidden
    >
      <path
        d="M112 130c-20-62 12-88 40-94l-11-24h38l-11 24c28 6 60 32 40 94z"
        fill="#d8f24b"
        stroke="#0b2619"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path d="M145 38h30" stroke="#0b2619" strokeWidth="6" strokeLinecap="round" />
      <g className="bag-eyes" fill="#0b2619">
        <circle cx="142" cy="78" r="8" />
        <circle cx="178" cy="78" r="8" />
      </g>
      <path
        d="M147 98c7 8 19 8 26 0"
        fill="none"
        stroke="#0b2619"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}
