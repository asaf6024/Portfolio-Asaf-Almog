import { GitCommitHorizontal } from 'lucide-react';
import asafPhoto from '@/assets/asaf-photo.webp';
import { commits } from '@/data/commits';

// A glass elevator going up. Coordinates are in the photo's own pixel space
// (789x1100) with a margin around it for the cabin, so the handrail stays under
// the forearm at every screen size.
const X = -110;
const Y = -110;
const W = 1010;
const H = 1210;
const FLOOR = 300;
// Must match the duration of .elevator-years and .elevator-commit in index.css.
const SECONDS_PER_YEAR = 2.4;
const WINDOWS = [-80, 40, 160, 280, 400, 520, 640, 760];

export const HeroPortrait = () => (
  <div className="relative aspect-[1010/1210] w-[clamp(220px,calc((100svh-18.5rem)*0.835),min(367px,calc(100vw-2rem)))] sm:w-[clamp(220px,calc((100svh-20.5rem)*0.835),450px)] lg:w-[450px] max-[359px]:w-[clamp(220px,calc((100svh-20rem)*0.835),calc(100vw-2rem))]">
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
            {commits.map(({ year }, i) => (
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

    <ul aria-label="Career commits">
      {commits.map(({ year, type, message }, i) => (
        <li
          key={year}
          className={`elevator-commit absolute w-[37%] flex gap-1 rounded-lg border border-primary/50 bg-background/90 p-1.5 sm:p-2 font-display text-[10px] sm:text-xs leading-snug shadow-card ${
            i % 2 === 0 ? 'left-[2%] top-[13%]' : 'right-[2%] top-[19%]'
          }`}
          // A negative delay puts every commit in step with the year counter from the start.
          style={{ animationDelay: `${(i - commits.length) * SECONDS_PER_YEAR}s` }}
        >
          <GitCommitHorizontal className="w-4 h-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            <span className="text-primary">{type}:</span> <span className="text-foreground">{message}</span>
            <span className="sr-only"> ({year})</span>
          </span>
        </li>
      ))}
    </ul>
  </div>
);
