import { FaGraduationCap } from "react-icons/fa";
import styles from "./Logo.module.css";

function Logo() {
  return (
    <div className={styles.logo} aria-label="Vocaby logo">
      <FaGraduationCap className={styles.icon} aria-hidden="true" />
      <span className={styles.text}>Vocaby</span>
    </div>
  );
}

export default Logo;
