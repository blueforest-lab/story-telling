"use client";

/**
 * 図のある版と、文章だけで読めるテキスト版を切り替えるボタン。
 * 切り替えに反応させたい部分は <VisualOnly> と <TextOnly> で包みます。
 */
import { useTextMode } from "@/hooks/useTextMode";
import styles from "./TextVersionToggle.module.css";

type Props = {
  toText?: string;
  toVisual?: string;
};

export default function TextVersionToggle({ toText = "テキスト版で読む", toVisual = "図のある版に戻る" }: Props) {
  const { enabled, toggle } = useTextMode();
  return (
    <button type="button" className={styles.toggle} aria-pressed={enabled} onClick={toggle}>
      {enabled ? toVisual : toText}
    </button>
  );
}
