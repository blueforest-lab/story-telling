"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 要素が画面に入ったかどうかを返すフック。一度画面に入ったら true のままになります。
 * 「画面に入ったらアニメーションを始める」ときに使います。
 *
 * 使い方:
 *   const [ref, inView] = useInView<HTMLDivElement>();
 *   <div ref={ref}>{inView ? "見えた" : "まだ"}</div>
 */
export function useInView<T extends Element>(
  options: { rootMargin?: string; once?: boolean } = {},
): [React.RefObject<T | null>, boolean] {
  const { rootMargin = "0px 0px -15% 0px", once = true } = options;
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    // IntersectionObserver がない古いブラウザでは、最初から見えている扱いにする
    if (typeof IntersectionObserver === "undefined") {
      queueMicrotask(() => setInView(true));
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin, once]);

  return [ref, inView];
}
