"use client";

/**
 * データパート:キットの Scrolly(スクロールテリングの土台)に、DataBars(棒グラフ)を組み合わせたもの。
 */
import { Scrolly, Step } from "@/components/kit";
import DataBars from "./DataBars/DataBars";
import { chapters as defaultChapters } from "@/data/story";
import { dataSteps as defaultDataSteps, type DataStep } from "./data";

type Props = {
  label?: string;
  steps?: DataStep[];
};

export default function DataSection({ label = defaultChapters.data.label, steps = defaultDataSteps }: Props) {
  if (steps.length === 0) return null;

  return (
    <Scrolly label={label} graphic={({ step }) => <DataBars data={steps[step] ?? steps[0]} />}>
      {steps.map((s, i) => (
        <Step key={i}>
          <p>{s.text}</p>
        </Step>
      ))}
    </Scrolly>
  );
}
