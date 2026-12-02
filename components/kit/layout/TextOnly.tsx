"use client";

/**
 * テキスト版でだけ表示する部分。<VisualOnly> で隠した図の内容を文章で書きます。
 */
import type { ReactNode } from "react";
import { useTextMode } from "@/hooks/useTextMode";

export default function TextOnly({ children }: { children: ReactNode }) {
  const { enabled } = useTextMode();
  return enabled ? <>{children}</> : null;
}
