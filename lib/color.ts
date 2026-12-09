import { muted, palette } from "./theme";

/** 色の指定:1〜6 の番号(系列色)、"muted"(灰色)、または CSS の色 */
export type ColorInput = number | string;

/**
 * 色の指定を CSS の値に変換する。
 * @example resolveColor(2) // => "var(--series-2)"
 * @example resolveColor("#ff0000") // => "#ff0000"
 */
export function resolveColor(color: ColorInput | undefined, fallback = "var(--color-accent)"): string {
  if (color === undefined || color === "") return fallback;
  if (typeof color === "number") return palette[(color - 1 + palette.length) % palette.length];
  if (/^[1-6]$/.test(color)) return `var(--series-${color})`;
  if (color === "muted") return muted;
  return color;
}

/**
 * 系列(カテゴリ)ごとの色を決める関数を作る。
 * @param keys 系列名の一覧(この順に系列色を割り当てる)
 * @param colors 系列ごとの色の指定
 * @param highlight 強調する系列。指定すると、それ以外は灰色になる
 */
export function seriesColor(
  keys: string[],
  colors: Record<string, ColorInput> = {},
  highlight: string[] = [],
): (key: string) => string {
  const map = new Map<string, string>();
  keys.forEach((k, i) => map.set(k, colors[k] !== undefined ? resolveColor(colors[k]) : palette[i % palette.length]));
  const hl = new Set(highlight);
  return (k) => (hl.size && !hl.has(k) ? muted : (map.get(k) ?? muted));
}

/** 強調されているか(強調の指定がなければすべて true) */
export function isFocused(key: string, highlight: string[] | undefined): boolean {
  return !highlight || highlight.length === 0 || highlight.includes(key);
}
