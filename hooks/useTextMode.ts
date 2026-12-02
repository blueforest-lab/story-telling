"use client";

import { useSyncExternalStore } from "react";

/**
 * 「テキスト版」表示モード(図の代わりに文章だけで読める版)。
 * URL に ?text=1 を付けて開くと、最初からテキスト版になります。
 *
 * 使い方:
 *   const { enabled, toggle } = useTextMode();
 *
 * ふつうは部品の <VisualOnly> と <TextOnly> を使えば、自分で呼ぶ必要はありません。
 */
const listeners = new Set<() => void>();
let enabled: boolean | null = null;

function current(): boolean {
  if (enabled === null) {
    enabled = new URLSearchParams(window.location.search).get("text") === "1";
  }
  return enabled;
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

function toggle() {
  enabled = !current();
  // URL も書き換えておくと、そのまま共有できる
  const url = new URL(window.location.href);
  if (enabled) url.searchParams.set("text", "1");
  else url.searchParams.delete("text");
  window.history.replaceState(window.history.state, "", url);
  listeners.forEach((l) => l());
}

export function useTextMode() {
  const value = useSyncExternalStore(subscribe, current, () => false);
  return { enabled: value, toggle };
}
