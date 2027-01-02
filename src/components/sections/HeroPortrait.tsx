import asafPhoto from '@/assets/asaf-photo.webp';

// A glass elevator going up. Coordinates are in the photo's own pixel space
// (789x1100) with a margin around it for the cabin, so the handrail stays under
// the forearm at every screen size.
const X = -110;
const Y = -110;
const W = 1010;
const H = 1210;
const FLOOR = 300;
const YEARS = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027];
const WINDOWS = [-80, 40, 160, 280, 400, 520, 640, 760];

export const HeroPortrait = () => (
  <div className="relative h-[440px] sm:h-[540px] aspect-[1010/1210]">
    <svg viewBox={`${X} ${Y} ${W} ${H}`} className="absolute inset-0 w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="shaft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="hsl(230 45% 17%)" />
          <stop offset="1" stopColor="hsl(222 47% 8%)" />
        </linearGradient>
        <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="hsl(210 25% 88%)" />
          <stop offset="0.5" stopColor="hsl(212 14% 55%)" />
          <stop offset="1" stopColor="hsl(215 16% 30%)" />
        </linearGradient>
        <clipPath id="cabin">
          <rect x={X} y={Y} width={W} height={H} rx="48" />
        </clipPath>
        <clipPath id="year-window">
          <rect x="590" y="-82" width="250" height="70" />
        </clipPath>
      </defs>

      <g clipPath="url(#cabin)">
        <rect x={X} y={Y} width={W} height={H} fill="url(#shaft)" />

        {/* The building outside moves down, so the cabin reads as going up */}
        <g className="elevator-floors">
          {[-2, -1, 0, 1, 2, 3].map((floor) => (
            <g key={floor} transform={`translate(0 ${floor * FLOOR})`}>
              {WINDOWS.map((x, i) => (
                <rect key={x} x={x} y="60" width="80" height="170" rx="8" fill={i % 3 === 1 ? 'hsl(45 90% 65% / 0.22)' : 'hsl(217 91% 70% / 0.10)'} />
              ))}
              <rect x={X} y="262" width={W} height="26" fill="hsl(217 50% 45% / 0.35)" />
            </g>
          ))}
        </g>

        {/* Glass wall, mullions and handrail */}
        {[-20, 395, 800].map((x) => (
          <rect key={x} x={x} y={Y} width="14" height={H} fill="hsl(212 14% 55% / 0.45)" />
        ))}
        <rect x={X} y="575" width={W} height="525" fill="hsl(217 60% 60% / 0.08)" />
        <rect x={X} y="563" width={W} height="42" fill="url(#steel)" />

        {/* Floor indicator */}
        <rect x="560" y="-90" width="300" height="86" rx="18" fill="hsl(222 47% 5%)" stroke="hsl(217 91% 60%)" strokeWidth="3" />
        <path className="elevator-arrow" d="M 600 -32 l 24 -34 l 24 34 z" fill="hsl(217 91% 60%)" />
        <g clipPath="url(#year-window)">
          <g className="elevator-years">
            {YEARS.map((year, i) => (
              <text key={year} x="750" y={-29 + i * 70} textAnchor="middle" fontSize="54" className="font-display" fill="hsl(210 40% 98%)">
                {year}
              </text>
            ))}
          </g>
        </g>
      </g>

      <rect x={X + 3} y={Y + 3} width={W - 6} height={H - 6} rx="45" fill="none" stroke="hsl(212 14% 55%)" strokeWidth="7" />
    </svg>

    <img
      src={asafPhoto}
      alt="Asaf Almog - Front End Developer"
      className="absolute left-[10.89%] top-[9.09%] w-[78.12%] h-[90.91%] object-contain"
    />
  </div>
);
