import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Desk } from "@/components/team/Desk";
import { Envelope } from "@/components/team/Envelope";
import { PHASE_MS, rooms, taskSteps, tools, type AgentId } from "@/data/team";

type Phase = keyof typeof PHASE_MS;

const agents = rooms.flatMap((room) => room.agents);

export const Team = () => {
  // null means the demo is not running.
  const [step, setStep] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>("working");
  const office = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<AgentId>("dex");

  const current = step === null ? null : taskSteps[step];
  const finished = step === taskSteps.length - 1 && phase === "done";
  const running = step !== null && !finished;
  const selected = agents.find((agent) => agent.id === selectedId)!;

  useEffect(() => {
    if (step === null || finished) return;
    const timer = setTimeout(() => {
      if (phase === "flying") setPhase("working");
      else if (phase === "working") setPhase("done");
      else {
        setStep(step + 1);
        setPhase("flying");
      }
    }, PHASE_MS[phase]);
    return () => clearTimeout(timer);
  }, [step, phase, finished]);

  const start = () => {
    setStep(0);
    // The first step starts with me, so there is no letter to wait for.
    setPhase("working");
  };

  // On small screens the active desk can be off screen or behind the status panel.
  const activeAgent = current?.agent;
  useEffect(() => {
    if (!activeAgent) return;
    const desk = document.getElementById(`desk-${activeAgent}`);
    if (!desk) return;
    const { top, bottom } = desk.getBoundingClientRect();
    if (top < 100 || bottom > window.innerHeight - 180) {
      desk.scrollIntoView?.({ block: "center", behavior: "smooth" });
    }
  }, [activeAgent]);

  return (
    <section id="team" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            My <span className="gradient-text">Team</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            I run my own team of AI agents. Watch a task travel through the office, or click an agent to meet them.
          </p>
        </motion.div>

        <MotionConfig reducedMotion="user">
          <div className="max-w-4xl mx-auto">
            <div ref={office} className="relative">
              {step !== null && step > 0 && phase === "flying" && (
                <Envelope
                  key={step}
                  office={office}
                  from={taskSteps[step - 1].agent}
                  to={taskSteps[step].agent}
                  duration={PHASE_MS.flying}
                />
              )}
              <div className="grid gap-4 md:grid-cols-2">
                {rooms.map((room) => (
                  <div key={room.name} className="office-floor rounded-xl border border-border p-3">
                    <h3 className="mb-2 text-xs font-display uppercase tracking-widest text-muted-foreground">
                      {room.name}
                    </h3>
                    <div className="grid grid-cols-2 min-[420px]:grid-cols-3 gap-1">
                      {room.agents.map((agent) => (
                        <Desk
                          key={agent.id}
                          agent={agent}
                          active={current?.agent === agent.id}
                          selected={step === null && selectedId === agent.id}
                          bubble={
                            current?.agent === agent.id && phase !== "flying"
                              ? phase === "done" && current.done
                                ? "Done!"
                                : current.bubble
                              : undefined
                          }
                          done={phase === "done" && current?.done}
                          onSelect={() => {
                            setStep(null);
                            setSelectedId(agent.id);
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stays at the bottom of the screen while the office is in view. */}
            <div className="sticky bottom-3 z-20 mt-4 flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border border-border bg-card/95 backdrop-blur p-4">
              <p aria-live="polite" className="flex-1 min-h-10 text-sm text-muted-foreground">
                {current ? (
                  <>
                    <span className="font-display text-primary">
                      {step! + 1}/{taskSteps.length}
                    </span>{" "}
                    {current.text}
                  </>
                ) : (
                  <>
                    <span className="font-display text-foreground">{selected.name}</span>
                    {" · "}
                    <span className="font-display text-primary">{selected.model}</span>
                    <br />
                    <span>{selected.role}</span>
                  </>
                )}
              </p>
              <Button variant="hero" onClick={start} disabled={running} className="gap-2">
                {finished ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {finished ? "Play again" : "Watch how we work"}
              </Button>
            </div>
          </div>
        </MotionConfig>

        <div className="max-w-4xl mx-auto mt-16">
          <h3 className="text-2xl font-bold font-display text-center mb-6">
            AI <span className="gradient-text">Toolbox</span>
          </h3>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => (
              <li key={tool.name} className="card-gradient rounded-xl border border-border p-4">
                <p className="font-display text-sm text-foreground mb-1">{tool.name}</p>
                <p className="text-sm text-muted-foreground">{tool.use}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
