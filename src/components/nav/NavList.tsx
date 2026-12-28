import { AiOutlineCode, AiOutlineHome, AiOutlineUser } from "react-icons/ai";
import { BiMessageRoundedDots } from "react-icons/bi";
import { BsArrowDownCircle } from "react-icons/bs";
import Nav from "./Nav";
import styles from "./nav.module.css";

const navLinks = [
  { href: "#home", label: "Home", Icon: AiOutlineHome },
  { href: "#about", label: "Skills", Icon: AiOutlineUser },
  { href: "#projects", label: "Projects", Icon: AiOutlineCode },
  { href: "#contact", label: "Contact", Icon: BiMessageRoundedDots },
  { href: "#footer", label: "Go to bottom", Icon: BsArrowDownCircle },
];

export default function Navbar() {
  return (
    <nav className={styles.navigation} aria-label="Sections">
      {navLinks.map((link) => (
        <Nav key={link.href} {...link} />
      ))}
    </nav>
  );
}
