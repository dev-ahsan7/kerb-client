import { BottleArt, TinArt } from '@/components/home/quiz-art';
import { Home, Truck } from '@/components/home/street-art';

const green = '#14532f';
const night = '#0b2619';
const pale = '#a9c9b4';
const signal = '#d8f24b';

// The truck arrives at a house
export function DoorArt() {
  return (
    <svg viewBox="-100 50 600 210" preserveAspectRatio="xMidYMax slice" className="size-full" aria-hidden>
      <rect x="-400" y="220" width="1200" height="40" fill="#071a11" />
      <path d="M-400 222H800" stroke={pale} strokeWidth="4" />
      <path d="M-400 250H800" stroke={pale} strokeWidth="3" strokeDasharray="16 14" opacity="0.5" />
      <Home />
      <g transform="translate(250 0)">
        <Truck />
      </g>
    </svg>
  );
}

// A bag on the scale
export function ScaleArt() {
  return (
    <svg viewBox="0 0 320 200" className="size-full" aria-hidden>
      <path d="M112 130c-20-62 12-88 40-94l-11-24h38l-11 24c28 6 60 32 40 94z" fill="#fff" />
      <rect x="62" y="128" width="196" height="14" rx="7" fill={night} />
      <path d="M82 142h156l12 58H70z" fill={green} />
      <rect x="112" y="155" width="96" height="32" rx="8" fill={night} />
      <text x="160" y="178" textAnchor="middle" fontSize="19" fontWeight="500" fill={signal}>
        10.0 kg
      </text>
    </svg>
  );
}

// Every type goes into its own bin
export function SortArt() {
  const bins = [green, signal, pale];

  return (
    <svg viewBox="0 0 320 200" className="size-full" aria-hidden>
      <g transform="translate(38 14) rotate(-12 34 60) scale(0.78)">
        <BottleArt />
      </g>
      <g transform="rotate(9 160 60)">
        <path d="M130 12h44l16 16v84h-60z" fill="#e8eee2" />
        <path d="M174 12v16h16z" fill={pale} />
        <path d="M142 44h36M142 58h36M142 72h24" stroke={pale} strokeWidth="5" strokeLinecap="round" />
      </g>
      <g transform="translate(218 30) rotate(10 34 40) scale(0.7)">
        <TinArt />
      </g>
      {bins.map((color, index) => (
        <g key={color} transform={`translate(${26 + index * 92} 0)`}>
          <path d="M6 106h72l-5 94H11z" fill={color} />
          <rect x="0" y="96" width="84" height="14" rx="7" fill={night} />
          <path
            d="M42 134v34m-13-13 13 13 13-13"
            fill="none"
            stroke={index === 0 ? signal : night}
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </svg>
  );
}

// The recycling report with the recycled share
export function ReportArt() {
  return (
    <svg viewBox="0 0 480 200" preserveAspectRatio="xMidYMax slice" className="size-full" aria-hidden>
      <rect x="112" y="50" width="256" height="220" rx="16" fill="#1f6b40" transform="rotate(-6 240 140)" />
      <rect x="112" y="40" width="256" height="220" rx="16" fill="#fff" />
      <rect x="134" y="60" width="96" height="9" rx="4.5" fill={night} />
      <rect x="134" y="77" width="60" height="7" rx="3.5" fill={pale} />

      <circle cx="180" cy="144" r="34" fill="none" stroke={signal} strokeWidth="15" />
      <circle
        cx="180"
        cy="144"
        r="34"
        fill="none"
        stroke={green}
        strokeWidth="15"
        pathLength="100"
        strokeDasharray="85 100"
        transform="rotate(-90 180 144)"
      />
      <text x="180" y="151" textAnchor="middle" fontSize="19" fontWeight="500" fill={night}>
        85%
      </text>

      {[118, 144, 170].map((y, index) => (
        <g key={y}>
          <rect x="250" y={y - 6} width="12" height="12" rx="4" fill={index === 2 ? signal : green} />
          <rect x="272" y={y - 4} width={[70, 54, 34][index]} height="8" rx="4" fill="#dfe6d9" />
        </g>
      ))}
      <circle cx="368" cy="50" r="23" fill={signal} />
      <path d="m357 51 8 8 15-17" fill="none" stroke={night} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
