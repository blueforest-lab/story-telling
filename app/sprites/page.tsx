/**
 * ドット絵の確認ページ（http://localhost:3000/sprites）
 *
 * data/sprites.ts にある絵を、すべて大きく並べて表示します。
 * 新しいドット絵を描いたら、ここで見た目と「行の長さのズレ」を確認しましょう。
 * このページは公開サイトの本編からはリンクしていません（制作用の道具です）。
 */
import type { Metadata } from "next";
import PixelSprite from "@/components/pixel/PixelSprite";
import * as sprites from "@/data/sprites";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "ドット絵の確認ページ",
  robots: { index: false }, // 検索エンジンに載せない
};

/** sprites.ts の中から「文字列の配列（＝ドット絵）」だけを取り出す */
const spriteList = Object.entries(sprites).filter(
  (entry): entry is [string, string[]] =>
    Array.isArray(entry[1]) && entry[1].every((row) => typeof row === "string"),
);

export default function SpritesPage() {
  return (
    <main className={styles.page}>
      <h1>ドット絵の確認ページ</h1>
      <p>
        data/sprites.ts にある絵の一覧です。1マス ＝ 1ドット。
        行の長さがそろっていないと、赤い注意が出ます。
      </p>

      <div className={styles.grid}>
        {spriteList.map(([name, sprite]) => {
          const width = Math.max(...sprite.map((row) => row.length));
          const height = sprite.length;
          // 長さがほかの行とちがう行の番号（0から数える）
          const badRows = sprite
            .map((row, i) => (row.length === width ? -1 : i))
            .filter((i) => i >= 0);

          return (
            <figure key={name} className={styles.card}>
              <svg
                viewBox={`0 0 ${width} ${height}`}
                shapeRendering="crispEdges"
                className={styles.sprite}
                style={{ aspectRatio: `${width} / ${height}` }}
                role="img"
                aria-label={`${name} のドット絵`}
              >
                <PixelSprite sprite={sprite} />
              </svg>
              <figcaption>
                <strong>{name}</strong>（{width}×{height}ドット）
                {badRows.length > 0 && (
                  <span className={styles.warning}>
                    ⚠ 行の長さがそろっていません：{badRows.join(", ")} 行目
                  </span>
                )}
              </figcaption>
            </figure>
          );
        })}
      </div>

      <h2>色の一覧（palette）</h2>
      <ul className={styles.palette}>
        {Object.entries(sprites.palette).map(([char, color]) => (
          <li key={char}>
            <span className={styles.swatch} style={{ background: color }} />
            <code>{char}</code> {color}
          </li>
        ))}
      </ul>
    </main>
  );
}
