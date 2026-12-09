"use client";

/** カタログ「2. スクロールテリング」の実例 */
import CatalogEntry from "./CatalogEntry";
import { Scrolly, Step, ScrollProgress } from "@/components/kit";
import demo from "./demo.module.css";

const colors = ["var(--series-muted)", "var(--series-1)", "var(--series-2)", "var(--series-3)"];

export default function ScrollyDemos() {
  return (
    <>
      <CatalogEntry
        name="Scrolly / Step"
        description="スクロールテリングの本体。図(graphic)は画面に固定され、Step がスクロールで流れます。graphic は今の段落の番号(step)と、その段落内の進み具合(progress: 0〜1)を受け取るので、それに合わせて図を変えます。PC では左右、スマホでは上に図を固定します。実際にスクロールして試してください。"
        code={`
<Scrolly label="ユナの物語" graphic={({ step, progress }) => <MyChart step={step} />}>
  <Step><p>1つ目の文章</p></Step>
  <Step><p>2つ目の文章</p></Step>
  <Step><p>3つ目の文章</p></Step>
</Scrolly>

// 文章が配列のとき
<Scrolly graphic={({ step }) => <Stage step={steps[step]} />}>
  {steps.map((s, i) => <Step key={i}><p>{s.text}</p></Step>)}
</Scrolly>

// 開発中は debug を付けると、判定の線と step・progress が表示される
<Scrolly debug graphic={…}>…</Scrolly>`}
        props={[
          { name: "graphic", type: "({ step, progress }) => ReactNode", description: "固定表示する図(必須)" },
          { name: "layout", type: '"right" | "left" | "overlay" | "center"', default: '"right"', description: "PC での図の位置" },
          { name: "mobileLayout", type: '"top" | "overlay"', default: '"top"', description: "スマホでの配置" },
          { name: "offset / mobileOffset", type: "number", default: "0.5 / 0.7", description: "判定の線の位置(画面の上から何割か)" },
          { name: "label", type: "string", description: "読み上げ用のセクション名" },
          { name: "debug", type: "boolean", default: "false", description: "判定の線を表示(公開前に外す)" },
          { name: "Step: variant", type: '"card" | "plain"', default: '"card"', description: "カード枠の有無" },
        ]}
      >
        <Scrolly
          graphic={({ step, progress }) => (
            <div className={demo.stage} style={{ background: colors[(step + 1) % colors.length] }}>
              <p>step = {step}</p>
              <p>progress = {progress.toFixed(2)}</p>
            </div>
          )}
        >
          <Step>
            <p>1つ目。図の色が変わります。</p>
          </Step>
          <Step>
            <p>2つ目。また変わります。</p>
          </Step>
          <Step>
            <p>3つ目。</p>
          </Step>
        </Scrolly>
      </CatalogEntry>

      <CatalogEntry
        name="ScrollProgress"
        description="スクロール量をそのまま 0〜1 の数値に変えます。中身は画面に固定され、length の分だけスクロールする間に progress が 0 から 1 に進みます。"
        code={`
<ScrollProgress length="250vh">
  {(progress) => <p>{Math.round(progress * 100)}%</p>}
</ScrollProgress>`}
        props={[
          { name: "length", type: "string", default: '"300vh"', description: "スクロールする長さ" },
          { name: "children", type: "(progress) => ReactNode", description: "進み具合を受け取って描く内容" },
        ]}
      >
        <ScrollProgress length="200vh">
          {(progress) => (
            <>
              <div className={demo.track}>
                <div className={demo.fill} style={{ transform: `scaleX(${progress})` }} />
              </div>
              <p className={demo.pct}>{Math.round(progress * 100)}%</p>
            </>
          )}
        </ScrollProgress>
      </CatalogEntry>

      <CatalogEntry
        name="StickyGraphic / StepDebug"
        description="StickyGraphic は中身を画面に固定する枠(Scrolly を使わず自分で組み立てたいとき用)。StepDebug は判定の線を表示する開発用の部品で、ふつうは <Scrolly debug> で出します。"
        code={`
<div style={{ height: "300vh" }}>
  <StickyGraphic><MyChart /></StickyGraphic>
</div>`}
      />
    </>
  );
}
