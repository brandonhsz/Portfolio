import type { IconType } from "react-icons";
import styles from "./nav.module.css";

type NavProps = {
  href: string;
  label: string;
  Icon: IconType;
};

export default function Nav({ href, label, Icon }: NavProps) {
  return (
    <a href={href} aria-label={label} title={label}>
      <Icon className={styles.icon} aria-hidden />
    </a>
  );
}
