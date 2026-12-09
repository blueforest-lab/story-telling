/**
 * 開発用:段落を判定する線と、今の step・progress を画面に表示します。
 * ふつうは <Scrolly debug> と書くだけで表示されます。公開前に debug を外してください。
 */
import styles from "./StepDebug.module.css";

type Props = { step: number; progress: number; offset?: number };

export default function StepDebug({ step, progress, offset = 0.5 }: Props) {
  return (
    <>
      <div className={styles.line} style={{ top: `${offset * 100}%` }} aria-hidden="true" />
      <div className={styles.panel} aria-hidden="true">
        step: <strong>{step}</strong>
        <br />
        progress: <strong>{progress.toFixed(2)}</strong>
      </div>
    </>
  );
}
