/**
 * 最初の画面（タイトル部分）。
 * "use client" がないので「サーバーコンポーネント」です。
 * 動きは CSS だけで付けているため、JavaScript はいりません。
 */
import Mina from "@/components/Mina/Mina";
import { hero } from "@/data/story";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.inner}>
        <p className={styles.kicker}>{hero.kicker}</p>
        <h1 className={styles.title}>
          {hero.title.map((part) => (
            <span key={part} className={styles.titlePart}>
              {part}
            </span>
          ))}
        </h1>
        <p className={styles.lead}>{hero.lead}</p>

        <img src="/toilet.jpg" alt="トイレイメージ" className={styles.art} aria-hidden="true" />

        <p className={styles.scroll}>
          ▼ スクロールして読む
        </p>
      </div>
    </header>
  );
}
