"use client";

/**
 * 物語パート：ScrollySection（土台）に、Stage（絵）を組み合わせたもの。
 * "use client" が必要なのは、renderGraphic に「関数」を渡しているためです。
 */
import ScrollySection from "@/components/ScrollySection/ScrollySection";
import Stage from "@/components/Stage/Stage";
import {
  chapters as defaultChapters,
  storySteps as defaultStorySteps,
  type StoryStep,
} from "@/data/story";

type Props = {
  label?: string;
  steps?: StoryStep[];
};

export default function StorySection({
  label = defaultChapters.story.label,
  steps = defaultStorySteps,
}: Props) {
  return (
    <ScrollySection
      label={label}
      steps={steps.map((s) => s.text)}
      renderGraphic={(i) => <Stage step={steps[i] ?? steps[0]} />}
    />
  );
}
