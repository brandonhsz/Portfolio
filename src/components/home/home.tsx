import Image from "next/image";
import { AiFillHeart } from "react-icons/ai";
import { BsMouse } from "react-icons/bs";
import Buttons from "../button/button";
import styles from "./home.module.css";

export default function Home() {
  return (
    <section id="home" className={styles["home-container"]}>
      <div className={styles.logo}>
        <div className={styles["hover-show"]} aria-hidden>
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className={styles.circle} />
          ))}
        </div>

        <Image src="/profile.jpg" alt="Brandon Hernández" width={300} height={300} priority />
      </div>

      <a href="#footer" className={styles["scroll-down"]}>
        <hr />
        <h5>scroll down</h5>
        <BsMouse className={styles.scroll} aria-hidden />
        <hr />
      </a>

      <h2>
        <span>About Me</span> <br />
        <p className={styles.description}>
          Hi, I&apos;m Brandon. I&apos;m a full-stack developer with a background in communications and
          electronics. Lately I build developer tools and AI agent workflows, real-time web apps and native
          desktop utilities.
        </p>

        <p className={`${styles.description2} flex`}>
          ELECTRONICS+PROGRAMMING ==&ensp;
          <AiFillHeart aria-label="love" />
        </p>
      </h2>

      <Buttons />
    </section>
  );
}
