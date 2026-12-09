/**
 * 著者名と公開日・更新日。日付は "YYYY-MM-DD" で渡すと「2026年12月1日」と表示されます。
 *
 * 使い方:
 *   <Byline authors={[{ name: "山田花子" }, { name: "佐藤太郎", url: "https://…" }]} published="2026-12-01" />
 */
import { Fragment } from "react";
import { formatDate } from "@/lib/format";
import styles from "./Byline.module.css";

type Author = { name: string; url?: string };

type Props = {
  authors: Author[];
  /** 公開日 "YYYY-MM-DD" */
  published?: string;
  /** 更新日 "YYYY-MM-DD" */
  updated?: string;
  align?: "left" | "center";
};

export default function Byline({ authors, published, updated, align = "center" }: Props) {
  return (
    <div className={styles.byline} data-align={align}>
      {authors.length > 0 && (
        <p className={styles.authors}>
          文:
          {authors.map((a, i) => (
            <Fragment key={a.name}>
              {a.url ? (
                <a href={a.url} rel="author">
                  {a.name}
                </a>
              ) : (
                <span>{a.name}</span>
              )}
              {i < authors.length - 1 && "、"}
            </Fragment>
          ))}
        </p>
      )}
      {(published || updated) && (
        <p>
          {published && <time dateTime={published}>{formatDate(published)}公開</time>}
          {published && updated && "・"}
          {updated && <time dateTime={updated}>{formatDate(updated)}更新</time>}
        </p>
      )}
    </div>
  );
}
