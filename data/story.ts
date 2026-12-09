/**
 * ============================================================
 *  ストーリーの文章と数字は、すべてこのファイルにまとめています。
 *  「文章を直したい」「数字を変えたい」ときは、まずここを編集しましょう。
 *  画面の見た目（components/ の中）を触らなくても内容を変えられます。
 *
 *  ⚠️ ここにある数字はすべて「仮の数字」です。
 *     公開する前に、実際の調査データに差し替えてください。
 * ============================================================
 */

/*
 *  各章の文章・数字は、章のフォルダ(sections/〇〇/data.ts)に分けて置いています。
 *  このファイルは、それらを1つにまとめて、ページや Google ドキュメント連携に渡す役目です。
 *  (みんなが同じファイルを編集してぶつからないように、章ごとに分けています)
 */
import { hero } from "@/sections/00-hero/data";
import { storySteps, type SceneName, type StoryStep } from "@/sections/01-story/data";
import { dataSteps, type BarItem, type DataStep } from "@/sections/02-data/data";
import {
  explore,
  exploreLabels,
  exploreModes,
  hotspots,
  type ExploreMode,
  type Hotspot,
} from "@/sections/03-explore/data";
import { ending, credits } from "@/sections/04-ending/data";

export {
  hero,
  storySteps,
  dataSteps,
  explore,
  exploreLabels,
  exploreModes,
  hotspots,
  ending,
  credits,
};
export type { SceneName, StoryStep, BarItem, DataStep, ExploreMode, Hotspot };

/* ---------- 章の見出し ----------
 * title は画面に出る見出し、label は読み上げソフト向けのセクション名です。
 */
export const chapters = {
  story: { number: "1", title: "ユナの休日", label: "ユナの物語" },
  data: { number: "2", title: "数字で見てみると", label: "データで見るトイレの問題" },
};

/** サイト全体の文章・数字データの型（外部ドキュメント読込でも同じ形を使う） */
export type StoryData = {
  hero: typeof hero;
  chapters: typeof chapters;
  storySteps: StoryStep[];
  dataSteps: DataStep[];
  explore: typeof explore;
  hotspots: Hotspot[];
  ending: typeof ending;
  credits: typeof credits;
};

/** 外部ドキュメントが未設定・取得失敗のときに使う初期データ */
export const defaultStoryData: StoryData = {
  hero,
  chapters,
  storySteps,
  dataSteps,
  explore,
  hotspots,
  ending,
  credits,
};
};
