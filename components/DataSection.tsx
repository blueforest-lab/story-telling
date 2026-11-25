"use client";

/**
 * データパート：ScrollySection（土台）に、BarChart（棒グラフ）を組み合わせたもの。
 */
import ScrollySection from "@/components/ScrollySection/ScrollySection";
import BarChart from "@/components/BarChart/BarChart";
import {
  chapters as defaultChapters,
  dataSteps as defaultDataSteps,
  type DataStep,
} from "@/data/story";

type Props = {
  label?: string;
  steps?: DataStep[];
};

export default function DataSection({
  label = defaultChapters.data.label,
  steps = defaultDataSteps,
}: Props) {
  return (
    <ScrollySection
      label={label}
      steps={steps.map((s) => s.text)}
      renderGraphic={(i) => <BarChart data={steps[i] ?? steps[0]} />}
    />
  );
}
