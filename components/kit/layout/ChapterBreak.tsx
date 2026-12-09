/**
 * 章と章の間に挟む、画面いっぱいの見出し。長い記事に「ここから新しい話」というリズムを作ります。
 * 背景に写真を敷くこともできます(文字が読めるよう、自動で暗くします)。
 *
 * 使い方:
 *   <ChapterBreak number={2} title="表示ルールの穴" subtitle="なぜ「わからない」が生まれるのか" />
 *
 *   import factory from "./factory.jpg";   // 画像ファイルを import すると自動で最適化される
 *   <ChapterBreak number={3} title="工場で何が起きているか" image={factory} />
 */
import Image, { type StaticImageData } from "next/image";
import styles from "./ChapterBreak.module.css";

type Props = {
  title: string;
  /** 章番号(「02」のように表示) */
  number?: number | string;
  subtitle?: string;
  /** ページ内リンク用の ID */
  id?: string;
  /** 背景(画像がないとき) */
  tone?: "dark" | "light" | "accent";
  /** 背景の写真(import した画像、または public/ からのパス) */
  image?: StaticImageData | string;
  /** 背景の写真の説明(飾りなら空のまま) */
  imageAlt?: string;
  /** 写真のクレジット */
  credit?: string;
  /** full:画面の高さいっぱい / half:画面の半分 */
  height?: "full" | "half";
  align?: "center" | "left";
};

export default function ChapterBreak({
  title,
  number,
  subtitle,
  id,
  tone = "dark",
  image,
  imageAlt = "",
  credit,
  height = "full",
  align = "center",
}: Props) {
  const num = number === undefined ? "" : typeof number === "number" ? String(number).padStart(2, "0") : number;
  return (
    <div id={id} className={styles.break} data-tone={image ? "image" : tone} data-height={height} data-align={align}>
      {image && (
        <>
          <Image className={styles.bg} src={image} alt={imageAlt} fill sizes="100vw" />
          <div className={styles.shade} aria-hidden="true" />
        </>
      )}
      <div className={styles.text}>
        {num && <p className={styles.num}>{num}</p>}
        <p className={styles.title} role="heading" aria-level={2}>
          {title}
        </p>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      {credit && <p className={styles.credit}>{credit}</p>}
    </div>
  );
}
