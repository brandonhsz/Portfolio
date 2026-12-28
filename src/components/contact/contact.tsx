import { AiOutlineGithub, AiOutlineInstagram, AiOutlineLinkedin } from "react-icons/ai";
import { social } from "@/data/social";
import styles from "./contact.module.css";

const contacts = [
  { href: social.github, Icon: AiOutlineGithub, label: "GitHub", handle: "Brandonhsz" },
  { href: social.linkedin, Icon: AiOutlineLinkedin, label: "LinkedIn", handle: "Brandon Hernandez" },
  { href: social.instagram, Icon: AiOutlineInstagram, label: "Instagram", handle: "@Brandonhsz" },
];

export default function Contact() {
  return (
    <section id="contact" className={styles["contact-container"]}>
      <h1>Contact Me</h1>
      <div className={styles["contact-links"]}>
        {contacts.map(({ href, Icon, label, handle }) => (
          <a key={label} href={href} className={styles.contact} target="_blank" rel="noopener noreferrer">
            <Icon className={styles.icon} aria-hidden />
            <h2>
              {label} <span>{handle}</span>
            </h2>
          </a>
        ))}
      </div>
    </section>
  );
}
