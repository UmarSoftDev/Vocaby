import React from "react";
import styles from "./Loader.module.css";

function Loader({ fullScreen = false }) {
  return (
    <div className={fullScreen ? styles.loaderOverlay : styles.loaderInline}>
      <div className={styles.loader}></div>
    </div>
  );
}

export default Loader;
