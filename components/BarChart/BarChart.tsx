/**
 * 横向きの棒グラフ。グラフ用のライブラリは使わず、<div> の幅だけで作っています。
 * 「一番大きい値 ＝ 幅100%」として、ほかの棒の幅を計算します。
 */
import type { CSSProperties } from "react";
import type { DataStep } from "@/data/story";
import styles from "./BarChart.module.css";

export default function BarChart({ data }: { data: DataStep }) {
  const max = Math.max(...data.bars.map((bar) => bar.value));

  return (
    <figure className={styles.chart}>
      <figcaption className={styles.title}>{data.chartTitle}</figcaption>

      {/* <ul> で並べると、読み上げソフトでも「項目がいくつあるか」が伝わる */}
      <ul className={styles.list}>
        {data.bars.map((bar) => (
          <li key={bar.label} className={styles.row}>
            <span className={styles.label}>{bar.label}</span>
            <span className={styles.track}>
              <span
                className={styles.bar}
                data-highlight={bar.highlight ?? false}
                // 割合（0〜1）を CSS 変数 --ratio として渡し、幅は CSS 側で計算する
                style={{ "--ratio": bar.value / max } as CSSProperties}
              />
            </span>
            <span className={styles.value}>
              {bar.value}
              {data.unit}
            </span>
          </li>
        ))}
      </ul>

      <p className={styles.note}>※ 仮の数字です</p>
    </figure>
  );
}
