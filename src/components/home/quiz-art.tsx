// Each item is drawn in a 100 x 100 box and stands on the bottom edge
const green = '#14532f';
const night = '#0b2619';
const pale = '#a9c9b4';
const signal = '#d8f24b';

export function BottleArt() {
  return (
    <g>
      <rect x="39" y="2" width="22" height="15" rx="4" fill={night} />
      <path d="M30 32a14 14 0 0 1 14-14h12a14 14 0 0 1 14 14v60a8 8 0 0 1-8 8H38a8 8 0 0 1-8-8z" fill={green} />
      <rect x="30" y="46" width="40" height="32" fill="#fff" />
      <path d="M40 57h20M40 67h12" stroke={pale} strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

export function PhoneArt() {
  return (
    <g>
      <rect x="25" y="4" width="50" height="96" rx="9" fill={night} />
      <rect x="30" y="14" width="40" height="72" rx="3" fill={pale} />
      <path d="m42 14 8 20-9 12 14 14-6 26" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="50" cy="93" r="3" fill={pale} />
    </g>
  );
}

export function WetBoxArt() {
  return (
    <g>
      <path d="M12 50h76l-5 50H17z" fill="#b98a5b" />
      <path d="M12 50 2 32h40l8 18zM88 50l10-18H58l-8 18z" fill="#d2a679" />
      <path d="M14 78c9-6 15 5 24 0s15-5 24 0 15 4 23 0l-2 22H17z" fill="#8a6239" />
      <path d="M28 4c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13zM68 8c4 6 6 8 6 11a6 6 0 0 1-12 0c0-3 2-5 6-11z" fill="#4f8fb0" />
    </g>
  );
}

export function TinArt() {
  return (
    <g>
      <path d="M20 26v64c0 6 13 10 30 10s30-4 30-10V26z" fill="#dfe6d9" />
      <path d="M20 40v38c0 6 13 10 30 10s30-4 30-10V40c0 6-13 10-30 10s-30-4-30-10z" fill={green} />
      <circle cx="50" cy="69" r="10" fill={signal} />
      <ellipse cx="50" cy="26" rx="30" ry="10" fill="#fff" />
      <ellipse cx="50" cy="26" rx="23" ry="6" fill={pale} />
    </g>
  );
}

export function Bin() {
  return (
    <g>
      <path d="M160 172h160l-9 103a9 9 0 0 1-9 8H178a9 9 0 0 1-9-8z" fill={green} />
      <rect x="150" y="160" width="180" height="18" rx="9" fill={night} />
      <path
        d="M222 222a22 22 0 0 1 37-6m-1-12v13h-13M258 236a22 22 0 0 1-37 6m1 12v-13h13"
        fill="none"
        stroke={signal}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}
