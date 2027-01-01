import { aiConcepts, skills } from "@/data/skills";
import styles from "./skills.module.css";

export default function Skills() {
  return (
    <div>
      <h2 className={styles["skills-title"]}>Skills & Tools</h2>

      <ul className={styles.tags} aria-label="AI specialties">
        {aiConcepts.map((concept) => (
          <li key={concept} className={styles.tag}>
            {concept}
          </li>
        ))}
      </ul>

      <ul className={styles.grid}>
        {skills.map(({ name, Icon, color }) => (
          <li key={name} className={styles.skill}>
            <Icon className={styles.icon} style={{ color }} aria-hidden />
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
