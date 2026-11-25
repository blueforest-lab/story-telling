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

/* ---------- 1. タイトル部分 ---------- */
export const hero = {
  kicker: "ある日のショッピングモールで",
  // 改行してよい位置で区切った配列にしておくと、変なところで折り返さない
  title: ["トイレは、", "ひとつだけ。"],
  lead: "車いすで暮らす大学生・ユナの、なんでもない休日。けれど彼女にとっては、トイレに行くことが小さな冒険になる。",
};

/* ---------- 章の見出し ----------
 * title は画面に出る見出し、label は読み上げソフト向けのセクション名です。
 */
export const chapters = {
  story: { number: "1", title: "ユナの休日", label: "ユナの物語" },
  data: { number: "2", title: "数字で見てみると", label: "データで見るトイレの問題" },
};

/* ---------- 2. 物語パート ----------
 * scene … 右側（スマホでは上側）の絵をどの場面にするか
 *   "mall"    : モールの通路
 *   "sign"    : 案内板を見ている
 *   "walk"    : 遠いトイレまで移動中
 *   "waiting" : 「使用中」のドアの前で待っている
 *   "inside"  : トイレの中
 * text  … 画面に出る文章
 */
export type SceneName = "mall" | "sign" | "walk" | "waiting" | "inside";

export type StoryStep = {
  scene: SceneName;
  text: string;
  /** waiting の場面で時計に表示する「待った時間（分）」 */
  minutes?: number;
};

export const storySteps: StoryStep[] = [
  {
    scene: "mall",
    text: "ユナは19歳。車いすで大学に通っている。今日は友だちと、駅前のショッピングモールに来た。",
  },
  {
    scene: "mall",
    text: "服を見て、クレープを食べて、たくさん笑った。そのとき、トイレに行きたくなった。",
  },
  {
    scene: "sign",
    text: "案内板を見る。車いすで入れるトイレは、このフロアにひとつだけ。しかも、いま来た道の反対側だ。",
  },
  {
    scene: "walk",
    text: "友だちに「先に行ってて」と言って、長い通路を進む。人の波をよけながら、5分かかった。",
  },
  {
    scene: "waiting",
    minutes: 0,
    text: "やっと着いた。でも、ドアには赤いランプ。「使用中」。",
  },
  {
    scene: "waiting",
    minutes: 15,
    text: "待つ。10分、15分。出てきたのは、ベビーカーを押したお父さんだった。誰も悪くない。トイレが足りないだけだ。",
  },
  {
    scene: "inside",
    text: "中に入ると、ドアは重く、手すりは使いたい側と反対。鏡は高すぎて、自分の顔が見えなかった。",
  },
];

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

/* ---------- 4. 「使いにくいところ」をさがすパート（探索パート） ---------- */
export const explore = {
  title: "使いにくいところを、さがしてみよう",
  intro: "ユナが入ったトイレを上から見た図です。丸いボタンを押してみてください。",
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

/* ---------- 5. おわりのパート ---------- */
export const ending = {
  title: "ユナが、声をあげた日",
  paragraphs: [
    "家に帰ったユナは、モールのホームページから意見を送った。「車いすで入れるトイレを、もうひとつ増やしてほしい」。",
    "返事が来たのは1か月後。次の改装で、反対側の通路にもう1つつくることが決まったという。小さな一歩。でも、たしかな一歩だ。",
  ],
  actionsTitle: "わたしたちにできること",
  actions: [
    "車いすで入れるトイレは、必要な人を優先する。一般のトイレが使えるなら、そちらを使う。",
    "お店や施設で「使いにくい」と感じたら、意見を届ける。",
    "まちを歩くときに、段差やトイレの場所に目を向けてみる。",
  ],
};

export const credits = {
  note: "この作品はフィクションです。登場する人物・施設・数字はすべて架空のもので、実際の調査結果ではありません。",
  madeBy: "制作：blueforest-lab",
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
