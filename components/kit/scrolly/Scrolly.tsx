"use client";

/**
 * スクロールテリングの本体。文章(Step)がスクロールで流れ、図(graphic)は画面に固定されます。
 * 今どの Step を読んでいるか(step)と、その Step の中でどこまで進んだか(progress: 0〜1)を
 * graphic に渡すので、それに合わせて図を変えます。
 *
 * 使い方:
 *   <Scrolly label="ユナの物語" graphic={({ step }) => <Stage step={steps[step]} />}>
 *     {steps.map((s, i) => <Step key={i}>{s.text}</Step>)}
 *   </Scrolly>
 *
 * - step は 0 から始まります(最初の Step に届く前も 0 として扱います)
 * - Step は Scrolly の直下に並べてください(map で並べるのは OK)
 */
import { Children, useRef, type ReactNode } from "react";
import { useScrollMeasure } from "@/hooks/useScrollMeasure";
import { useViewport } from "@/hooks/useViewport";
import { ScrollyContext, StepIndexContext } from "./ScrollyContext";
import StepDebug from "./StepDebug";
import styles from "./Scrolly.module.css";

export type ScrollyState = { step: number; progress: number };

type Props = {
  /** PC(幅 900px 以上)での配置。right:図が右 / left:図が左 / overlay・center:図の上を文章が流れる */
  layout?: "right" | "left" | "overlay" | "center";
  /** スマホでの配置。top:上に図を固定して下を文章が流れる / overlay:図の上を文章カードが流れる */
  mobileLayout?: "top" | "overlay";
  /** 段落を「読んでいる」と判定する線の位置(PC。画面の上から何割か) */
  offset?: number;
  /** 判定の線の位置(スマホ)。top では図が上にあるので、下寄りにする */
  mobileOffset?: number;
  /** スクリーンリーダー向けの、このセクションの名前 */
  label?: string;
  /** 判定の線と step・progress を画面に表示する(開発用。公開前に外す) */
  debug?: boolean;
  /** 固定表示する図。今の step と progress を受け取る */
  graphic: (state: ScrollyState) => ReactNode;
  /** Step を並べる */
  children: ReactNode;
};

export default function Scrolly({
  layout = "right",
  mobileLayout = "top",
  offset = 0.5,
  mobileOffset = 0.7,
  label,
  debug = false,
  graphic,
  children,
}: Props) {
  const stepsRef = useRef<HTMLDivElement>(null);
  const { isDesktop } = useViewport();
  const line = isDesktop ? offset : mobileOffset;
  const effectiveLayout = isDesktop ? layout : mobileLayout;

  const state = useScrollMeasure<ScrollyState>(
    () => {
      const els = stepsRef.current ? [...stepsRef.current.querySelectorAll("[data-kit-step]")] : [];
      const y = window.innerHeight * line;
      let index = -1;
      els.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= y) index = i;
      });
      if (index < 0) return { step: 0, progress: 0 };
      const top = els[index].getBoundingClientRect().top;
      const next = els[index + 1];
      const end = next ? next.getBoundingClientRect().top : els[index].getBoundingClientRect().bottom;
      return { step: index, progress: Math.min(1, Math.max(0, (y - top) / Math.max(1, end - top))) };
    },
    { step: 0, progress: 0 },
  );

  return (
    <ScrollyContext.Provider value={{ active: state.step, layout: effectiveLayout }}>
      <section className={styles.scrolly} data-layout={effectiveLayout} aria-label={label}>
        <div className={styles.graphic}>
          <div className={styles.sticky}>{graphic(state)}</div>
        </div>
        <div className={styles.steps} ref={stepsRef}>
          {Children.toArray(children).map((child, i) => (
            <StepIndexContext.Provider key={i} value={i}>
              {child}
            </StepIndexContext.Provider>
          ))}
        </div>
      </section>
      {debug && <StepDebug step={state.step} progress={state.progress} offset={line} />}
    </ScrollyContext.Provider>
  );
}
