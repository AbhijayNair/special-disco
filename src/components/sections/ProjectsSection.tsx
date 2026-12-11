import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/composite";
import { Section } from "@/components/ui";
import styles from "./ProjectsSection.module.css";

export function ProjectsSection() {
  return (
    <Section id="projects" title="Projects">
      <ul className={styles.grid}>
        {projects.map((project) => (
          <li key={project.title}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
