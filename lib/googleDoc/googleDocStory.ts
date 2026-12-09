/**
 * Google ドキュメント（リンク共有された文書）から、物語の文章や数字を読み込むモジュール。
 *
 * しくみ：
 *   1. 環境変数 STORY_GOOGLE_DOC_URL（または GOOGLE_DOC_URL）からドキュメント ID を取り出す
 *   2. Google ドキュメントのテキスト書き出し URL（/export?format=txt）から本文を取得する
 *   3. 決まった見出し・キーのルールに沿ってデータを組み立て、StoryData の形に整える
 *
 * 環境変数が未設定のときや、通信・書式に問題があったときは、
 * 安全のために data/story.ts の内容（defaultStoryData）をそのまま返します。
 */
import { cacheLife, cacheTag } from "next/cache";
import {
  defaultStoryData,
  type BarItem,
  type DataStep,
  type Hotspot,
  type SceneName,
  type StoryData,
  type StoryStep,
} from "@/data/story";

const VALID_SCENES: readonly SceneName[] = ["mall", "sign", "walk", "waiting", "inside"];

/** Google ドキュメントに何も書かれていない箇所を空白のまま扱うための空データ */
export const emptyStoryData: StoryData = {
  hero: { kicker: "", title: [], lead: "" },
  chapters: {
    story: { number: "", title: "", label: "" },
    data: { number: "", title: "", label: "" },
  },
  storySteps: [],
  dataSteps: [],
  explore: { title: "", intro: "" },
  hotspots: [],
  ending: { title: "", paragraphs: [], actionsTitle: "", actions: [] },
  credits: { note: "", madeBy: "" },
};

type SectionName =
  | "タイトル"
  | "章の見出し"
  | "物語"
  | "データ"
  | "探索"
  | "おわり"
  | "クレジット";

type Entry = { key: string; value: string };

/** どのキーなら「新しい項目の開始」とみなすか（本文中のコロンを誤判定しないため） */
const SECTION_KEYS: Record<SectionName, readonly string[]> = {
  タイトル: ["小見出し", "タイトル", "リード文"],
  章の見出し: [
    "物語の番号",
    "物語の見出し",
    "物語のラベル",
    "データの番号",
    "データの見出し",
    "データのラベル",
  ],
  物語: ["場面", "待ち時間", "文章"],
  データ: ["文章", "タイトル", "単位", "注記", "棒"],
  探索: ["見出し", "説明", "ID", "名前", "位置", "問題", "改善"],
  おわり: ["見出し", "本文", "できること見出し", "できること"],
  クレジット: ["注意書き", "制作"],
};

/**
 * Google ドキュメントの共有 URL または ID 文字列から、ドキュメント ID を取り出す。
 * 例: "https://docs.google.com/document/d/1AbCdEf.../edit?usp=sharing" -> "1AbCdEf..."
 */
export function extractGoogleDocId(urlOrId: string): string | null {
  const trimmed = urlOrId.trim();
  if (!trimmed) return null;

  const urlMatch = trimmed.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
  if (urlMatch) return urlMatch[1];

  // URL ではなく ID そのものが指定された場合
  if (/^[a-zA-Z0-9_-]{20,}$/.test(trimmed)) return trimmed;

  return null;
}

/**
 * テキストを行ごとに走査し、セクション名と「---」区切りのブロックごとの項目一覧に分解する。
 */
function splitIntoSections(rawText: string): Map<SectionName, Entry[][]> {
  // Google ドキュメントのテキスト書き出しには先頭 BOM や CRLF が含まれるため正規化する
  const normalized = rawText.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const lines = normalized.split("\n");

  const sections = new Map<SectionName, Entry[][]>();
  let currentSection: SectionName | null = null;
  let currentBlock: Entry[] = [];

  const pushBlock = () => {
    if (currentSection && currentBlock.length > 0) {
      const blocks = sections.get(currentSection) ?? [];
      blocks.push(currentBlock);
      sections.set(currentSection, blocks);
      currentBlock = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    // "//" で始まる行はメモ用のコメントとして読み飛ばす
    if (line.startsWith("//")) continue;

    // [セクション名] または 【セクション名】 の判定
    const sectionMatch = line.match(/^[\[【](.+?)[\]】]$/);
    if (sectionMatch) {
      const name = sectionMatch[1].trim() as SectionName;
      if (name in SECTION_KEYS) {
        pushBlock();
        currentSection = name;
        continue;
      }
    }

    if (!currentSection) continue;

    // "---" は次の項目（場面・グラフ・探索ポイント）への区切り
    if (/^-{3,}$/.test(line)) {
      pushBlock();
      continue;
    }

    // "キー: 値" または "キー：値" の形式か調べる
    const colonIndex = findFirstColon(line);
    if (colonIndex > 0) {
      const candidateKey = line.slice(0, colonIndex).trim();
      if (SECTION_KEYS[currentSection].includes(candidateKey)) {
        const value = line.slice(colonIndex + 1).trim();
        currentBlock.push({ key: candidateKey, value });
        continue;
      }
    }

    // キー行ではない場合：直前の項目の続き（複数行にわたる文章）としてつなげる
    if (currentBlock.length > 0 && line.length > 0) {
      const last = currentBlock[currentBlock.length - 1];
      last.value = last.value ? `${last.value}\n${line}` : line;
    }
  }

  pushBlock();
  return sections;
}

function findFirstColon(line: string): number {
  const half = line.indexOf(":");
  const full = line.indexOf("：");
  if (half === -1) return full;
  if (full === -1) return half;
  return Math.min(half, full);
}

/** ブロック内の項目から、最初に見つかったキーの値を返す */
function getFirst(entries: Entry[], key: string): string | undefined {
  return entries.find((e) => e.key === key)?.value;
}

/** ブロック内の項目から、同じキーの値をすべて配列で返す */
function getAll(entries: Entry[], key: string): string[] {
  return entries.filter((e) => e.key === key && e.value.length > 0).map((e) => e.value);
}

function parseHero(
  blocks: Entry[][] | undefined,
  fallback: StoryData["hero"],
): StoryData["hero"] {
  const entries = blocks?.flat() ?? [];
  if (entries.length === 0) return fallback;

  const kicker = getFirst(entries, "小見出し");
  const titleRaw = getFirst(entries, "タイトル");
  const lead = getFirst(entries, "リード文");

  const titleParts =
    titleRaw !== undefined
      ? titleRaw
          .split(/[/／\n]/)
          .map((part) => part.trim())
          .filter(Boolean)
      : fallback.title;

  return {
    kicker: kicker ?? fallback.kicker,
    title: titleParts,
    lead: lead ?? fallback.lead,
  };
}

function parseChapters(
  blocks: Entry[][] | undefined,
  fallback: StoryData["chapters"],
): StoryData["chapters"] {
  const entries = blocks?.flat() ?? [];
  if (entries.length === 0) return fallback;

  return {
    story: {
      number: getFirst(entries, "物語の番号") ?? fallback.story.number,
      title: getFirst(entries, "物語の見出し") ?? fallback.story.title,
      label: getFirst(entries, "物語のラベル") ?? fallback.story.label,
    },
    data: {
      number: getFirst(entries, "データの番号") ?? fallback.data.number,
      title: getFirst(entries, "データの見出し") ?? fallback.data.title,
      label: getFirst(entries, "データのラベル") ?? fallback.data.label,
    },
  };
}

function isSceneName(value: string): value is SceneName {
  return (VALID_SCENES as readonly string[]).includes(value);
}

function parseStorySteps(
  blocks: Entry[][] | undefined,
  fallback: StoryStep[],
): StoryStep[] {
  if (!blocks || blocks.length === 0) return fallback;

  const steps: StoryStep[] = [];
  for (const entries of blocks) {
    const rawText = getFirst(entries, "文章");
    const rawScene = getFirst(entries, "場面");
    const rawMinutes = getFirst(entries, "待ち時間");

    // 項目が1つもない空ブロックはスキップする
    if (rawText === undefined && rawScene === undefined && rawMinutes === undefined) continue;

    let scene: SceneName = "mall";
    if (rawScene) {
      if (isSceneName(rawScene)) {
        scene = rawScene;
      } else {
        console.warn(`[googleDocStory] 不明な場面名 "${rawScene}" のため "mall" として表示します。`);
      }
    }

    const parsedMinutes = rawMinutes !== undefined && rawMinutes !== "" ? Number(rawMinutes) : Number.NaN;

    const step: StoryStep = { scene, text: rawText ?? "" };
    if (Number.isFinite(parsedMinutes)) {
      step.minutes = parsedMinutes;
    }
    steps.push(step);
  }

  return steps;
}

/** "★車いすで入れる個室 = 1" のような1行から棒データを組み立てる */
function parseBarLine(raw: string): BarItem | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const eqMatch = trimmed.match(/^(.+?)\s*[=＝]\s*(-?\d+(?:\.\d+)?)$/);
  if (!eqMatch) return null;

  let label = eqMatch[1].trim();
  const value = Number(eqMatch[2]);
  if (!Number.isFinite(value)) return null;

  let highlight = false;
  if (label.startsWith("★") || label.startsWith("*")) {
    highlight = true;
    label = label.slice(1).trim();
  }

  return highlight ? { label, value, highlight } : { label, value };
}

function parseDataSteps(
  blocks: Entry[][] | undefined,
  fallback: DataStep[],
): DataStep[] {
  if (!blocks || blocks.length === 0) return fallback;

  const steps: DataStep[] = [];
  for (const entries of blocks) {
    const text = getFirst(entries, "文章") ?? "";
    const chartTitle = getFirst(entries, "タイトル") ?? "";
    const unit = getFirst(entries, "単位") ?? "";
    const note = getFirst(entries, "注記") ?? "";

    const bars = getAll(entries, "棒")
      .flatMap((line) => line.split("\n"))
      .map(parseBarLine)
      .filter((bar): bar is BarItem => bar !== null);

    // 意味のある内容が1つも書かれていない場合は追加しない
    if (!text && !chartTitle && bars.length === 0) continue;

    steps.push({ text, chartTitle, unit, bars, note });
  }

  return steps;
}

function parseExplore(
  blocks: Entry[][] | undefined,
  fallbackExplore: StoryData["explore"],
  fallbackHotspots: Hotspot[],
): { explore: StoryData["explore"]; hotspots: Hotspot[] } {
  if (!blocks || blocks.length === 0) {
    return { explore: fallbackExplore, hotspots: fallbackHotspots };
  }

  const allEntries = blocks.flat();
  const explore = {
    title: getFirst(allEntries, "見出し") ?? fallbackExplore.title,
    intro: getFirst(allEntries, "説明") ?? fallbackExplore.intro,
  };

  const hotspots: Hotspot[] = [];
  for (const entries of blocks) {
    const posRaw = getFirst(entries, "位置");
    if (!posRaw) continue;

    const coords = posRaw
      .split(/[,，\s]+/)
      .map((n) => Number(n.trim()))
      .filter((n) => Number.isFinite(n));

    if (coords.length < 2) continue;

    const id = getFirst(entries, "ID") || `spot-${hotspots.length + 1}`;
    const label = getFirst(entries, "名前") ?? "";
    const problem = getFirst(entries, "問題") ?? "";
    const idea = getFirst(entries, "改善") ?? "";

    hotspots.push({
      id,
      label,
      x: Math.round(coords[0]),
      y: Math.round(coords[1]),
      problem,
      idea,
    });
  }

  return { explore, hotspots };
}

function parseEnding(
  blocks: Entry[][] | undefined,
  fallback: StoryData["ending"],
): StoryData["ending"] {
  const entries = blocks?.flat() ?? [];
  if (entries.length === 0) return fallback;

  const title = getFirst(entries, "見出し") ?? fallback.title;
  const paragraphs = getAll(entries, "本文");
  const actionsTitle = getFirst(entries, "できること見出し") ?? fallback.actionsTitle;
  const actions = getAll(entries, "できること");

  return {
    title,
    paragraphs,
    actionsTitle,
    actions,
  };
}

function parseCredits(
  blocks: Entry[][] | undefined,
  fallback: StoryData["credits"],
): StoryData["credits"] {
  const entries = blocks?.flat() ?? [];
  if (entries.length === 0) return fallback;

  return {
    note: getFirst(entries, "注意書き") ?? fallback.note,
    madeBy: getFirst(entries, "制作") ?? fallback.madeBy,
  };
}

/**
 * テキスト形式のストーリー原稿を StoryData オブジェクトに変換する。
 * 書かれていない項目や空欄は、見本データで埋めずに空白（空文字・空配列）として扱う。
 */
export function parseStoryText(
  rawText: string,
  fallback: StoryData = emptyStoryData,
): StoryData {
  const sections = splitIntoSections(rawText);

  const hero = parseHero(sections.get("タイトル"), fallback.hero);
  const chapters = parseChapters(sections.get("章の見出し"), fallback.chapters);
  const storySteps = parseStorySteps(sections.get("物語"), fallback.storySteps);
  const dataSteps = parseDataSteps(sections.get("データ"), fallback.dataSteps);
  const { explore, hotspots } = parseExplore(
    sections.get("探索"),
    fallback.explore,
    fallback.hotspots,
  );
  const ending = parseEnding(sections.get("おわり"), fallback.ending);
  const credits = parseCredits(sections.get("クレジット"), fallback.credits);

  return {
    hero,
    chapters,
    storySteps,
    dataSteps,
    explore,
    hotspots,
    ending,
    credits,
  };
}

/**
 * 指定されたドキュメント ID の Google ドキュメントを取得して解析する。
 * Next.js の 'use cache' を使い、一定時間（minutes プロファイル）キャッシュします。
 */
async function fetchStoryByDocId(docId: string): Promise<StoryData> {
  "use cache";
  cacheLife("minutes");
  cacheTag("story");

  const exportUrl = `https://docs.google.com/document/d/${docId}/export?format=txt`;

  try {
    const response = await fetch(exportUrl, { redirect: "follow" });
    if (!response.ok) {
      console.warn(
        `[googleDocStory] Google ドキュメントの取得に失敗しました（HTTP ${response.status}）。初期データを使用します。`,
      );
      return defaultStoryData;
    }

    const contentType = response.headers.get("content-type") ?? "";
    const text = await response.text();

    // 非公開のドキュメントにアクセスすると、ログイン画面の HTML が返ることがある
    if (contentType.includes("text/html") || text.trimStart().startsWith("<")) {
      console.warn(
        "[googleDocStory] HTML が返されました。ドキュメントの共有設定が「リンクを知っている全員（閲覧者）」になっているか確認してください。",
      );
      return defaultStoryData;
    }

    return parseStoryText(text);
  } catch (error) {
    console.warn("[googleDocStory] Google ドキュメントの読み込み中にエラーが発生しました。", error);
    return defaultStoryData;
  }
}

/**
 * ページ表示に使うストーリーデータを取得する。
 * 環境変数 STORY_GOOGLE_DOC_URL（または GOOGLE_DOC_URL）が未設定なら、data/story.ts を返す。
 */
export async function getStoryData(): Promise<StoryData> {
  const configured =
    process.env.STORY_GOOGLE_DOC_URL ?? process.env.GOOGLE_DOC_URL ?? "";
  if (!configured.trim()) {
    return defaultStoryData;
  }

  const docId = extractGoogleDocId(configured);
  if (!docId) {
    console.warn(
      "[googleDocStory] Google ドキュメントの URL または ID を読み取れませんでした。初期データを使用します。",
    );
    return defaultStoryData;
  }

  return fetchStoryByDocId(docId);
}
