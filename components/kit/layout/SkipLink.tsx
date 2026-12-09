/**
 * キーボードで操作する人が、Tab キー1回で本文に移動できるリンク。
 * ふだんは見えず、フォーカスされたときだけ表示されます。app/layout.tsx に設置済みです。
 */
import styles from "./SkipLink.module.css";

export default function SkipLink({ target = "main", label = "本文へ移動" }: { target?: string; label?: string }) {
  return (
    <a className={styles.skip} href={`#${target}`}>
      {label}
    </a>
  );
}
