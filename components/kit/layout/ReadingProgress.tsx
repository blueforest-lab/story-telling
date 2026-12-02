"use client";

/**
 * 画面の一番上に、どこまで読んだかを示す細いバーを表示します。
 * (このサイトの見本では、CSS だけで動く読み進みバー(globals.css の .progress)を使っています。
 *  その方式に対応していない古いブラウザでも表示したい場合に、こちらを使います)
 */
import { useScrollMeasure } from "@/hooks/useScrollMeasure";
import styles from "./ReadingProgress.module.css";

type Props = {
  color?: string;
  /** 太さ(px) */
  height?: number;
};

export default function ReadingProgress({ color = "var(--color-accent)", height = 4 }: Props) {
  const progress = useScrollMeasure(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  }, 0);

  return (
    <div className={styles.track} style={{ height }} aria-hidden="true">
      <div className={styles.bar} style={{ background: color, transform: `scaleX(${progress})` }} />
    </div>
  );
}
