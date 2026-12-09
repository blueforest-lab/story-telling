"use client";

/**
 * 物語パート:キットの Scrolly(スクロールテリングの土台)に、Stage(場面の絵)を組み合わせたもの。
 * "use client" が必要なのは、graphic に「関数」を渡しているためです。
 */
import { Scrolly, Step } from "@/components/kit";
import Stage from "./Stage/Stage";
import { chapters as defaultChapters } from "@/data/story";
import { storySteps as defaultStorySteps, type StoryStep } from "./data";

type Props = {
  label?: string;
  steps?: StoryStep[];
};

export default function StorySection({ label = defaultChapters.story.label, steps = defaultStorySteps }: Props) {
  if (steps.length === 0) return null;

  return (
    <Scrolly label={label} graphic={({ step }) => <Stage step={steps[step] ?? steps[0]} />}>
      {steps.map((s, i) => (
        <Step key={i}>
          <p>{s.text}</p>
        </Step>
      ))}
    </Scrolly>
  );
}
