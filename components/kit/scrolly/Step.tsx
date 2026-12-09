"use client";

/**
 * スクロールで流れてくる文章の1ブロック。必ず <Scrolly> の中に置きます。
 * 今読んでいる Step だけ文字がはっきりし、ほかは薄くなります。
 *
 * 使い方:
 *   <Step>1つ目の文章。</Step>
 *   <Step variant="plain">枠なしで文章だけを表示する。</Step>
 */
import { useContext, type ReactNode } from "react";
import { ScrollyContext, StepIndexContext } from "./ScrollyContext";
import styles from "./Step.module.css";

type Props = {
  /** card:枠付きのカード / plain:枠なし */
  variant?: "card" | "plain";
  children: ReactNode;
};

export default function Step({ variant = "card", children }: Props) {
  const { active, layout } = useContext(ScrollyContext);
  const index = useContext(StepIndexContext);
  const isActive = index === active;

  return (
    <div className={styles.step} data-kit-step data-active={isActive} data-layout={layout}>
      <div className={styles.card} data-kit-card data-variant={variant}>
        {children}
      </div>
    </div>
  );
}
