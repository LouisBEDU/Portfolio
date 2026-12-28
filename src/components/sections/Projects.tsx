import {
  FEATURED_PROJECT,
  LIVE_PROJECTS,
  SCHOOL_PROJECTS,
} from "../../data/projects";
import ProjectCard from "../ui/ProjectCard";
import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";

export default function Projects() {
  return (
    <Section id="projets">
      <div className="flex flex-col gap-9">
        <div className="mb-2">
          <SectionTitle>Projets</SectionTitle>
        </div>
        <ProjectCard project={FEATURED_PROJECT} size="featured" />
        <div className="grid gap-9 lg:grid-cols-2">
          {LIVE_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <div className="grid gap-9 lg:grid-cols-3">
          {SCHOOL_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} size="small" />
          ))}
        </div>
      </div>
    </Section>
  );
}
