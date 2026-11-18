"use client";

import type { ReactNode } from "react";
import { useActiveStep } from "@/hooks/useActiveStep";
import styles from "./ScrollySection.module.css";

/**
 * 「スクロリーテリング」の土台になる部品。
 *
 * - 左（スマホでは下）に文章の段落が並ぶ
 * - 右（スマホでは背景）に絵やグラフが固定される
 * - スクロールで段落が切り替わると、renderGraphic に「いま何番目か」が渡される
 *
 * 物語パートとデータパートの両方で、この同じ部品を使い回しています。
 */
type Props = {
  /** 段落の文章の一覧 */
  steps: string[];
  /** いまの段落番号を受け取って、絵やグラフを返す関数 */
  renderGraphic: (activeIndex: number) => ReactNode;
  /** スクリーンリーダー向けの、このセクションの名前 */
  label: string;
};

export default function ScrollySection({ steps, renderGraphic, label }: Props) {
  const { containerRef, activeIndex } = useActiveStep();

  return (
    <section className={styles.section} aria-label={label}>
      <div className={styles.graphic}>{renderGraphic(activeIndex)}</div>

      <div className={styles.steps} ref={containerRef}>
        {steps.map((text, i) => (
          <div key={i} className={styles.step} data-active={i === activeIndex}>
            {/* data-step を付けた要素が、スクロールの判定に使われる */}
            <p className={styles.card} data-step={i}>
              {text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
