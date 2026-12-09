"use client";

/**
 * 章の目次。title を持つ <Section> を自動で見つけて一覧にし、今読んでいる章を強調します。
 *
 * 使い方:
 *   <ChapterNav />                     … その場に目次を置く
 *   <ChapterNav variant="floating" />  … 画面の右端に固定する(幅 1100px 以上のときだけ)
 */
import { useEffect, useState } from "react";
import styles from "./ChapterNav.module.css";

type Chapter = { id: string; title: string };

type Props = {
  variant?: "inline" | "floating";
  label?: string;
  /** 自動で探すのをやめて、手で指定したいとき */
  items?: Chapter[];
};

export default function ChapterNav({ variant = "inline", label = "目次", items }: Props) {
  const [found, setFound] = useState<Chapter[]>([]);
  const [active, setActive] = useState("");
  const chapters = items ?? found;

  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-chapter]")];
    // 画面の描画が終わってから一覧を作る
    const frame = requestAnimationFrame(() =>
      setFound(els.map((el) => ({ id: el.id, title: el.dataset.chapterTitle ?? el.id }))),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      // 画面の上から 40% の位置に来た章を「今読んでいる章」とする
      { rootMargin: "-40% 0px -59% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  if (chapters.length === 0) return null;

  return (
    <nav className={styles.nav} data-variant={variant} aria-label={label}>
      {variant === "inline" && <p className={styles.label}>{label}</p>}
      <ol className={styles.list}>
        {chapters.map((c, i) => (
          <li key={c.id} data-active={active === c.id}>
            <a href={`#${c.id}`} aria-current={active === c.id ? "location" : undefined}>
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.title}>{c.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
