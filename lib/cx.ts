/**
 * class 名をつなげる小さな関数。false や undefined は無視される。
 * @example cx(styles.box, active && styles.active) // => "box active"(active が true のとき)
 */
export function cx(...names: (string | false | null | undefined)[]): string {
  return names.filter(Boolean).join(" ");
}
