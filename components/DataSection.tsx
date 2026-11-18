"use client";

/**
 * データパート：ScrollySection（土台）に、BarChart（棒グラフ）を組み合わせたもの。
 */
import ScrollySection from "@/components/ScrollySection/ScrollySection";
import BarChart from "@/components/BarChart/BarChart";
import { chapters, dataSteps } from "@/data/story";

export default function DataSection() {
  return (
    <ScrollySection
      label={chapters.data.label}
      steps={dataSteps.map((s) => s.text)}
      renderGraphic={(i) => <BarChart data={dataSteps[i]} />}
    />
  );
}
