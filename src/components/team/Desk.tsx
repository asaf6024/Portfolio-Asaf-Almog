import { motion } from "framer-motion";
import type { Agent } from "@/data/team";

interface DeskProps {
  agent: Agent;
  active: boolean;
  selected: boolean;
  bubble?: string;
  onSelect: () => void;
}

export const Desk = ({ agent, active, selected, bubble, onSelect }: DeskProps) => (
  <button
    type="button"
    id={`desk-${agent.id}`}
    onClick={onSelect}
    aria-pressed={selected}
    className={`relative flex flex-col items-center rounded-lg border px-1 pt-7 pb-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
      active
        ? "border-primary bg-primary/10"
        : selected
          ? "border-primary/60 bg-secondary/40"
          : "border-transparent hover:bg-secondary/40"
    }`}
  >
    {bubble && (
      <motion.span
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        aria-hidden="true"
        className="absolute top-1 z-10 whitespace-nowrap rounded-md bg-foreground px-2 py-0.5 text-[11px] font-display text-background"
      >
        {bubble}
      </motion.span>
    )}
    <svg viewBox="0 0 80 64" className="w-20 h-16" aria-hidden="true">
      {/* chair and body */}
      <rect x="26" y="20" width="28" height="30" rx="8" fill="hsl(217 33% 24%)" />
      <g className={active ? "agent-busy" : undefined}>
        <rect x="29" y="24" width="22" height="20" rx="8" fill={agent.color} />
        <circle cx="40" cy="16" r="10" fill="#f2c9a5" />
        <path d="M30 15a10 10 0 0 1 20 0c-4-3-6-5-9-4s-6 4-11 4z" fill="#3b2a20" />
        <circle cx="36.5" cy="17" r="1.3" fill="#1f2937" />
        <circle cx="43.5" cy="17" r="1.3" fill="#1f2937" />
      </g>
      {/* desk and screen */}
      <rect x="6" y="40" width="68" height="7" rx="2" fill="#b7814f" />
      <rect x="10" y="47" width="4" height="15" fill="#8a5d36" />
      <rect x="66" y="47" width="4" height="15" fill="#8a5d36" />
      <rect x="50" y="26" width="22" height="14" rx="2" fill="#111827" />
      <rect x="52" y="28" width="18" height="10" rx="1" fill={active ? "#60a5fa" : "#334155"} />
      <rect x="59" y="40" width="4" height="2" fill="#111827" />
    </svg>
    {active && (
      <motion.span
        layoutId="team-task"
        aria-hidden="true"
        className="absolute left-1 top-8 text-lg"
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
      >
        📨
      </motion.span>
    )}
    <span className="mt-1 text-xs font-display text-foreground">{agent.name}</span>
  </button>
);
