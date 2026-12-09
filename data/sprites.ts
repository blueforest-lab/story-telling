/**
 * ============================================================
 *  ドット絵（スプライト）の設計図
 *
 *  1文字 ＝ 1ドット です。文字ごとに色が決まっています（下の palette）。
 *  「.」は透明（何も描かない）です。
 *
 *  ここの文字を書きかえるだけで、絵を直せます。
 *  1行の文字数は、すべての行でそろえてください。
 * ============================================================
 */

/** 文字 → 色 の対応表 */
export const palette: Record<string, string> = {
  K: "#2b2b2b", // かみの毛・黒
  S: "#f2c7a5", // はだ
  E: "#2b2b2b", // 目
  R: "#e2674a", // ユナの服
  r: "#b84a33", // ユナの服（かげ）
  P: "#3d4f7a", // ズボン
  k: "#1c1c1c", // くつ
  W: "#3a5a78", // 車いす
  H: "#c9d6df", // 車輪のじく
  M: "#a0453a", // 口
  m: "#f29a8a", // ほっぺ
  B: "#4a90d9", // あせ
  O: "#ffffff", // 白
  G: "#9aa9b3", // 灰色（ふち）
  g: "#e4eaee", // 明るい灰色
  X: "#8bb7d9", // 立っている人の服（あとから色を変えられる）
};

/* ---------- ユナ（車いすに乗った横向きの姿・24×32ドット） ---------- */
export const minaSprite = [
  "......KKKKK.............",
  ".....KKKKKKKK...........",
  "....KKKKKKKKKK..........",
  "...KKKKKKKSSSK..........",
  "..KKKKKKSSSSSS..........",
  ".KKKKKKSSSSESS..........",
  ".KKK.KKSSSSSSSS.........",
  ".KK...KSSSSSSS..........",
  "......SSSSSSS...........",
  ".WWW....SSS.............",
  "...W.RRRRRRR............",
  "...W.RRRrrRRR...........",
  "...W.RRRrrRRR...........",
  "...W.RRRrrRRR...........",
  "...W.RRRRSRRR...........",
  "...W.RRRRSSRR...........",
  "...W.RRRRRSPPPPPPPP.....",
  "...W.RWWWWSPPPPPPPP.....",
  "...WWWWWWWWWWWWWWPP.....",
  "...W.........W..WPP.....",
  "..W...........W.WPP.....",
  "..W...........W.WPP.....",
  ".W.............WWPP.....",
  ".W......H......WWPP.....",
  ".W.....HHH.....WWPP.....",
  ".W......H......WWPP.....",
  ".W.............WWPP.....",
  "..W...........W.Wkkkk...",
  "..W...........W.WWWWW...",
  "...W.........W.....W....",
  "....WW.....WW.....WWW...",
  "......WWWWW........W....",
];

/**
 * ユナの表情。顔の上に重ねるドットの位置 [x, y, 色の文字] の一覧です。
 *   happy   : にっこり（口＋ほっぺ）
 *   normal  : ふつう
 *   worried : こまった（口＋あせ）
 */
export const minaFaces = {
  happy: [
    [11, 7, "M"],
    [12, 7, "M"],
    [10, 6, "m"],
  ],
  normal: [[12, 7, "M"]],
  worried: [
    [11, 7, "M"],
    [12, 7, "M"],
    [14, 2, "B"],
    [14, 3, "B"],
    [15, 3, "B"],
  ],
} satisfies Record<string, [number, number, string][]>;

/* ---------- 立っている人（12×36ドット）。X の色を変えて使い回す ---------- */
export const personSprite = [
  "....KKKK....",
  "...KKKKKK...",
  "...KSSSSK...",
  "...SSSSSS...",
  "...SSSSSS...",
  "....SSSS....",
  ".....SS.....",
  "...XXXXXX...",
  "..XXXXXXXX..",
  ".XXXXXXXXXX.",
  ".XX.XXXX.XX.",
  ".XX.XXXX.XX.",
  ".XX.XXXX.XX.",
  ".XX.XXXX.XX.",
  ".XX.XXXX.XX.",
  ".XX.XXXX.XX.",
  ".XX.XXXX.XX.",
  ".XX.XXXX.XX.",
  ".SS.XXXX.SS.",
  "....XXXX....",
  "...PPPPPP...",
  "...PPPPPP...",
  "...PP..PP...",
  "...PP..PP...",
  "...PP..PP...",
  "...PP..PP...",
  "...PP..PP...",
  "...PP..PP...",
  "...PP..PP...",
  "...PP..PP...",
  "...PP..PP...",
  "...PP..PP...",
  "...PP..PP...",
  "...PP..PP...",
  "...PP..PP...",
  "..kkk..kkk..",
];

/* ---------- 便器（横から見た形・18×20ドット） ----------
 * ユナ（座った姿で32ドット）と同じ縮尺にしています。目安は 1ドット ≒ 4cm。
 *   ・高さ全体 20ドット ≒ 80cm（タンクのいちばん上）
 *   ・便座の高さ 13ドット ≒ 50cm（車いすの座面とほぼ同じ高さ）
 *   ・前後の長さ 18ドット ≒ 70cm
 * 拡大（scale）せずに、そのままの大きさで使います。
 * 向き：左側が便座（ユナが近づく側）、右側がタンクです。
 */
export const toiletSprite = [
  "...........GGGGGGG",
  "...........GgggggG",
  "...........GgggggG",
  "...........GgggggG",
  "...........GgggggG",
  "...........GgggggG",
  "...........GgggggG",
  ".GGGGGGGGGGGgggggG",
  "GggggggggggggggggG",
  "GggggggggggggggggG",
  ".GggggggggggggggG.",
  "..GGgggggggggggG..",
  "....GgggggggggG...",
  "......GggggggG....",
  "......GggggggG....",
  "......GggggggG....",
  "......GggggggG....",
  "......GggggggG....",
  ".....GGGGGGGGGG...",
  ".....GGGGGGGGGG...",
];

/* ---------- 時計のわく（15×15ドット）。針は別に描く ---------- */
export const clockSprite = [
  ".....KKKKK.....",
  "...KKOOOOOKK...",
  "..KOOOOKOOOOK..",
  ".KOOOOOOOOOOOK.",
  ".KOOOOOOOOOOOK.",
  "KOOOOOOOOOOOOOK",
  "KOOOOOOOOOOOOOK",
  "KKOOOOOOOOOOOKK",
  "KOOOOOOOOOOOOOK",
  "KOOOOOOOOOOOOOK",
  ".KOOOOOOOOOOOK.",
  ".KOOOOOOOOOOOK.",
  "..KOOOOKOOOOK..",
  "...KKOOOOOKK...",
  ".....KKKKK.....",
];

/* ---------- 車いすマーク（9×10ドット・白） ---------- */
export const wheelchairIcon = [
  "..OO.....",
  "..OO.....",
  "...O.....",
  "...OOOO..",
  "...O.....",
  ".O.OOOO..",
  "O..O...O.",
  "O......O.",
  ".O....O..",
  "..OOOO...",
];
