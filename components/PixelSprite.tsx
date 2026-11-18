/**
 * 文字の地図（data/sprites.ts）から、ドット絵を描く部品。
 * <svg> の中で <PixelSprite sprite={minaSprite} x={10} y={20} /> のように使います。
 *
 * 1ドットずつ四角を作ると数が多くなるので、
 * 横にとなり合った同じ色のドットは、1本の長い四角にまとめています。
 */
import { palette } from "@/data/sprites";

type Props = {
  /** 文字の地図（1文字 ＝ 1ドット） */
  sprite: string[];
  /** 左上の位置（ドット単位） */
  x?: number;
  y?: number;
  /** 一部の色だけ変えたいとき。例：{ X: "#b9a3d6" } */
  colors?: Record<string, string>;
  /** 拡大する倍率（整数）。2 にすると 1ドットが 2×2 になる */
  scale?: number;
};

export default function PixelSprite({ sprite, x = 0, y = 0, colors = {}, scale = 1 }: Props) {
  const rects = [];

  for (let row = 0; row < sprite.length; row++) {
    const line = sprite[row];
    let col = 0;
    while (col < line.length) {
      const char = line[col];
      // 同じ文字がいくつ続くか数える
      let length = 1;
      while (line[col + length] === char) length++;

      if (char !== ".") {
        rects.push(
          <rect
            key={`${row}-${col}`}
            x={x + col * scale}
            y={y + row * scale}
            width={length * scale}
            height={scale}
            fill={colors[char] ?? palette[char]}
          />,
        );
      }
      col += length;
    }
  }

  return <g>{rects}</g>;
}
