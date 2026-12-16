/**
 * 最初の画面（タイトル部分）。
 * "use client" がないので「サーバーコンポーネント」です。
 * 動きは CSS だけで付けているため、JavaScript はいりません。
 */
import { hero as defaultHero, type StoryData } from "@/data/story";
import styles from "./Hero.module.css";

export default function Hero({ hero = defaultHero }: { hero?: StoryData["hero"] }) {
  return (
    <header className={styles.hero}>
      <div className={styles.inner}>
        <p className={styles.kicker}>{hero.kicker}</p>
        <h1 className={styles.title}>
          {hero.title.map((part, i) => (
            <span key={`${part}-${i}`} className={styles.titlePart}>
              {part}
            </span>
          ))}
        </h1>
        <p className={styles.lead}>{hero.lead}</p>

        {/* 2枚の画像を横並びで表示（人物とトイレの縮尺を合わせて並べる） */}
        <div className={styles.artRow}>
          <img src="/yuna.png" alt="車いすのユナ" className={styles.yunaImage} />
          <img src="/toilet.png" alt="車いす対応トイレ" className={styles.toiletImage} aria-hidden="true" />
        </div>

        <p className={styles.scroll}>
          ▼ スクロールして読む
        </p>
      </div>
    </header>
  );
}
