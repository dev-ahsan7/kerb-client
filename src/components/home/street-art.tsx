// One long street with five stops. Each stop is 240 wide and the road is at y 220.
// The road is a bit longer than the stops so it can run off both sides.

const leaf = '#1f6b40';
const pale = '#a9c9b4';
const signal = '#d8f24b';
const night = '#071a11';

// Stop 1: a home and the request form on a phone
export function Home() {
  return (
    <g>
      <path d="M24 122 72 80l48 42v98H24z" fill={leaf} />
      <path d="M14 126 72 74l58 52" fill="none" stroke={pale} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="40" y="136" width="24" height="24" rx="4" fill={signal} />
      <rect x="78" y="168" width="28" height="52" rx="4" fill={night} />
      <circle cx="99" cy="195" r="2.5" fill={signal} />

      <rect x="146" y="92" width="72" height="128" rx="12" fill="#fff" />
      <rect x="170" y="100" width="24" height="5" rx="2.5" fill={pale} />
      {[120, 142, 164].map((y, index) => (
        <g key={y}>
          <rect x="156" y={y} width="14" height="14" rx="4" fill={index === 2 ? '#dfe6d9' : signal} />
          <rect x="177" y={y + 4} width={index === 1 ? 22 : 30} height="6" rx="3" fill={pale} />
        </g>
      ))}
      <rect x="156" y="190" width="52" height="18" rx="9" fill="#14532f" />
    </g>
  );
}

// Stop 2: the Kerb office with an approved sign
export function Office() {
  return (
    <g>
      <rect x="290" y="88" width="104" height="132" rx="8" fill={leaf} />
      {[104, 130, 156].map((y) =>
        [304, 331, 358].map((x) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="18" height="16" rx="3" fill={x + y === 461 ? signal : night} />
        )),
      )}
      <rect x="326" y="186" width="32" height="34" rx="4" fill={night} />
      <path d="M420 220v-62" stroke={pale} strokeWidth="6" strokeLinecap="round" />
      <circle cx="420" cy="124" r="36" fill={signal} />
      <path d="m404 125 11 12 22-25" fill="none" stroke={night} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

// The operator with a bag on the scale
export function Operator() {
  return (
    <g>
      <circle cx="628" cy="136" r="12" fill="#c98f62" />
      <path d="M615 133a13 13 0 0 1 26 0h5v4h-31z" fill={signal} />
      <path d="M614 152h28a5 5 0 0 1 5 5v33h-38v-33a5 5 0 0 1 5-5z" fill={signal} />
      <path d="M609 171h38" stroke="#fff" strokeWidth="5" />
      <path d="M619 190v30M637 190v30" stroke={pale} strokeWidth="11" />
      <path d="m645 160 18 18" stroke={signal} strokeWidth="8" strokeLinecap="round" />

      <path d="M660 208c-7-22 4-32 14-34l-4-8h16l-4 8c10 2 21 12 14 34z" fill="#fff" />
      <rect x="654" y="208" width="48" height="12" rx="4" fill={pale} />
    </g>
  );
}

// Stop 3: the operator weighs the bags
export function Collection() {
  return (
    <g>
      <path d="M506 220v-88a6 6 0 0 1 6-6h76a6 6 0 0 1 6 6v88z" fill={leaf} />
      <rect x="498" y="118" width="104" height="12" rx="6" fill={pale} />
      <rect x="518" y="156" width="30" height="64" rx="4" fill={night} />
      <rect x="560" y="156" width="22" height="22" rx="4" fill={signal} />

      <Operator />
    </g>
  );
}

// Stop 4: the bill and the card
function Payment() {
  return (
    <g>
      <path d="M752 88h78v132l-13-8-13 8-13-8-13 8-13-8-13 8z" fill="#fff" />
      <text x="791" y="124" textAnchor="middle" fontSize="24" fontWeight="500" fill={night}>
        ৳250
      </text>
      <path d="M766 144h50M766 160h50M766 176h30" stroke={pale} strokeWidth="6" strokeLinecap="round" />
      <g transform="rotate(-8 876 170)">
        <rect x="822" y="134" width="108" height="72" rx="11" fill={signal} />
        <rect x="822" y="150" width="108" height="14" fill={night} />
        <rect x="834" y="180" width="34" height="8" rx="4" fill="#14532f" />
        <circle cx="910" cy="185" r="9" fill="#14532f" />
      </g>
    </g>
  );
}

// Stop 5: the recycling center with sorted bins
function RecyclingCenter() {
  return (
    <g>
      <path d="M984 220V126l36-28v28l36-28v28l36-28v28h84v94z" fill={leaf} />
      <rect x="1140" y="76" width="20" height="52" fill={leaf} />
      <rect x="1136" y="70" width="28" height="10" rx="5" fill={pale} />
      <path d="M1000 146h160" stroke={night} strokeWidth="10" strokeLinecap="round" strokeDasharray="18 22" />
      {[signal, '#fff', pale].map((color, index) => (
        <g key={color} transform={`translate(${1004 + index * 54} 0)`}>
          <rect x="3" y="178" width="36" height="42" rx="5" fill={color} />
          <rect x="0" y="170" width="42" height="9" rx="4.5" fill={color} />
          <path d="M21 190v17m-6-6 6 6 6-6" fill="none" stroke={night} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
    </g>
  );
}

export function Truck() {
  return (
    <g>
      <rect x="0" y="178" width="84" height="54" rx="8" fill="#14532f" stroke={pale} strokeWidth="3" />
      <path d="M36 191v26m14-26-13 13 13 13" fill="none" stroke={signal} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M88 192h20a8 8 0 0 1 7 4l11 18v18H88z" fill={signal} />
      <path d="M97 200h10l8 14H97z" fill={night} />
      {[24, 104].map((x) => (
        <g key={x}>
          <circle cx={x} cy="234" r="11" fill={night} stroke={pale} strokeWidth="3" />
          <circle cx={x} cy="234" r="3" fill={pale} />
        </g>
      ))}
    </g>
  );
}

export function Street() {
  return (
    <g>
      <Home />
      <Office />
      <Collection />
      <Payment />
      <RecyclingCenter />
      <rect x="-60" y="220" width="1320" height="40" fill={night} />
      <path d="M-60 222h1320" stroke={pale} strokeWidth="4" />
      <path d="M-60 250h1320" stroke={pale} strokeWidth="3" strokeDasharray="16 14" opacity="0.5" />
    </g>
  );
}
