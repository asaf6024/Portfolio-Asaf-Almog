import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Project } from "@/data/projects";

interface Props {
  project: Project;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ProjectDemoDialog = ({ project, open, onOpenChange }: Props) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="max-w-4xl">
      <DialogHeader>
        <DialogTitle>{project.title} - Demo</DialogTitle>
        <DialogDescription>Watch the UI flow demonstration</DialogDescription>
      </DialogHeader>
      <div className="aspect-video w-full rounded-lg overflow-hidden bg-secondary/20">
        {project.video ? (
          <video src={project.video} controls autoPlay loop className="w-full h-full object-contain" />
        ) : project.gif ? (
          <img src={project.gif} alt={`${project.title} demo`} className="w-full h-full object-contain" />
        ) : null}
      </div>
    </DialogContent>
  </Dialog>
);
