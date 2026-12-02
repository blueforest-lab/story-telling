"use client";

import { useSyncExternalStore } from "react";

/**
 * 利用者が OS で「視差効果を減らす(動きを減らす)」を設定しているかを返すフック。
 * アニメーションを作るときは、これが true なら動きを止めるか、すぐに切り替えます。
 *
 * 使い方:
 *   const reduced = useReducedMotion();
 *   const ms = reduced ? 0 : 600;
 */
const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
