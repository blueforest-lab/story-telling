/**
 * この章の文章と数字(初期データ)。
 * Google ドキュメントを設定している場合は、そちらの内容が優先されます(docs/07)。
 * ⚠️ 数字はすべて「仮の数字」です。公開前に実際のデータに差し替えてください。
 */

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
