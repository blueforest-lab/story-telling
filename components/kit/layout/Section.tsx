/**
 * 記事の「章」。1人のメンバーが1つの Section を担当します。
 * title を渡すと、目次(ChapterNav)に自動で載ります。
 *
 * 使い方:
 *   <Section id="labels" title="表示ルールの穴" number={2}>
 *     <Prose><p>本文…</p></Prose>
 *   </Section>
 */
import type { ReactNode } from "react";
import styles from "./Section.module.css";

type Props = {
  /** 章の ID(英数字とハイフン)。URL の #id になる */
  id: string;
  /** 章の見出し。目次にも使われる */
  title?: string;
  /** 章番号(「02」のように表示) */
  number?: number;
  /** false にすると見出しを画面に出さない(目次と読み上げには残る) */
  showTitle?: boolean;
  /** 背景色 */
  tone?: "default" | "muted" | "dark";
  children: ReactNode;
};

export default function Section({ id, title, number, showTitle = true, tone = "default", children }: Props) {
  return (
    <section
      id={id}
      className={styles.section}
      data-tone={tone}
      data-chapter={title ? "" : undefined}
      data-chapter-title={title}
      aria-labelledby={title ? `${id}-title` : undefined}
    >
      {title && (
        <h2 id={`${id}-title`} className={showTitle ? styles.title : "sr-only"}>
          {number !== undefined && <span className={styles.number}>{String(number).padStart(2, "0")}</span>}
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}
