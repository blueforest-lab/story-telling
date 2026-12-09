/**
 * おわりのパート。文章を並べるだけなので、サーバーコンポーネントのままです。
 */
import {
  credits as defaultCredits,
  ending as defaultEnding,
  type StoryData,
} from "@/data/story";
import styles from "./Ending.module.css";

type Props = {
  ending?: StoryData["ending"];
  credits?: StoryData["credits"];
};

export default function Ending({ ending = defaultEnding, credits = defaultCredits }: Props) {
  return (
    <section className={styles.ending} aria-labelledby={ending.title ? "ending-title" : undefined}>
      {ending.title && (
        <h2 id="ending-title" className={styles.title}>
          {ending.title}
        </h2>
      )}

      {ending.paragraphs.map((text, i) => (
        <p key={`${text}-${i}`} className={styles.paragraph}>
          {text}
        </p>
      ))}

      {(ending.actionsTitle || ending.actions.length > 0) && (
        <div className={styles.box}>
          {ending.actionsTitle && <h3 className={styles.boxTitle}>{ending.actionsTitle}</h3>}
          {ending.actions.length > 0 && (
            <ul className={styles.actions}>
              {ending.actions.map((text, i) => (
                <li key={`${text}-${i}`}>{text}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      {(credits.note || credits.madeBy) && (
        <footer className={styles.footer}>
          {credits.note && <p>{credits.note}</p>}
          {credits.madeBy && <p>{credits.madeBy}</p>}
        </footer>
      )}
    </section>
  );
}
