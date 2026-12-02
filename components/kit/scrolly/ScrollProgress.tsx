"use client";

/**
 * スクロール量をそのまま 0〜1 の数値に変える部品。
 * 中身は画面に固定され、length の分だけスクロールする間に progress が 0 から 1 に進みます。
 * 「スクロールに合わせて線が伸びる」「数字が増える」のような、なめらかな演出に使います。
 *
 * 使い方:
 *   <ScrollProgress length="250vh">
 *     {(progress) => <p>{Math.round(progress * 100)}%</p>}
 *   </ScrollProgress>
 */
import { useRef, type ReactNode } from "react";
import { useScrollMeasure } from "@/hooks/useScrollMeasure";
import styles from "./ScrollProgress.module.css";

type Props = {
  /** スクロールする長さ(長いほどゆっくり進む) */
  length?: string;
  /** 進み具合(0〜1)を受け取って描く内容 */
  children: (progress: number) => ReactNode;
};

export default function ScrollProgress({ length = "300vh", children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useScrollMeasure(() => {
    const el = ref.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const scrollable = rect.height - window.innerHeight;
    return scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;
  }, 0);

  return (
    <div ref={ref} className={styles.track} style={{ height: length }}>
      <div className={styles.sticky}>{children(progress)}</div>
    </div>
  );
}
