"use client";

import { useEffect, useRef, useState } from "react";

/**
 * スクロールして「いま画面のまん中にある段落は何番目か」を調べるフック。
 *
 * 使い方：
 *   const { containerRef, activeIndex } = useActiveStep();
 *   <div ref={containerRef}>
 *     <p data-step="0">...</p>
 *     <p data-step="1">...</p>
 *   </div>
 *
 * しくみ：
 *   ブラウザに最初から入っている IntersectionObserver という機能を使い、
 *   「画面のまん中の線」を段落が横切ったら、その段落の番号を activeIndex に入れます。
 *   scroll イベントを毎回計算するより軽く、スマホでもなめらかに動きます。
 */
export function useActiveStep() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const steps = container.querySelectorAll<HTMLElement>("[data-step]");

    // 判定する線の高さ：PC は画面のまん中、スマホは上半分に絵があるので下寄り（上から70%）
    const isWide = window.matchMedia("(min-width: 900px)").matches;
    const rootMargin = isWide ? "-50% 0px -50% 0px" : "-70% 0px -30% 0px";

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveIndex(Number(entry.target.getAttribute("data-step")));
          }
        });
      },
      // 画面の上と下を削って「1本の線」にし、その線を段落が横切ったかで判定する
      { rootMargin },
    );

    steps.forEach((step) => observer.observe(step));

    // 画面から消えるときは観察をやめる（お片づけ）
    return () => observer.disconnect();
  }, []);

  return { containerRef, activeIndex };
}
