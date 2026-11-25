/**
 * トップページ（http://localhost:3000/ で表示されるページ）。
 *
 * ページ全体の「目次」のような役割です。
 * Google ドキュメントまたは data/story.ts からデータを読み込み、各パーツへ渡します。
 */
import type { Metadata } from "next";
import Hero from "@/components/Hero/Hero";
import StorySection from "@/components/StorySection";
import DataSection from "@/components/DataSection";
import ToiletChecker from "@/components/ToiletChecker/ToiletChecker";
import Ending from "@/components/Ending/Ending";
import { getStoryData } from "@/lib/googleDocStory";

export async function generateMetadata(): Promise<Metadata> {
  const story = await getStoryData();
  return {
    title: story.hero.title.join(""),
    description: story.hero.lead,
  };
}

export default async function Home() {
  const story = await getStoryData();

  return (
    <>
      {/* 画面上部の読み進みバー（CSS だけで動く。globals.css を参照） */}
      <div className="progress" aria-hidden="true" />

      <Hero hero={story.hero} />

      <main>
        {/* 1. 物語 */}
        <ChapterTitle number={story.chapters.story.number} title={story.chapters.story.title} />
        <StorySection label={story.chapters.story.label} steps={story.storySteps} />

        {/* 2. データ */}
        <ChapterTitle number={story.chapters.data.number} title={story.chapters.data.title} />
        <DataSection label={story.chapters.data.label} steps={story.dataSteps} />

        {/* 3. 体験 */}
        <ToiletChecker explore={story.explore} hotspots={story.hotspots} />

        {/* 4. おわりに */}
        <Ending ending={story.ending} credits={story.credits} />
      </main>
    </>
  );
}

/** 章の区切りに出す見出し */
function ChapterTitle({ number, title }: { number: string; title: string }) {
  return (
    <div className="chapter">
      <span className="chapter-number">Chapter {number}</span>
      <h2 className="chapter-title">{title}</h2>
    </div>
  );
}
