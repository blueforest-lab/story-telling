/**
 * この章の文章と数字(初期データ)。
 * Google ドキュメントを設定している場合は、そちらの内容が優先されます(docs/07)。
 * ⚠️ 数字はすべて「仮の数字」です。公開前に実際のデータに差し替えてください。
 */

/* ---------- 4. 「使いにくいところ」をさがすパート（探索パート） ---------- */
export const explore = {
  title: "使いにくいところを、さがしてみよう",
  intro: "ユナが入ったトイレを上から見た図です。丸いボタンを押してみてください。",
};

/** 見取り図の切り替えモード（before: 改善前 / after: 改善後） */
export type ExploreMode = "before" | "after";

/** 改善前・改善後それぞれのボタン表示と説明文 */
export const exploreModes: Record<
  ExploreMode,
  { label: string; badge: string; summary: string }
> = {
  before: {
    label: "改善前（いま）",
    badge: "改善前",
    summary: "使いにくいところが5つあります。丸い番号を押して確かめましょう。",
  },
  after: {
    label: "改善後（こうなる）",
    badge: "改善後",
    summary: "5つの工夫をすべて取り入れた状態です。図の変化を見比べてみましょう。",
  },
};

/** 探索パート内で使う見出し・ラベル（コンポーネントに直接文字を書かないため） */
export const exploreLabels = {
  switchGroupLabel: "改善前と改善後の切り替え",
  beforeHeading: "こまったこと",
  afterHeading: "こうすれば使いやすい",
  placeholder: "図の中の番号を押すと、ここに説明が出ます。",
};

/* 図の上に置く番号ボタン
 * x, y はトイレの見取り図（横100×縦75ドット）の中の位置です。
 */
export type Hotspot = {
  id: string;
  label: string;
  x: number;
  y: number;
  problem: string;
  idea: string;
};

export const hotspots: Hotspot[] = [
  {
    id: "door",
    label: "ドア",
    x: 50,
    y: 62,
    problem: "引き戸が重く、車いすに座ったままだと開けにくい。",
    idea: "軽い力で開く自動ドアや、ボタン式のドアにする。",
  },
  {
    id: "rail",
    label: "手すり",
    x: 12,
    y: 25,
    problem: "手すりが片側にしかなく、ユナが移りやすい側とは反対だった。",
    idea: "左右どちらからでも移れるように、両側に手すりをつける。",
  },
  {
    id: "mirror",
    label: "鏡",
    x: 82,
    y: 12,
    problem: "鏡の位置が高く、座ったままでは顔が映らない。",
    idea: "低い位置から映る鏡や、角度のついた鏡にする。",
  },
  {
    id: "button",
    label: "呼び出しボタン",
    x: 10,
    y: 52,
    problem: "呼び出しボタンが流すボタンと似ていて、まちがえて押してしまう。",
    idea: "色・形・位置をはっきり分け、文字と絵で示す。",
  },
  {
    id: "space",
    label: "広さ",
    x: 52,
    y: 40,
    problem: "荷物置きやベビーシートが出ていて、車いすで回転できない。",
    idea: "回転に必要な広さ（直径150cmほど）を空けておく。",
  },
];
