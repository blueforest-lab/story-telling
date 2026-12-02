/**
 * 部品カタログ(http://localhost:3000/catalog)。
 * キットの部品(components/kit/)の実例・コード・プロパティを1ページで確認できます。
 * AI に頼むときは「/catalog の例をまねして」と伝えると、部品を正しく使ってくれます。
 * 実例のファイルは app/catalog/_parts/ にあります。
 */
import type { Metadata } from "next";
import Link from "next/link";
import LayoutDemos from "./_parts/LayoutDemos";
import ScrollyDemos from "./_parts/ScrollyDemos";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "部品カタログ",
  description: "記事づくりに使える部品の一覧",
};

const categories = [
  { id: "layout", label: "1. ページの骨格", ready: true },
  { id: "scrolly", label: "2. スクロールテリング", ready: true },
  { id: "text", label: "3. 本文の演出", ready: false },
  { id: "charts", label: "4. グラフ", ready: false },
  { id: "units", label: "5. ユニット可視化", ready: false },
  { id: "interactive", label: "6. 読者参加型", ready: false },
  { id: "media", label: "7. 画像・映像", ready: false },
  { id: "content", label: "8. データ・文章の基盤", ready: false },
  { id: "a11y", label: "9. アクセシビリティ", ready: false },
];

export default function CatalogPage() {
  return (
    <div className={styles.catalog}>
      <nav className={styles.side} aria-label="カテゴリ">
        <p className={styles.back}>
          <Link href="/">← 記事に戻る</Link>
        </p>
        <ol>
          {categories.map((c) => (
            <li key={c.id}>
              {c.ready ? <a href={`#${c.id}`}>{c.label}</a> : <span className={styles.disabled}>{c.label}(準備中)</span>}
            </li>
          ))}
        </ol>
      </nav>

      <main id="main" className={styles.content}>
        <header className={styles.intro}>
          <h1>部品カタログ</h1>
          <p>
            記事づくりに使える部品の一覧です。コードをコピーして、自分の章(<code>sections/</code>
            )に貼り付けて使います。読み込みは <code>{'import { 部品名 } from "@/components/kit";'}</code> の1行でできます。
          </p>
        </header>

        <section id="layout" className={styles.category}>
          <h2>1. ページの骨格</h2>
          <LayoutDemos />
        </section>

        <section id="scrolly" className={styles.category}>
          <h2>2. スクロールテリング</h2>
          <ScrollyDemos />
        </section>
      </main>
    </div>
  );
}
