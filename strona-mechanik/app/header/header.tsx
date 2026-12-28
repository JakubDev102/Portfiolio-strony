"use client";

import { useState } from "react";
import styles from "./header.module.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.naglowek}>

      <div className={styles.logoContainer}>
        <img src="/logo.png" alt="Logo FastPaweł" className={styles.logo} />
        <img src="/napis.png" alt="FastPaweł" className={styles.logoText} />
      </div>

      <button
        className={styles.menuButton}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"}
        aria-expanded={menuOpen}
        aria-controls="nawigacja-glowna"
      >
        <span className={menuOpen ? styles.line1Open : ""}></span>
        <span className={menuOpen ? styles.line2Open : ""}></span>
        <span className={menuOpen ? styles.line3Open : ""}></span>
      </button>

      <nav id="nawigacja-glowna" className={`${styles.nawigacja} ${menuOpen ? styles.menuOpen : ""}`}>
        <ul className={styles.lista}>
          <li><a href="#main" onClick={() => setMenuOpen(false)}>STRONA GŁÓWNA</a></li>
          <li><a href="#uslugi" onClick={() => setMenuOpen(false)}>USŁUGI</a></li>
          <li><a href="#onas" onClick={() => setMenuOpen(false)}>O NAS</a></li>
          <li><a href="#kontakt" onClick={() => setMenuOpen(false)}>KONTAKT</a></li>
        </ul>
      </nav>

    </header>
  );
}