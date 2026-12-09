/**
 * 横向きの棒グラフ。グラフ用のライブラリは使わず、<div> の幅だけで作っています。
 * 「一番大きい値 ＝ 幅100%」として、ほかの棒の幅を計算します。
 */
import type { CSSProperties } from "react";
import type { DataStep } from "@/data/story";
import styles from "./DataBars.module.css";

export default function DataBars({ data }: { data: DataStep }) {
  const max = Math.max(0, ...data.bars.map((bar) => bar.value));

  return (
    <figure className={styles.chart}>
      <figcaption className={styles.title}>{data.chartTitle}</figcaption>

      {/* <ul> で並べると、読み上げソフトでも「項目がいくつあるか」が伝わる */}
      <ul className={styles.list}>
        {data.bars.map((bar, i) => (
          <li key={`${bar.label}-${i}`} className={styles.row}>
            <span className={styles.label}>{bar.label}</span>
            <span className={styles.track}>
              <span
                className={styles.bar}
                data-highlight={bar.highlight ?? false}
                // 割合（0〜1）を CSS 変数 --ratio として渡し、幅は CSS 側で計算する（0除算を防止）
                style={{ "--ratio": max > 0 ? Math.max(0, bar.value) / max : 0 } as CSSProperties}
              />
            </span>
            <span className={styles.value}>
              {bar.value}
              {data.unit}
            </span>
          </li>
        ))}
      </ul>

      {data.note !== undefined ? (
        data.note && <p className={styles.note}>{data.note}</p>
      ) : (
        <p className={styles.note}>※ 仮の数字です</p>
      )}
    </figure>
  );
}
