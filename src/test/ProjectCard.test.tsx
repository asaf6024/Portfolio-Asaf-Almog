import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import type { Project } from "@/data/projects";

const project: Project = {
  title: "Demo",
  description: "A demo project",
  image: "/img/demo.jpg",
  video: "/demo.mp4",
  liveUrl: "https://example.com/",
  technologies: ["A", "B", "C", "D", "E", "F"],
  period: "2021",
  type: "personal",
};

describe("ProjectCard", () => {
  it("mounts the video only after the first hover", () => {
    const { container } = render(<ProjectCard project={project} index={0} />);
    expect(container.querySelector("video")).toBeNull();

    fireEvent.mouseEnter(screen.getByRole("img", { name: "Demo" }));
    expect(container.querySelector("video")).not.toBeNull();
  });

  it("expands the technology list", () => {
    render(<ProjectCard project={project} index={0} />);
    expect(screen.queryByText("F")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "+2" }));
    expect(screen.getByText("F")).toBeInTheDocument();
  });
});
