/**
 * 物語パートの「舞台」。ドット絵で場面を描いています。
 *
 * ■ ドット絵のしくみ
 *   viewBox="0 0 160 120" ＝ 横160ドット × 縦120ドットのキャンバス。
 *   これを画面いっぱいに拡大して表示するので、1ドットが大きな四角に見えます。
 *   shapeRendering="crispEdges" で、ふちがぼやけないようにしています。
 *   位置や大きさは、すべて整数（ドット単位）で書きます。
 *
 * ■ 場面の切り替え
 *   すべての場面を最初から描いておき、いまの場面だけ見えるようにしています。
 */
import type { StoryStep } from "@/data/story";
import { clockSprite, personSprite, toiletSprite, wheelchairIcon } from "@/data/sprites";
import PixelSprite from "@/components/pixel/PixelSprite";
import styles from "./Stage.module.css";

// ユナ画像の表示サイズ（ドット単位・トリミング後の縦横比 477:657 に合わせた整数）
const YUNA_W = 24; // 横幅
const YUNA_H = 33; // 縦幅（床に合わせて調整）

const W = 160; // キャンバスの横幅（ドット）
const H = 120; // キャンバスの高さ（ドット）
const FLOOR = 100; // 床の高さ（y座標）

/** 場面ごとの、ユナの位置（左端の x） */
const minaByScene = {
  mall:    { x: 56 },
  sign:    { x: 36 },
  walk:    { x: 124 },
  waiting: { x: 46 },
  inside:  { x: 56 },
} satisfies Record<string, { x: number }>;

export default function Stage({ step }: { step: StoryStep }) {
  const { scene } = step;
  const minutes = step.minutes ?? 0;

  const mina = minaByScene[scene];

  // 「この場面のときに見せる」を判定する小さな関数
  const show = (...scenes: StoryStep["scene"][]) => scenes.includes(scene);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      shapeRendering="crispEdges"
      className={styles.stage}
      // 絵の内容は文章ですべて説明しているので、読み上げソフトには読ませない
      aria-hidden="true"
    >
      {/* ========== モールの通路（mall / sign / walk） ========== */}
      <g className={styles.layer} data-visible={show("mall", "sign", "walk")}>
        <rect width={W} height={FLOOR} fill="#f3ede3" />
        {/* 天井のライン */}
        <rect y={10} width={W} height={2} fill="#e3d9c8" />
        {/* お店が3つ並んでいる */}
        {[
          { x: 6, color: "#f2c14e" },
          { x: 58, color: "#2a9d8f" },
          { x: 110, color: "#e2674a" },
        ].map((shop) => (
          <Shop key={shop.x} x={shop.x} color={shop.color} />
        ))}
      </g>

      {/* 友だち2人（最初の場面だけ） */}
      <g className={styles.layer} data-visible={show("mall")}>
        <PixelSprite sprite={personSprite} x={88} y={FLOOR - 36} colors={{ X: "#8bb7d9" }} />
        <PixelSprite
          sprite={personSprite}
          x={102}
          y={FLOOR - 36}
          colors={{ X: "#b9a3d6", K: "#7a4a2a" }}
        />
      </g>

      {/* 案内板（sign） */}
      <g className={styles.layer} data-visible={show("sign")}>
        <rect x={80} y={14} width={78} height={30} fill="#2b2b2b" />
        <rect x={81} y={15} width={76} height={28} fill="#3a3a3a" />
        <rect x={84} y={18} width={15} height={15} fill="#2f6fdc" />
        <PixelSprite sprite={wheelchairIcon} x={87} y={20} />
        <text x={102} y={26} className={styles.signText}>
          車いす対応トイレ
        </text>
        <text x={102} y={38} className={styles.signText}>
          ← 120m
        </text>
      </g>

      {/* 人ごみ（walk） */}
      <g className={styles.layer} data-visible={show("walk")}>
        {[4, 24, 44, 64, 84, 104].map((x, i) => (
          <PixelSprite
            key={x}
            sprite={personSprite}
            x={x}
            y={FLOOR - 36 + (i % 2) * 2}
            colors={{ X: i % 2 ? "#bdb3a4" : "#cfc6b8", K: "#6b6b6b" }}
          />
        ))}
      </g>

      {/* ========== トイレの前（waiting） ========== */}
      <g className={styles.layer} data-visible={show("waiting")}>
        <Tiles color="#e8eef2" line="#d6e0e6" />
        {/* ドア */}
        <rect x={92} y={30} width={44} height={70} fill="#8fa3b1" />
        <rect x={95} y={33} width={38} height={67} fill="#c9d6df" />
        <rect x={128} y={64} width={3} height={6} fill="#8fa3b1" />
        {/* 「使用中」ランプ */}
        <rect x={98} y={16} width={32} height={11} fill="#d62f2f" />
        <text x={114} y={25} className={styles.lampText}>
          使用中
        </text>
        {/* 時計：15分ごとに針の向きが変わる */}
        <PixelSprite sprite={clockSprite} x={16} y={14} />
        <ClockHand minutes={minutes} cx={23} cy={21} />
        <text x={23} y={42} className={styles.clockText}>
          待ち時間 {minutes}分
        </text>
      </g>

      {/* ========== トイレの中（inside） ========== */}
      <g className={styles.layer} data-visible={show("inside")}>
        <Tiles color="#f1f4f6" line="#e1e7eb" />
        {/* 高すぎる鏡（縦長にして高さを整えつつ、ユナの頭 y=67 より上に配置） */}
        <rect x={12} y={24} width={24} height={40} fill="#8fa3b1" />
        <rect x={14} y={26} width={20} height={36} fill="#cfe3ee" />
        <rect x={17} y={30} width={2} height={2} fill="#ffffff" />
        <rect x={19} y={32} width={2} height={2} fill="#ffffff" />
        {/* 洗面台 */}
        <rect x={8} y={78} width={32} height={4} fill="#9aa9b3" />
        <rect x={20} y={82} width={8} height={12} fill="#c9d6df" />
        {/* 便器（ユナと同じ1ドット単位で表示） */}
        <PixelSprite sprite={toiletSprite} x={108} y={FLOOR - toiletSprite.length} />
        {/* 反対側にしかない手すり */}
        <rect x={146} y={50} width={2} height={30} fill="#8fa3b1" />
        <rect x={136} y={78} width={12} height={2} fill="#8fa3b1" />
        {/* 「?」マーク */}
        <text x={24} y={76} className={styles.question}>
          ?
        </text>
        <text x={150} y={50} className={styles.question}>
          ?
        </text>
      </g>

      {/* ========== 床（全場面共通） ========== */}
      <rect y={FLOOR} width={W} height={H - FLOOR} fill="#d9cfc0" />
      {[0, 20, 40, 60, 80, 100, 120, 140].map((x) => (
        <rect key={x} x={x} y={FLOOR} width={1} height={H - FLOOR} fill="#cbbfae" />
      ))}
      <rect y={FLOOR} width={W} height={1} fill="#b8aa95" />

      {/* ========== ユナ（全場面共通・場面に合わせて動く） ========== */}
      {/* 背景透過した yuna.png を SVG <image> タグで表示し、CSS transition で移動させる */}
      <g
        className={styles.yuna}
        style={{ transform: `translate(${mina.x}px, ${FLOOR - YUNA_H}px)` }}
      >
        <image href="/yuna.png" width={YUNA_W} height={YUNA_H} />
      </g>
    </svg>
  );
}

/** お店（ひさし・ショーウィンドウ・入口） */
function Shop({ x, color }: { x: number; color: string }) {
  return (
    <g>
      <rect x={x} y={24} width={44} height={64} fill="#ffffff" />
      {/* しましまのひさし */}
      {[0, 8, 16, 24, 32, 40].map((dx) => (
        <rect key={dx} x={x + dx} y={20} width={4} height={6} fill={color} />
      ))}
      <rect x={x} y={20} width={44} height={1} fill={color} />
      {/* ショーウィンドウ（光の反射つき） */}
      <rect x={x + 4} y={32} width={20} height={26} fill="#dbe9f0" />
      <rect x={x + 7} y={35} width={2} height={2} fill="#ffffff" />
      <rect x={x + 9} y={37} width={2} height={2} fill="#ffffff" />
      {/* 入口 */}
      <rect x={x + 28} y={44} width={12} height={44} fill="#c9b9a3" />
    </g>
  );
}

/** タイルの壁（格子もよう） */
function Tiles({ color, line }: { color: string; line: string }) {
  const lines = [];
  for (let i = 10; i < W; i += 10) {
    lines.push(<rect key={`v${i}`} x={i} y={0} width={1} height={FLOOR} fill={line} />);
  }
  for (let i = 10; i < FLOOR; i += 10) {
    lines.push(<rect key={`h${i}`} x={0} y={i} width={W} height={1} fill={line} />);
  }
  return (
    <g>
      <rect width={W} height={FLOOR} fill={color} />
      {lines}
    </g>
  );
}

/** 時計の長い針。15分ごとに「上・右・下・左」の4方向に変わる */
function ClockHand({ minutes, cx, cy }: { minutes: number; cx: number; cy: number }) {
  const direction = Math.round(minutes / 15) % 4; // 0:上 1:右 2:下 3:左
  const hand = [
    { x: cx, y: cy - 5, width: 1, height: 5 },
    { x: cx + 1, y: cy, width: 5, height: 1 },
    { x: cx, y: cy + 1, width: 1, height: 5 },
    { x: cx - 5, y: cy, width: 5, height: 1 },
  ][direction];
  return (
    <g>
      <rect {...hand} fill="#d62f2f" />
      <rect x={cx} y={cy} width={1} height={1} fill="#2b2b2b" />
    </g>
  );
}
