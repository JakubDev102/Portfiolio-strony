import Image from "next/image";
import styles from "./onas.module.css";

export default function Onas() {
  return (
    <section className={styles.section} id="onas" aria-labelledby="onas-title">
      <header className={styles.banner}>
        <h2 id="onas-title">O nas</h2>
      </header>
      <div className={styles.content}>
        <div className={styles.photo}>
          <Image
            src="/warsztat.jpg"
            alt="Mechanicy pracujący przy samochodach w warsztacie"
            width={1200}
            height={800}
            sizes="(max-width: 760px) 100vw, 52vw"
            className={styles.image}
          />
        </div>
        <div className={styles.text}>
          <p className={styles.eyebrow}>Warsztat FastPaweł</p>
          <h3>Mechanika z dbałością o szczegóły</h3>
          <p>Jesteśmy warsztatem samochodowym, w którym stawiamy na rzetelną diagnozę i staranną naprawę. Zajmujemy się mechaniką pojazdową, serwisem hamulców i wymianą oleju.</p>
          <p>Wyjaśniamy, co dzieje się z autem i jakie prace warto wykonać. Jeśli coś Cię niepokoi, skontaktuj się z nami.</p>
          <a href="#kontakt" className={styles.link}>Przejdź do kontaktu <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}