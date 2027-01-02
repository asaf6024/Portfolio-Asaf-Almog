import { useLayoutEffect, useState, type RefObject } from "react";
import { motion } from "framer-motion";

interface EnvelopeProps {
  office: RefObject<HTMLDivElement | null>;
  from: string;
  to: string;
  duration: number;
}

type Point = { x: number; y: number };

const deskCentre = (office: HTMLElement, id: string): Point | null => {
  const desk = office.querySelector(`#desk-${id}`);
  if (!desk) return null;
  const a = office.getBoundingClientRect();
  const b = desk.getBoundingClientRect();
  return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height / 2 };
};

const Letter = () => (
  <svg viewBox="0 0 48 34" className="h-9 w-12 drop-shadow-[0_0_10px_hsl(217_91%_60%)]">
    <rect x="1" y="1" width="46" height="32" rx="5" fill="#f8fafc" stroke="#3b82f6" strokeWidth="2" />
    <path d="M3 31 19 17M45 31 29 17" stroke="#93c5fd" strokeWidth="2" fill="none" />
    <path d="M3 4 24 21 45 4" stroke="#3b82f6" strokeWidth="2" fill="none" strokeLinejoin="round" />
    <circle cx="24" cy="21" r="5.5" fill="#8b5cf6" />
    <path d="m24 17.8 1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1z" fill="#fff" />
  </svg>
);

/** A letter that flies in an arc from one desk to another, leaving a trail. */
export const Envelope = ({ office, from, to, duration }: EnvelopeProps) => {
  const [path, setPath] = useState<[Point, Point] | null>(null);

  useLayoutEffect(() => {
    if (!office.current) return;
    const start = deskCentre(office.current, from);
    const end = deskCentre(office.current, to);
    if (start && end) setPath([start, end]);
  }, [office, from, to]);

  if (!path) return null;
  const [start, end] = path;
  const x = [start.x, (start.x + end.x) / 2, end.x];
  const y = [start.y, Math.min(start.y, end.y) - 70, end.y];

  return (
    <div aria-hidden="true" data-testid="envelope" className="pointer-events-none absolute inset-0 z-10">
      {/* The later items trail behind the letter. */}
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute left-0 top-0"
          initial={{ x: start.x, y: start.y, opacity: 0 }}
          animate={{ x, y, opacity: [0, 1, i === 0 ? 1 : 0] }}
          transition={{ duration: duration / 1000, delay: i * 0.06, ease: "easeInOut" }}
        >
          <div className="-translate-x-1/2 -translate-y-1/2">
            {i === 0 ? (
              <motion.div
                animate={{ rotate: [-18, 12, 0], scale: [0.6, 1.35, 0.9] }}
                transition={{ duration: duration / 1000, ease: "easeInOut" }}
              >
                <Letter />
              </motion.div>
            ) : (
              <span className="block h-2 w-2 rounded-full bg-primary" style={{ opacity: 1 - i * 0.25 }} />
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
};
