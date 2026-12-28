import styles from "./main.module.css";

export default function Main() {
  return (
    <section className={styles.main} id="main">
      <div className={styles.opis}>
        <h1>Auto się <span>psuje?</span></h1>
        <p><span>Nie martw się!</span> Jesteśmy tutaj, aby Ci pomóc. Nasz zespół mechaników jest gotowy naprawić Twój samochód i przywrócić go do sprawności. Skontaktuj się z nami i umów wizytę!</p>
        <div className={styles.guzik}>
          <a href="#uslugi" className={styles.button1}>Sprawdź naszą ofertę!</a>
          <a href="#kontakt" className={styles.button2}>Skontaktuj się z nami!</a>
        </div>
      </div>
    </section>
  );
}