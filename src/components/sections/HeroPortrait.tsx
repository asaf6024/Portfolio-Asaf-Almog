import asafPhoto from '@/assets/asaf-photo.webp';

// All coordinates are in the photo's own pixel space (789x1100), so the
// handrail stays under the forearm at every screen size.
const SLOPE = 0.34;
const railY = (x: number) => 553 + SLOPE * (x - 40);

const LEFT = -170;
const RIGHT = 960;
const STEP = 110;
const RISE = STEP * SLOPE;
const VIEW_BOX = '-170 0 1130 1200';
const SVG_CLASS =
  'absolute top-0 left-[-21.55%] w-[143.22%] max-w-none h-[109.09%] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]';

const edge = (offset: number) => `M ${LEFT} ${railY(LEFT) + offset} L ${RIGHT} ${railY(RIGHT) + offset}`;
const band = (from: number, to: number) =>
  `${edge(from)} L ${RIGHT} ${railY(RIGHT) + to} L ${LEFT} ${railY(LEFT) + to} Z`;

// Starts one step early and ends one step late, so it can scroll by a step and loop.
const stepStarts = Array.from(
  { length: Math.ceil((RIGHT - LEFT) / STEP) + 4 },
  (_, i) => LEFT - 2 * STEP + i * STEP,
);

export const HeroPortrait = () => (
  <div className="relative h-[420px] sm:h-[500px] aspect-[789/1100]">
    {/* Behind the person: the far balustrade and the steps */}
    <svg viewBox={VIEW_BOX} className={SVG_CLASS} aria-hidden="true">
      <defs>
        <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="hsl(200 80% 80%)" stopOpacity="0.22" />
          <stop offset="1" stopColor="hsl(210 80% 70%)" stopOpacity="0.07" />
        </linearGradient>
        <clipPath id="step-area">
          <path d={band(150, 520)} />
        </clipPath>
      </defs>

      {/* Glass panels with their seams */}
      <path d={band(20, 260)} fill="url(#glass)" />
      {[-60, 230, 520, 810].map((x) => (
        <path key={x} d={`M ${x} ${railY(x) + 20} v 240`} stroke="hsl(200 60% 85% / 0.35)" strokeWidth="3" />
      ))}
      <path d={`M 590 ${railY(590) + 60} l 90 160`} stroke="white" strokeOpacity="0.1" strokeWidth="26" />

      {/* Grooved metal steps with yellow safety edges */}
      <g clipPath="url(#step-area)">
        <g className="escalator-steps">
          {stepStarts.map((x) => {
            const top = railY(x) + 235;
            return (
              <g key={x}>
                <path d={`M ${x} ${top} h ${STEP} V ${top + 320} h ${-STEP} Z`} fill="hsl(215 10% 34%)" />
                {Array.from({ length: 9 }, (_, i) => (
                  <path key={i} d={`M ${x + 8 + i * 12} ${top + 10} v 300`} stroke="hsl(215 12% 22%)" strokeWidth="4" />
                ))}
                <path d={`M ${x} ${top} h ${STEP}`} stroke="hsl(45 95% 55%)" strokeWidth="9" />
                <path d={`M ${x + STEP} ${top} v ${RISE}`} stroke="hsl(215 15% 70%)" strokeWidth="5" />
              </g>
            );
          })}
        </g>
      </g>

      {/* Metal trim and the black rubber handrail the arm rests on */}
      <path d={edge(34)} stroke="hsl(210 15% 72%)" strokeWidth="12" fill="none" />
      <path d={edge(17)} stroke="hsl(220 10% 9%)" strokeWidth="34" strokeLinecap="round" fill="none" />
      <path d={edge(5)} stroke="hsl(210 20% 75% / 0.55)" strokeWidth="4" fill="none" />
      <path className="escalator-rail" d={edge(18)} stroke="hsl(210 15% 55% / 0.35)" strokeWidth="6" strokeDasharray="4 86" fill="none" />
    </svg>

    <img src={asafPhoto} alt="Asaf Almog - Front End Developer" className="relative z-10 w-full h-full object-contain" />

    {/* In front of the person: the near side of the escalator hides the legs */}
    <svg viewBox={VIEW_BOX} className={`${SVG_CLASS} z-20 pointer-events-none`} aria-hidden="true">
      <defs>
        <linearGradient id="steel" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="hsl(212 14% 62%)" />
          <stop offset="0.4" stopColor="hsl(214 14% 38%)" />
          <stop offset="1" stopColor="hsl(222 30% 10%)" />
        </linearGradient>
      </defs>
      <path d={band(350, 540)} fill="url(#steel)" />
      <path d={edge(350)} stroke="hsl(210 25% 85%)" strokeWidth="7" fill="none" />
      <path d={edge(380)} stroke="hsl(217 91% 60%)" strokeWidth="5" fill="none" />
    </svg>
  </div>
);
