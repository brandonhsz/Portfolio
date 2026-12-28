import styles from "./button.module.css";

export default function Buttons() {
  return (
    <div className={styles["button-container"]}>
      <a href="#projects" className={`${styles.btn} ${styles.pri}`}>
        See my work
      </a>
      <a href="#contact" className={`${styles.btn} ${styles.sec}`}>
        Get in touch
      </a>
    </div>
  );
}
