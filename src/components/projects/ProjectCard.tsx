import type { CSSProperties } from "react";
import { FiArrowUpRight, FiDownload, FiGithub, FiLock } from "react-icons/fi";
import type { Project, ProjectLink } from "@/data/projects";
import styles from "./projects.module.css";

const linkIcons: Record<ProjectLink["kind"], typeof FiGithub> = {
  source: FiGithub,
  live: FiArrowUpRight,
  download: FiDownload,
};

export default function ProjectCard({ project }: { project: Project }) {
  const { name, tagline, year, role, description, highlights, stack, links, isPrivate, featured, accent } =
    project;

  return (
    <article
      className={`${styles.card} ${featured ? styles["card-featured"] : ""}`}
      style={{ "--accent-from": accent.from, "--accent-to": accent.to } as CSSProperties}
    >
      <div className={styles["card-head"]}>
        <div className={styles.monogram} aria-hidden>
          {name.replace(/[^\p{L}]/gu, "").charAt(0)}
        </div>
        <div className={styles.meta}>
          <span>{year}</span>
          <span aria-hidden>·</span>
          <span>{role}</span>
          {featured && <span className={styles.badge}>Featured</span>}
        </div>
      </div>

      <h3 className={styles.name}>{name}</h3>
      <p className={styles.tagline}>{tagline}</p>
      <p className={styles.description}>{description}</p>

      <ul className={styles.highlights}>
        {highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <ul className={styles.stack} aria-label="Tech stack">
        {stack.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>

      <div className={styles.links}>
        {links.map(({ label, href, kind }) => {
          const Icon = linkIcons[kind];
          return (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={styles.link}>
              <Icon aria-hidden />
              {label}
            </a>
          );
        })}
        {isPrivate && (
          <span className={styles.private} title="Source code is not public">
            <FiLock aria-hidden />
            Private source
          </span>
        )}
      </div>
    </article>
  );
}
