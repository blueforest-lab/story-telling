"use client";

/**
 * 中身が画面に入ったときに、ふわっと表示します。
 * stagger を指定すると、中の要素を少しずつ時間差で表示します(カードや箇条書きの並びに)。
 * 「動きを減らす」設定の人や、JavaScript が動かない環境では、最初から表示されます。
 *
 * 使い方:
 *   <Reveal><Prose><p>この段落がふわっと現れる。</p></Prose></Reveal>
 *   <Reveal stagger={120}><div>1</div><div>2</div><div>3</div></Reveal>
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./Reveal.module.css";

type Props = {
  /** 現れ方 */
  effect?: "fade" | "up" | "down" | "left" | "right" | "scale";
  /** 表示を始めるまでの時間(ms) */
  delay?: number;
  /** 表示にかける時間(ms) */
  duration?: number;
  /** 中の要素を時間差で表示する間隔(ms)。0 なら全体をまとめて表示 */
  stagger?: number;
  /** 動く距離(px) */
  distance?: number;
  /** 一度表示したら、画面外に出ても隠さない */
  once?: boolean;
  children: ReactNode;
};

export default function Reveal({
  effect = "up",
  delay = 0,
  duration = 700,
  stagger = 0,
  distance = 24,
  once = true,
  children,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  // armed:JavaScript が動き、まだ画面に入っていない要素だけを隠す
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced || typeof IntersectionObserver === "undefined") return;
    if (stagger > 0) {
      [...node.children].forEach((child, i) => (child as HTMLElement).style.setProperty("--reveal-i", String(i)));
    }
    // 読み込んだ時点ですでに画面内にあるものは、隠さずにそのまま表示する
    const r = node.getBoundingClientRect();
    if (once && r.top < window.innerHeight * 0.9 && r.bottom > 0) return;

    const frame = requestAnimationFrame(() => setArmed(true));
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setShown(false);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(node);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [reduced, stagger, once]);

  const style = {
    "--reveal-delay": `${delay}ms`,
    "--reveal-duration": `${duration}ms`,
    "--reveal-stagger": `${stagger}ms`,
    "--reveal-distance": `${distance}px`,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      className={styles.reveal}
      data-armed={armed}
      data-shown={shown}
      data-stagger={stagger > 0}
      data-effect={effect}
      style={style}
    >
      {children}
    </div>
  );
}
