/**
 * 最初の画面（タイトル部分）。
 * "use client" がないので「サーバーコンポーネント」です。
 * 動きは CSS だけで付けているため、JavaScript はいりません。
 */
import Character from "@/components/story/Character/Character";
import { hero as defaultHero, type StoryData } from "@/data/story";
import styles from "./Hero.module.css";

export default function Hero({ hero = defaultHero }: { hero?: StoryData["hero"] }) {
  return (
    <header className={styles.hero}>
      <div className={styles.inner}>
        {hero.kicker && <p className={styles.kicker}>{hero.kicker}</p>}
        {hero.title.length > 0 && (
          <h1 className={styles.title}>
            {hero.title.map((part, i) => (
              <span key={`${part}-${i}`} className={styles.titlePart}>
                {part}
              </span>
            ))}
          </h1>
        )}
        {hero.lead && <p className={styles.lead}>{hero.lead}</p>}

        {/* ドット絵：横80×縦44ドット */}
        <svg
          viewBox="0 0 80 44"
          shapeRendering="crispEdges"
          className={styles.art}
          aria-hidden="true"
        >
          <rect y={40} width={80} height={4} fill="#d9cfc0" />
          <Character x={10} y={40} mood="happy" />
          {/* 遠くにあるトイレのマーク */}
          <rect x={56} y={12} width={18} height={18} fill="#2f6fdc" />
          <rect x={64} y={30} width={2} height={10} fill="#8fa3b1" />
          <text x={65} y={25} className={styles.signText}>
            WC
          </text>
        </svg>

        <p className={styles.scroll}>
          ▼ スクロールして読む
        </p>
      </div>
    </header>
  );
}
