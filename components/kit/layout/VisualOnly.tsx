"use client";

/**
 * 通常版でだけ表示する部分(図・アニメーションなど)。テキスト版では消えます。
 * 対になる <TextOnly> に、同じ内容を文章で書いてください。
 *
 * 使い方:
 *   <VisualOnly><LineChart … /></VisualOnly>
 *   <TextOnly><Prose><p>2020年以降に急増した。</p></Prose></TextOnly>
 */
import type { ReactNode } from "react";
import { useTextMode } from "@/hooks/useTextMode";

export default function VisualOnly({ children }: { children: ReactNode }) {
  const { enabled } = useTextMode();
  return enabled ? null : <>{children}</>;
}
