/**
 * おわりのパート。文章を並べるだけなので、サーバーコンポーネントのままです。
 */
import { credits, ending } from "@/data/story";
import styles from "./Ending.module.css";

export default function Ending() {
  return (
    <section className={styles.ending} aria-labelledby="ending-title">
      <h2 id="ending-title" className={styles.title}>
        {ending.title}
      </h2>

      {ending.paragraphs.map((text) => (
        <p key={text} className={styles.paragraph}>
          {text}
        </p>
      ))}

      <div className={styles.box}>
        <h3 className={styles.boxTitle}>{ending.actionsTitle}</h3>
        <ul className={styles.actions}>
          {ending.actions.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </div>

      <footer className={styles.footer}>
        <p>{credits.note}</p>
        <p>{credits.madeBy}</p>
      </footer>
    </section>
  );
}
