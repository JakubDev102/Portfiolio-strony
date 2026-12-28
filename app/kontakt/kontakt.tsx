import styles from "./kontakt.module.css";
import { daneKontaktu } from "./dane";

type IkonaNazwa = "telefon" | "email" | "adres";

function Ikona({ nazwa }: { nazwa: IkonaNazwa }) {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {nazwa === "telefon" && <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 2.8a2 2 0 0 1-.6 1.8L7.8 9.5a16 16 0 0 0 6.7 6.7l1.2-1.2a2 2 0 0 1 1.8-.6l2.8.5a2 2 0 0 1 1.7 2z" />}
      {nazwa === "email" && <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m3 6 9 7 9-7" /></>}
      {nazwa === "adres" && <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z" /><circle cx="12" cy="10" r="2.5" /></>}
    </svg>
  );
}

export default function Kontakt() {
  return (
    <footer className={styles.footer} id="kontakt" aria-labelledby="kontakt-title">
      <div className={styles.content}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>FastPaweł</p>
          <h2 id="kontakt-title">Kontakt</h2>
          <p>Chcesz umówić wizytę lub zapytać o naprawę? Skontaktuj się z warsztatem.</p>
        </div>
        <address className={styles.details}>
          <div className={styles.row}>
            <Ikona nazwa="telefon" />
            <div><span className={styles.label}>Telefon</span><a href={`tel:${daneKontaktu.telefonHref}`}>{daneKontaktu.telefon}</a></div>
          </div>
          <div className={styles.row}>
            <Ikona nazwa="email" />
            <div><span className={styles.label}>E-mail</span><a href={`mailto:${daneKontaktu.email}`}>{daneKontaktu.email}</a></div>
          </div>
          <div className={styles.row}>
            <Ikona nazwa="adres" />
            <div><span className={styles.label}>Adres</span><span>{daneKontaktu.adres}</span></div>
          </div>
        </address>
      </div>
      <div className={styles.bottom}>
        <span>© FastPaweł</span>
        <a href="#main">Wróć na górę ↑</a>
      </div>
    </footer>
  );
}