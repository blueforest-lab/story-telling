/**
 * 記事冒頭のタイトル部分(キットの汎用版)。
 * このサイトの見本では、ドット絵入りのタイトル画面(sections/00-hero/)を使っています。
 * 絵のないシンプルなタイトルが欲しいときに使います。
 *
 * 使い方:
 *   <Hero kicker="食品表示を調べてみた" title="見えないゴマのリスク" dek="200種類を調べると…">
 *     <Byline … />
 *   </Hero>
 */
import type { ReactNode } from "react";
import styles from "./Hero.module.css";

type Props = {
  title: string;
  /** 見出しの上の小さな文字 */
  kicker?: string;
  /** 見出しの下のリード文 */
  dek?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  /** 画面の高さいっぱいに表示する */
  fullHeight?: boolean;
  /** タイトルの下に置く画像やアニメーション */
  visual?: ReactNode;
  /** リード文の下に追加する内容(Byline など) */
  children?: ReactNode;
};

export default function Hero({
  title,
  kicker,
  dek,
  align = "center",
  tone = "light",
  fullHeight = false,
  visual,
  children,
}: Props) {
  return (
    <header className={styles.hero} data-align={align} data-tone={tone} data-full={fullHeight}>
      <div className={styles.text}>
        {kicker && <p className={styles.kicker}>{kicker}</p>}
        <h1 className={styles.title}>{title}</h1>
        {dek && <p className={styles.dek}>{dek}</p>}
        {children}
      </div>
      {visual && <div className={styles.visual}>{visual}</div>}
    </header>
  );
}
