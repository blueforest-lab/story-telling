/**
 * 本文の段落を、読みやすい行幅(日本語で1行約36字)にそろえる枠。
 * 中に書いた p・h3・ul・ol・blockquote に、自動で本文用のスタイルが付きます。
 *
 * 使い方:
 *   <Prose>
 *     <p>1段落目。</p>
 *     <h3>小見出し</h3>
 *   </Prose>
 */
import type { ReactNode } from "react";
import styles from "./Prose.module.css";

type Props = {
  /** 文字の大きさ。導入部などは "lg" */
  size?: "base" | "lg";
  children: ReactNode;
};

export default function Prose({ size = "base", children }: Props) {
  return (
    <div className={styles.prose} data-size={size}>
      {children}
    </div>
  );
}
