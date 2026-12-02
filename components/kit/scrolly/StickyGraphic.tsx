/**
 * 中身を画面に固定する枠。Scrolly を使わずに、自分で組み立てたいとき用です。
 * 親要素の高さの範囲内でだけ固定されます。
 *
 * 使い方:
 *   <div style={{ height: "300vh" }}>
 *     <StickyGraphic><MyChart /></StickyGraphic>
 *   </div>
 */
import type { ReactNode } from "react";

type Props = {
  /** 画面の上端からの位置(CSS の値) */
  top?: string;
  /** 固定する枠の高さ(CSS の値) */
  height?: string;
  children: ReactNode;
};

export default function StickyGraphic({ top = "0", height = "100svh", children }: Props) {
  return (
    <div style={{ position: "sticky", top, height, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {children}
    </div>
  );
}
