import { Home, Office, Operator, Truck } from '@/components/home/street-art';

const leaf = '#1f6b40';
const pale = '#a9c9b4';
const signal = '#d8f24b';
const night = '#071a11';
const red = '#e5533d';

// The same street as on the home page. The truck stops in front of
// something different for every error. The road is at y 220.

// 404: there is no house at this number
function MissingHouse() {
  return (
    <g>
      <path
        d="M642 218v-84l62-52 62 52v84"
        fill="none"
        stroke={pale}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="2 14"
      />
      <path d="M704 220v-44" stroke={pale} strokeWidth="7" />
      <g transform="rotate(-4 704 154)">
        <rect x="654" y="128" width="100" height="54" rx="12" fill={signal} />
        <Code>404</Code>
      </g>
    </g>
  );
}

// 500: the truck broke down
function Breakdown() {
  return (
    <g>
      {[0, 1, 2].map((puff) => (
        <circle
          key={puff}
          cx={552 + puff * 13}
          cy={176 - puff * 24}
          r={9 + puff * 5}
          fill="#fff"
          className="smoke"
          style={{ animationDelay: `${puff * 0.5}s` }}
        />
      ))}
      <g transform="translate(-26 0)">
        <Operator />
      </g>
      <path d="M706 220v-46M776 220v-46" stroke={pale} strokeWidth="7" />
      <rect x="690" y="122" width="102" height="56" rx="12" fill={signal} />
      <g transform="translate(37 -2)">
        <Code>500</Code>
      </g>
      <rect x="690" y="188" width="102" height="14" rx="4" fill="#fff" />
      <path d="m700 202 10-14h15l-10 14zm30 0 10-14h15l-10 14zm30 0 10-14h15l-10 14z" fill={red} />
    </g>
  );
}

// 401: the barrier opens after the login
function Barrier() {
  return (
    <g>
      <rect x="706" y="104" width="92" height="116" rx="8" fill={leaf} />
      <rect x="696" y="94" width="112" height="14" rx="7" fill={pale} />
      <rect x="720" y="158" width="64" height="30" rx="5" fill={night} />
      <rect x="698" y="114" width="108" height="38" rx="9" fill={signal} />
      <g transform="translate(48 -20)">
        <Code>401</Code>
      </g>
      <g className="barrier">
        <rect x="596" y="178" width="104" height="13" rx="6.5" fill="#fff" />
        <path d="m612 191 9-13h16l-9 13zm34 0 9-13h16l-9 13z" fill={red} />
      </g>
      <rect x="684" y="170" width="18" height="50" rx="5" fill={pale} />
    </g>
  );
}

// 403: the gate is closed
function Gate() {
  return (
    <g>
      <path
        d="M646 128v92M672 128v92M698 128v92M724 128v92M750 128v92M776 128v92M630 146h162M630 204h162"
        stroke={leaf}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <rect x="612" y="104" width="20" height="116" rx="5" fill={pale} />
      <rect x="790" y="104" width="20" height="116" rx="5" fill={pale} />
      <circle cx="711" cy="112" r="34" fill={red} stroke="#fff" strokeWidth="6" />
      <rect x="690" y="105" width="42" height="14" rx="3" fill="#fff" />
      <rect x="666" y="160" width="90" height="38" rx="9" fill={signal} />
      <g transform="translate(7 26)">
        <Code>403</Code>
      </g>
    </g>
  );
}

function Code({ children }: { children: string }) {
  return (
    <text
      x="704"
      y="165"
      textAnchor="middle"
      fontSize="31"
      fontWeight="600"
      letterSpacing="-0.5"
      fill={night}
    >
      {children}
    </text>
  );
}

const scenes = { 401: Barrier, 403: Gate, 404: MissingHouse, 500: Breakdown };

export type ErrorCode = keyof typeof scenes;

export function ErrorArt({ code }: { code: ErrorCode }) {
  const Scene = scenes[code];

  return (
    <svg
      viewBox="0 50 1260 210"
      preserveAspectRatio="xMidYMax slice"
      className="h-48 w-full sm:h-64 lg:h-72"
      aria-hidden
    >
      <g transform="translate(130 0)">
        <Home />
      </g>
      <g transform="translate(640 0)">
        <Office />
      </g>
      <Scene />
      <rect x="-300" y="220" width="1860" height="40" fill={night} />
      <path d="M-300 222h1860" stroke={pale} strokeWidth="4" />
      <path
        d="M-300 250h1860"
        stroke={pale}
        strokeWidth="3"
        strokeDasharray="16 14"
        opacity="0.5"
      />
      <g transform="translate(444 0)">
        <g className="truck-arrives">
          <Truck />
        </g>
      </g>
    </svg>
  );
}
