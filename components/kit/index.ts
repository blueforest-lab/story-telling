/**
 * キットの部品の入り口。次のようにまとめて読み込めます:
 *
 *   import { Section, Prose, Scrolly, Step } from "@/components/kit";
 *
 * 部品を追加したら、ここにも1行追加してください(追加は統合担当のみ。AGENTS.md を参照)。
 * 使い方の実例は、開発サーバーの /catalog で見られます。
 */

// ---- ページの骨格 ----
export { default as Hero } from "./layout/Hero";
export { default as Byline } from "./layout/Byline";
export { default as Section } from "./layout/Section";
export { default as Prose } from "./layout/Prose";
export { default as Wide } from "./layout/Wide";
export { default as Methods } from "./layout/Methods";
export { default as Credits } from "./layout/Credits";
export { default as Footer } from "./layout/Footer";
export { default as Header } from "./layout/Header";
export { default as ChapterBreak } from "./layout/ChapterBreak";
export { default as ChapterNav } from "./layout/ChapterNav";
export { default as Reveal } from "./layout/Reveal";
export { default as TextVersionToggle } from "./layout/TextVersionToggle";
export { default as VisualOnly } from "./layout/VisualOnly";
export { default as TextOnly } from "./layout/TextOnly";
export { default as ReadingProgress } from "./layout/ReadingProgress";
export { default as ShareButtons } from "./layout/ShareButtons";
export { default as SkipLink } from "./layout/SkipLink";
export { default as Placeholder } from "./layout/Placeholder";

// ---- スクロールテリング ----
export { default as Scrolly, type ScrollyState } from "./scrolly/Scrolly";
export { default as Step } from "./scrolly/Step";
export { default as StickyGraphic } from "./scrolly/StickyGraphic";
export { default as ScrollProgress } from "./scrolly/ScrollProgress";
export { default as StepDebug } from "./scrolly/StepDebug";
