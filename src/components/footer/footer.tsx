import { BsInstagram, BsMouse } from "react-icons/bs";
import { FaLinkedin } from "react-icons/fa";
import { TiSocialGithub } from "react-icons/ti";
import { social } from "@/data/social";
import styles from "./footer.module.css";

const links = [
  { href: social.instagram, Icon: BsInstagram, label: "Instagram" },
  { href: social.linkedin, Icon: FaLinkedin, label: "LinkedIn" },
  { href: social.github, Icon: TiSocialGithub, label: "GitHub" },
];

export default function Footer() {
  return (
    <footer id="footer" className={`${styles.container} ${styles["footer-container"]}`}>
      <h1>
        That&apos;s all{" "}
        <a href="#home">
          <span className={styles["scroll-up"]}>
            <BsMouse aria-hidden /> - scroll up -
          </span>
        </a>
      </h1>
      <div className={styles["social-links"]}>
        {links.map(({ href, Icon, label }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
            <Icon className={styles.social} />
          </a>
        ))}
      </div>
    </footer>
  );
}
