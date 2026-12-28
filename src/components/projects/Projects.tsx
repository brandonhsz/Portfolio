import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import styles from "./projects.module.css";

export default function Projects() {
  return (
    <section id="projects" className={styles.section} aria-labelledby="projects-title">
      <header className={styles.intro}>
        <p className={styles.eyebrow}>Selected work · 2026</p>
        <h2 id="projects-title" className={styles.title}>
          Projects
        </h2>
        <p className={styles.lead}>
          Things I have designed, built and shipped recently: from developer tooling for AI coding agents to
          full-stack products with on-device AI and compliance tooling.
        </p>
      </header>

      <ul className={styles.grid}>
        {projects.map((project) => (
          <li key={project.slug} className={project.featured ? styles.featured : undefined}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}
