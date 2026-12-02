"use client";

/**
 * カタログの1項目(部品の名前・説明・実例・コード・プロパティ表)。
 * カタログ専用の部品なので、記事の中では使いません。
 */
import { useState, type ReactNode } from "react";
import styles from "./CatalogEntry.module.css";

export type PropDoc = { name: string; type: string; default?: string; description: string };

type Props = {
  /** 部品の名前(ページ内リンクの ID にもなる) */
  name: string;
  /** 何のための部品か */
  description: string;
  /** 使い方のコード例 */
  code: string;
  /** プロパティの説明 */
  props?: PropDoc[];
  /** 実例 */
  children?: ReactNode;
};

export default function CatalogEntry({ name, description, code, props = [], children }: Props) {
  const [copied, setCopied] = useState(false);
  const trimmed = code.trim();

  async function copy() {
    try {
      await navigator.clipboard.writeText(trimmed);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // 何もしない
    }
  }

  return (
    <article className={styles.entry} id={name}>
      <header>
        <h3 className={styles.name}>
          <a href={`#${name}`}>{name}</a>
        </h3>
        <p className={styles.desc}>{description}</p>
      </header>

      {children && <div className={styles.demo}>{children}</div>}

      <div className={styles.code}>
        <button type="button" className={styles.copy} onClick={copy}>
          {copied ? "コピーしました" : "コピー"}
        </button>
        <pre>
          <code>{trimmed}</code>
        </pre>
      </div>

      {props.length > 0 && (
        <details className={styles.props}>
          <summary>プロパティ一覧({props.length})</summary>
          <table>
            <thead>
              <tr>
                <th>名前</th>
                <th>型</th>
                <th>初期値</th>
                <th>説明</th>
              </tr>
            </thead>
            <tbody>
              {props.map((p) => (
                <tr key={p.name}>
                  <td>
                    <code>{p.name}</code>
                  </td>
                  <td>
                    <code>{p.type}</code>
                  </td>
                  <td>{p.default ? <code>{p.default}</code> : "—"}</td>
                  <td>{p.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      )}
    </article>
  );
}
