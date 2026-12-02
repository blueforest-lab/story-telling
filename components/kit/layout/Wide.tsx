/**
 * 図や画像を、本文より広く(または画面いっぱいに)見せるための枠。
 *
 * 使い方:
 *   <Wide width="wide"><LineChart … /></Wide>
 *   <Wide width="full" padded={false}><Figure … /></Wide>
 */
import type { ReactNode } from "react";
import styles from "./Wide.module.css";

type Props = {
  /** prose:本文と同じ / wide:約960px / max:約1280px / full:画面いっぱい */
  width?: "prose" | "wide" | "max" | "full";
  /** 左右に余白を付けるか(写真を端まで見せるときは false) */
  padded?: boolean;
  children: ReactNode;
};

export default function Wide({ width = "wide", padded = true, children }: Props) {
  return (
    <div className={styles.wide} data-width={width} data-padded={padded}>
      {children}
    </div>
  );
}
