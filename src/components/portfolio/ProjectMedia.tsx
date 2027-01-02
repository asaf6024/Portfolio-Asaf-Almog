import type { Project } from "@/data/projects";

interface Props {
  project: Project;
  isHovered: boolean;
  /** Videos and GIFs are mounted only after the first hover. */
  wasHovered: boolean;
}

export const ProjectMedia = ({ project, isHovered, wasHovered }: Props) => {
  return (
    <>
      {/* Static Image - always rendered */}
      <img
        src={project.image}
        alt={project.title}
        className={`w-full h-full object-cover transition-all duration-500 ${
          isHovered && project.gif && !project.video
            ? "opacity-0 scale-110"
            : "opacity-100 group-hover:scale-110"
        }`}
      />

      {/* Video - fades in on hover */}
      {wasHovered && project.video && (
        <video
          src={project.video}
          autoPlay
          loop
          muted
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* GIF - fades in on hover (if no video) */}
      {wasHovered && project.gif && !project.video && (
        <img
          src={project.gif}
          alt={`${project.title} demo`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </>
  );
};
