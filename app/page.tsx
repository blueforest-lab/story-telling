/**
 * トップページ（http://localhost:3000/ で表示されるページ）。
 *
 * ページ全体の「目次」のような役割です。章(sections/ の中)を上から順に並べます。
 * ここを編集するのは統合担当だけです。
 * Google ドキュメントまたは data/story.ts からデータを読み込み、各パーツへ渡します。
 */
import type { Metadata } from "next";
import Hero from "@/sections/00-hero/Hero";
import StorySection from "@/sections/01-story/StorySection";
import DataSection from "@/sections/02-data/DataSection";
import ToiletChecker from "@/sections/03-explore/ToiletChecker/ToiletChecker";
import Ending from "@/sections/04-ending/Ending";
import { getStoryData } from "@/lib/googleDoc/googleDocStory";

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

      <main id="main">
        {/* 1. 物語 */}
        <ChapterTitle number={story.chapters.story.number} title={story.chapters.story.title} />
        <StorySection label={story.chapters.story.label} steps={story.storySteps} />

        {/* 2. データ */}
        <ChapterTitle number={story.chapters.data.number} title={story.chapters.data.title} />
        <DataSection label={story.chapters.data.label} steps={story.dataSteps} />

        {/* 3. 体験 */}
        <ToiletChecker
          explore={story.explore}
          hotspots={story.hotspots}
          show3D={process.env.TOILET_3D_ENABLED === "1"}
        />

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
