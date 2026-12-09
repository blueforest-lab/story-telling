"use client";

import { useEffect, useRef, useState } from "react";

/**
 * スクロールに合わせて計算し直すためのフック(キットの内部用)。
 * スクロールや画面の大きさが変わるたびに measure を呼び、その結果を返します。
 * 1回の描画につき1回だけ計算し、結果が変わらなければ再描画しないので、スクロールが重くなりません。
 */
export function useScrollMeasure<T>(measure: () => T, initial: T): T {
  const [value, setValue] = useState<T>(initial);
  // 最新の measure 関数を覚えておく(スクロールのたびに登録し直さないため)
  const measureRef = useRef(measure);
  useEffect(() => {
    measureRef.current = measure;
  });

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next = measureRef.current();
        setValue((prev) => (shallowEqual(prev, next) ? prev : next));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return value;
}

/** 数値や、数値だけを持つオブジェクトが同じかどうか */
function shallowEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
  const ka = Object.keys(a);
  if (ka.length !== Object.keys(b).length) return false;
  return ka.every((k) => Object.is((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]));
}
