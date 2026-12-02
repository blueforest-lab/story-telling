/**
 * 主人公「ユナ」のドット絵。
 * <svg> の中で <Character x={40} y={100} /> のように使います。
 *
 * (x, y) は、絵の「左下」の位置です（y に床の高さを入れると、床の上に立ちます）。
 * 絵そのものは data/sprites.ts の minaSprite に文字で描いてあります。
 */
import PixelSprite from "@/components/pixel/PixelSprite";
import { minaFaces, minaSprite, palette } from "@/data/sprites";
import styles from "./Character.module.css";

export type Mood = keyof typeof minaFaces; // "happy" | "normal" | "worried"

type Props = {
  x: number;
  y: number;
  mood?: Mood;
};

export default function Character({ x, y, mood = "normal" }: Props) {
  const top = y - minaSprite.length; // 左下 → 左上に変換

  return (
    <g className={styles.mina} style={{ transform: `translate(${x}px, ${top}px)` }}>
      <PixelSprite sprite={minaSprite} />

      {/* 表情：顔の上にドットを重ねる */}
      {minaFaces[mood].map(([fx, fy, char]) => (
        <rect key={`${fx}-${fy}`} x={fx} y={fy} width={1} height={1} fill={palette[char]} />
      ))}
    </g>
  );
}
