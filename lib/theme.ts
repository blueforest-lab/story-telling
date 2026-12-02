/**
 * JavaScript から使うデザインの設定(グラフの部品などが使います)。
 * 色は CSS 変数(styles/tokens.css・styles/theme-pixel.css)を参照するので、
 * テーマを変えるとグラフの色も自動で変わります。
 */

/** 系列色(順番に使う)。SVG の fill や style にそのまま渡せる */
export const palette = [1, 2, 3, 4, 5, 6].map((n) => `var(--series-${n})`);

/** 強調しない要素の色 */
export const muted = "var(--series-muted)";

/** 画面幅の区切り(px) */
export const breakpoints = {
  sm: 640,
  md: 900,
  lg: 1200,
} as const;

/** アニメーションの標準時間(ms) */
export const duration = 400;
