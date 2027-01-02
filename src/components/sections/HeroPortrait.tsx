import asafPhoto from '@/assets/asaf-photo.webp';

// All coordinates are in the photo's own pixel space (789x1100), so the
// handrail stays under the forearm at every screen size.
const SLOPE = 0.34;
const railY = (x: number) => 553 + SLOPE * (x - 40);

const LEFT = -140;
const RIGHT = 930;
const DEPTH = 200; // from the handrail down to the skirt
const STEP = 90;
const RISE = STEP * SLOPE;

// A staircase that starts well before LEFT, so it can scroll by one step and loop.
const stepsPath = (() => {
  let d = `M ${LEFT - 2 * STEP} ${railY(LEFT - 2 * STEP) + 95}`;
  for (let x = LEFT - 2 * STEP; x < RIGHT; x += STEP) d += ` h ${STEP} v ${RISE}`;
  return `${d} L ${RIGHT} ${railY(RIGHT) + DEPTH} L ${LEFT - 2 * STEP} ${railY(LEFT - 2 * STEP) + DEPTH} Z`;
})();

const edge = (offset: number) => `M ${LEFT} ${railY(LEFT) + offset} L ${RIGHT} ${railY(RIGHT) + offset}`;
const band = (from: number, to: number) =>
  `${edge(from)} L ${RIGHT} ${railY(RIGHT) + to} L ${LEFT} ${railY(LEFT) + to} Z`;

export const HeroPortrait = () => (
  <div className="relative h-[420px] sm:h-[500px] aspect-[789/1100]">
    <svg
      viewBox="-170 0 1130 1200"
      className="absolute top-0 left-[-21.55%] w-[143.22%] max-w-none h-[109.09%] [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]"
      aria-hidden="true"
    >
      <defs>
        <clipPath id="escalator-band">
          <path d={band(30, DEPTH)} />
        </clipPath>
        <linearGradient id="step-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="hsl(217 40% 26%)" />
          <stop offset="1" stopColor="hsl(250 45% 20%)" />
        </linearGradient>
      </defs>

      <g clipPath="url(#escalator-band)">
        <g className="escalator-steps">
          <path d={stepsPath} fill="url(#step-fill)" stroke="hsl(217 91% 65%)" strokeWidth="5" />
        </g>
      </g>

      {/* Glass balustrade and skirt */}
      <path d={band(30, DEPTH - 60)} fill="hsl(217 91% 60% / 0.10)" />
      <path d={band(DEPTH, DEPTH + 70)} fill="hsl(222 47% 12%)" />
      <path d={edge(DEPTH)} stroke="hsl(250 89% 66%)" strokeWidth="6" fill="none" />

      {/* Handrail: its top edge is where the arm rests */}
      <path d={edge(18)} stroke="hsl(222 30% 24%)" strokeWidth="38" strokeLinecap="round" fill="none" />
      <path d={edge(4)} stroke="hsl(217 91% 60%)" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path className="escalator-rail" d={edge(22)} stroke="hsl(215 30% 55% / 0.5)" strokeWidth="5" strokeDasharray="30 60" fill="none" />
    </svg>

    <img
      src={asafPhoto}
      alt="Asaf Almog - Front End Developer"
      className="relative z-10 w-full h-full object-contain [mask-image:linear-gradient(to_bottom,black_91%,transparent)]"
    />
  </div>
);
