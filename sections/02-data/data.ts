/**
 * この章の文章と数字(初期データ)。
 * Google ドキュメントを設定している場合は、そちらの内容が優先されます(docs/07)。
 * ⚠️ 数字はすべて「仮の数字」です。公開前に実際のデータに差し替えてください。
 */

/* ---------- 3. データパート ----------
 * 棒グラフで見せる数字です。value を変えるとグラフの長さが自動で変わります。
 */
export type BarItem = {
  label: string;
  value: number;
  /** true にすると、そのバーだけ目立つ色になります */
  highlight?: boolean;
};

export type DataStep = {
  text: string;
  chartTitle: string;
  unit: string;
  bars: BarItem[];
  /** 出典や注記。未指定のときは「※ 仮の数字です」を表示する */
  note?: string;
};

export const dataSteps: DataStep[] = [
  {
    text: "ユナが行ったモールのこのフロアには、トイレの個室が25ある。そのうち車いすで入れるのは、たった1つ。（仮の数字）",
    chartTitle: "フロアにあるトイレの個室の数",
    unit: "室",
    bars: [
      { label: "一般の個室", value: 24 },
      { label: "車いすで入れる個室", value: 1, highlight: true },
    ],
  },
  {
    text: "その1つを使いたい人は、車いすの人だけではない。赤ちゃん連れ、お年寄り、人工肛門・人工膀胱の人（オストメイト）など、さまざまだ。（仮の数字）",
    chartTitle: "車いす対応トイレを使った人（100人あたり）",
    unit: "人",
    bars: [
      { label: "赤ちゃん連れ", value: 38 },
      { label: "お年寄り", value: 24 },
      { label: "車いすの人", value: 18, highlight: true },
      { label: "オストメイト", value: 6 },
      { label: "その他", value: 14 },
    ],
  },
  {
    text: "だから、待ち時間が長くなる。車いすの人がトイレの前で待った時間は、ほかの人のおよそ5倍だった。（仮の数字）",
    chartTitle: "トイレの前で待った時間（平均）",
    unit: "分",
    bars: [
      { label: "一般の個室を使う人", value: 2 },
      { label: "車いすの人", value: 11, highlight: true },
    ],
  },
];
