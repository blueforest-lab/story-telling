/**
 * 数値・日付を日本語の書式で表示するための関数。
 * 本文やグラフのラベルでは、数値を直接表示せず必ずこれらを通してください。
 */

const LOCALE = "ja-JP";

/** 書式の名前。部品の format プロパティで使う */
export type NumberFormat = "number" | "percent" | "compact" | ((v: number) => string);

/**
 * 3桁区切りの数値。
 * @example formatNumber(1234567) // => "1,234,567"
 */
export function formatNumber(value: number | null | undefined, digits = 0): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  return value.toLocaleString(LOCALE, { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

/**
 * パーセント表示。0〜1 の割合を渡す。
 * @example formatPercent(0.354) // => "35%"
 */
export function formatPercent(ratio: number | null | undefined, digits = 0): string {
  if (ratio === null || ratio === undefined || Number.isNaN(ratio)) return "—";
  return (ratio * 100).toFixed(digits) + "%";
}

/**
 * 万・億を使った短い表記。
 * @example formatCompact(32000000) // => "3200万"
 */
export function formatCompact(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  return new Intl.NumberFormat(LOCALE, { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

/**
 * 符号付きの増減。
 * @example formatChange(12) // => "+12"
 */
export function formatChange(value: number | null | undefined, digits = 0): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  const s = formatNumber(Math.abs(value), digits);
  return value > 0 ? `+${s}` : value < 0 ? `−${s}` : s;
}

/** 'YYYY-MM-DD' を、時差の影響を受けずに Date にする */
export function parseDate(s: string): Date {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

/**
 * 日付を日本語にする。
 * long: 2026年11月25日 / short: 2026/11/25 / month: 2026年11月
 */
export function formatDate(date: string | Date, style: "long" | "short" | "month" = "long"): string {
  const d = typeof date === "string" ? parseDate(date) : date;
  if (Number.isNaN(d.getTime())) return "";
  if (style === "short") return d.toLocaleDateString(LOCALE, { year: "numeric", month: "2-digit", day: "2-digit" });
  if (style === "month") return d.toLocaleDateString(LOCALE, { year: "numeric", month: "long" });
  return d.toLocaleDateString(LOCALE, { year: "numeric", month: "long", day: "numeric" });
}

/** 書式の名前から、数値を文字にする関数を作る */
export function numberFormatter(format: NumberFormat | undefined, digits = 0): (v: number) => string {
  if (typeof format === "function") return format;
  if (format === "percent") return (v) => formatPercent(v, digits);
  if (format === "compact") return (v) => formatCompact(v);
  return (v) => formatNumber(v, digits);
}
