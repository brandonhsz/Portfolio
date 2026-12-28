import Skills from "../skills/Skills";
import styles from "./about.module.css";

export default function About() {
  return (
    <section id="about" className={styles["about-container"]}>
      <Skills />
    </section>
  );
}
