import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Team } from "@/components/sections/Team";
import { PHASE_MS, rooms, taskSteps } from "@/data/team";

describe("Team", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("only uses agents that have a desk", () => {
    const ids = rooms.flatMap((room) => room.agents.map((agent) => agent.id));
    for (const step of taskSteps) expect(ids).toContain(step.agent);
  });

  it("shows the role of the clicked agent", () => {
    render(<Team />);
    fireEvent.click(screen.getByRole("button", { name: "Writer" }));
    expect(screen.getByText("Writes up the findings.")).toBeInTheDocument();
  });

  it("sends a letter between desks, pops Done and can be replayed", () => {
    render(<Team />);
    // Each phase schedules the next one, so advance them one at a time.
    const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));
    fireEvent.click(screen.getByRole("button", { name: "Watch how we work" }));

    taskSteps.forEach((step, index) => {
      if (index > 0) {
        expect(screen.getByTestId("envelope")).toBeInTheDocument();
        advance(PHASE_MS.flying);
      }
      expect(screen.queryByTestId("envelope")).not.toBeInTheDocument();
      expect(screen.getByText(step.text, { exact: false })).toBeInTheDocument();
      advance(PHASE_MS.working);
      expect(screen.queryByText("Done!") !== null).toBe(Boolean(step.done));
      if (index < taskSteps.length - 1) advance(PHASE_MS.done);
    });
    expect(screen.getByRole("button", { name: "Play again" })).toBeEnabled();
  });
});
