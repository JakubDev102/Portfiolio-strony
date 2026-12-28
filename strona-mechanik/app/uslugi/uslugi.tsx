import styles from "./uslugi.module.css";

export default function Uslugi() {
    return (
        <section className={styles.section}>
            <header className={styles.banner} id="uslugi">
                <h1>USŁUGI</h1>
            </header>

            <div className={styles.services}>
                <article className={styles.service}>
                    <div className={styles.photo}>
                        <img src="/diagnostyka.png" alt="" />
                        <span className={styles.photoTitle}>Mechanika pojazdowa</span>
                    </div>
                    <div className={styles.serviceContent}>
                        <h2>Profesjonalna mechanika pojazdowa</h2>
                        <p>
                            Diagnozujemy i naprawiamy usterki — od drobnych awarii
                            po poważne naprawy silnika.
                        </p>
                        <ul>
                            <li>Diagnostyka komputerowa</li>
                            <li>Naprawy silników</li>
                            <li>Serwis układów</li>
                        </ul>
                    </div>
                </article>

                <article className={styles.service}>
                    <div className={styles.photo}>
                        <img src="/hamulce.png" alt="" />
                        <span className={styles.photoTitle}>Serwis hamulców</span>
                    </div>
                    <div className={styles.serviceContent}>
                        <h2>Serwis hamulców</h2>
                        <p>
                            Dbamy o sprawność układu hamulcowego i Twoje
                            bezpieczeństwo na drodze.
                        </p>
                        <ul className={styles.serviceList}>
                            <li>Wymiana klocków i tarcz</li>
                            <li>Wymiana płynu hamulcowego</li>
                            <li>Kontrola układu</li>
                        </ul>
                    </div>
                </article>

                <article className={styles.service}>
                    <div className={styles.photo}>
                        <img src="/olej.png" alt="" />
                        <span className={styles.photoTitle}>Wymiana oleju</span>
                    </div>
                    <div className={styles.serviceContent}>
                        <h2>Regularna wymiana oleju</h2>
                        <p>
                            Regularny serwis olejowy pomaga utrzymać silnik
                            w dobrej kondycji.
                        </p>
                        <ul className={styles.serviceList}>
                            <li>Olej najwyższej jakości</li>
                            <li>Wymiana filtrów</li>
                            <li>Kontrola poziomów</li>
                        </ul>
                    </div>
                </article>
            </div>
        </section>
    );
}