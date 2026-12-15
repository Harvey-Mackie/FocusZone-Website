function Branch({ transform, color }) {
  return (
    <g transform={transform} fill={color}>
      <path
        d="M0 0Q-26 -144 59 -302"
        stroke={color}
        strokeWidth="3"
        fill="none"
      />
      {[
        [-4, -40, -51],
        [-3, -66, 54],
        [2, -106, -47],
        [9, -136, 62],
        [17, -170, -36],
        [28, -204, 54],
        [41, -235, -23],
        [55, -288, 29],
      ].map(([x, y, r], i) => (
        <g
          key={i}
          transform={`translate(${x} ${y}) rotate(${r}) scale(${1 - i * 0.047})`}
        >
          <path d="M0 0Q-50 -42 -9 -109Q32 -46 0 0" />
          <path
            d="M0 0Q-9 -50 -9 -90"
            stroke="#fff"
            opacity=".28"
            fill="none"
            strokeWidth="1.4"
          />
        </g>
      ))}
    </g>
  );
}
export default function Landscape() {
  return (
    <svg
      className="land"
      aria-hidden="true"
      viewBox="0 0 1440 740"
      preserveAspectRatio="none"
    >
      <defs>
        <filter id="paper">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".55"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
      </defs>
      <circle cx="1170" cy="265" r="172" fill="#ffbb86" />
      <path
        fill="#d9dfbd"
        d="M0 617Q248 545 499 577C810 621 914 303 1160 390Q1330 433 1440 305V740H0Z"
      />
      <path
        fill="#acc9a3"
        d="M0 568C330 598 405 720 685 579S1044 531 1440 389V740H0Z"
      />
      <path
        fill="#78a58a"
        d="M0 699Q327 609 555 669C906 748 1089 421 1440 511V740H0Z"
      />
      <path
        fill="#487d63"
        d="M0 606Q157 718 468 707C860 670 1118 748 1440 537V740H0Z"
      />
      <Branch
        transform="translate(1355 735) rotate(-17) scale(1.26)"
        color="#255841"
      />
      <Branch
        transform="translate(1410 766) rotate(27) scale(1.14)"
        color="#173f34"
      />
      <Branch
        transform="translate(1292 795) rotate(-54) scale(.85)"
        color="#a2bc84"
      />
      <Branch
        transform="translate(42 764) rotate(8) scale(.65)"
        color="#224f3e"
      />
      <Branch
        transform="translate(95 765) rotate(53) scale(.49)"
        color="#d5dd9e"
      />
      <g fill="none" stroke="#355a49" strokeWidth="2.3" strokeLinecap="round">
        <path d="M1225 117q12 -2 18 8q2 -12 16 -15M1270 91q8 0 12 6q4 -9 12 -10M1198 146q7 0 11 5q3 -7 10 -9" />
      </g>
      <rect
        width="100%"
        height="100%"
        filter="url(#paper)"
        opacity=".10"
        style={{ mixBlendMode: 'multiply' }}
      />
    </svg>
  );
}
