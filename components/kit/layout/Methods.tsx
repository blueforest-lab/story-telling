/**
 * データの出典と分析手法の説明欄。記事の最後に置きます。
 *
 * 使い方:
 *   <Methods sources={[{ name: "〇〇省「〇〇調査」", url: "https://…", note: "2025年版" }]}>
 *     <p>200商品を対象に…</p>
 *   </Methods>
 */
import type { ReactNode } from "react";
import styles from "./Methods.module.css";

type Source = { name: string; url?: string; note?: string };

type Props = {
  title?: string;
  /** 出典の一覧 */
  sources?: Source[];
  /** 手法の説明文 */
  children?: ReactNode;
};

export default function Methods({ title = "データと手法について", sources = [], children }: Props) {
  return (
    <aside className={styles.methods} aria-labelledby="methods-title">
      <h2 id="methods-title" className={styles.title}>
        {title}
      </h2>
      {children && <div className={styles.body}>{children}</div>}
      {sources.length > 0 && (
        <>
          <h3 className={styles.sub}>出典</h3>
          <ol className={styles.sources}>
            {sources.map((s) => (
              <li key={s.name}>
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.name}
                  </a>
                ) : (
                  s.name
                )}
                {s.note && <span className={styles.note}>({s.note})</span>}
              </li>
            ))}
          </ol>
        </>
      )}
    </aside>
  );
}
