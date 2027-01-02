import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { STEP_MS, Team } from "@/components/sections/Team";
import { rooms, taskSteps } from "@/data/team";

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

  it("walks the task through every step and can be replayed", () => {
    render(<Team />);
    fireEvent.click(screen.getByRole("button", { name: "Give the team a task" }));

    taskSteps.forEach((step, index) => {
      if (index > 0) act(() => vi.advanceTimersByTime(STEP_MS));
      expect(screen.getByText(step.text, { exact: false })).toBeInTheDocument();
    });
    expect(screen.getByRole("button", { name: "Play again" })).toBeEnabled();
  });
});
