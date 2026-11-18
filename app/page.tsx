/**
 * トップページ（http://localhost:3000/ で表示されるページ）。
 *
 * ページ全体の「目次」のような役割です。
 * 各パートの中身は components/ フォルダの部品に任せ、ここでは並べる順番だけを決めています。
 */
import Hero from "@/components/Hero/Hero";
import StorySection from "@/components/StorySection";
import DataSection from "@/components/DataSection";
import ToiletChecker from "@/components/ToiletChecker/ToiletChecker";
import Ending from "@/components/Ending/Ending";
import { chapters } from "@/data/story";

export default function Home() {
  return (
    <>
      {/* 画面上部の読み進みバー（CSS だけで動く。globals.css を参照） */}
      <div className="progress" aria-hidden="true" />

      <Hero />

      <main>
        {/* 1. 物語 */}
        <ChapterTitle number={chapters.story.number} title={chapters.story.title} />
        <StorySection />

        {/* 2. データ */}
        <ChapterTitle number={chapters.data.number} title={chapters.data.title} />
        <DataSection />

        {/* 3. 体験 */}
        <ToiletChecker />

        {/* 4. おわりに */}
        <Ending />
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
