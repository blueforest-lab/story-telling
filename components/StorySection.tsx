"use client";

/**
 * 物語パート：ScrollySection（土台）に、Stage（絵）を組み合わせたもの。
 * "use client" が必要なのは、renderGraphic に「関数」を渡しているためです。
 */
import ScrollySection from "@/components/ScrollySection/ScrollySection";
import Stage from "@/components/Stage/Stage";
import { chapters, storySteps } from "@/data/story";

export default function StorySection() {
  return (
    <ScrollySection
      label={chapters.story.label}
      steps={storySteps.map((s) => s.text)}
      renderGraphic={(i) => <Stage step={storySteps[i]} />}
    />
  );
}
