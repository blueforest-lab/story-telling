"use client";

/**
 * 「使いにくいところをさがそう」：トイレの見取り図の上にある丸ボタンを押すと、
 * 問題点と改善アイデアが表示されるパートです。
 *
 * useState（状態）を2つ使っています。
 *   selectedId … いま選んでいる場所
 *   foundIds   … これまでに押した場所の一覧（「5つ中◯つ発見」に使う）
 */
import { useState } from "react";
import {
  explore as defaultExplore,
  hotspots as defaultHotspots,
  type Hotspot,
  type StoryData,
} from "@/data/story";
import { toilet3D } from "../data";
import styles from "./ToiletChecker.module.css";

// 見取り図の大きさ（ドット）。data/story.ts の x, y はこの大きさが基準
const W = 100;
const H = 75;

type Props = {
  explore?: StoryData["explore"];
  hotspots?: Hotspot[];
  show3D?: boolean;
};

export default function ToiletChecker({
  explore = defaultExplore,
  hotspots = defaultHotspots,
  show3D = false,
}: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [view, setView] = useState<"plan" | "3d">("plan");
  const is3D = show3D && view === "3d";

  const selected = hotspots.find((h) => h.id === selectedId);

  function handleClick(id: string) {
    setSelectedId(id);
    if (!foundIds.includes(id)) {
      setFoundIds([...foundIds, id]);
    }
  }

  return (
    <section id="toilet-explorer" className={styles.wrapper} aria-labelledby="checker-title">
      <h2 id="checker-title" className={styles.heading}>
        {explore.title}
      </h2>
      <p className={styles.intro}>{is3D ? toilet3D.intro : explore.intro}</p>

      {show3D && (
        <div className={styles.viewSwitcher} role="group" aria-label="トイレの表示方法">
          <button type="button" aria-pressed={!is3D} onClick={() => setView("plan")}>
            見取り図
          </button>
          <button type="button" aria-pressed={is3D} onClick={() => setView("3d")}>
            3Dで見る
          </button>
        </div>
      )}

      <div className={styles.layout}>
        <div className={is3D ? styles.viewer : styles.map}>
          {is3D ? (
            <figure>
              {/* 表示を選んだときだけ iframe を作り、モデルを読み込みます。 */}
              <iframe className={styles.frame} src="/toilet-3d/index.html" title={toilet3D.title} />
              <figcaption className={styles.modelNote}>{toilet3D.note}</figcaption>
            </figure>
          ) : <FloorPlan />}

          <div className={is3D ? styles.spotList : undefined}>
            {hotspots.map((h, i) => (
              <button
                key={h.id}
                type="button"
                className={is3D ? styles.listSpot : styles.spot}
                style={is3D ? undefined : { left: `${(h.x / W) * 100}%`, top: `${(h.y / H) * 100}%` }}
                data-found={foundIds.includes(h.id)}
                aria-pressed={selectedId === h.id}
                aria-label={is3D ? undefined : h.label}
                onClick={() => handleClick(h.id)}
              >
                {is3D ? h.label : i + 1}
              </button>
            ))}
          </div>
        </div>

        {/* ---------- 説明パネル ---------- */}
        {/* aria-live：中身が変わったら読み上げソフトが自動で読む */}
        <div className={styles.panel} aria-live="polite">
          <p className={styles.counter}>
            {hotspots.length}つ中 <strong>{foundIds.length}</strong>つ 発見
          </p>

          {selected ? (
            <>
              <h3 className={styles.panelTitle}>{selected.label}</h3>
              <dl className={styles.detail}>
                <dt>こまったこと</dt>
                <dd>{selected.problem}</dd>
                <dt>こうすれば使いやすい</dt>
                <dd>{selected.idea}</dd>
              </dl>
            </>
          ) : (
            <p className={styles.placeholder}>
              {is3D
                ? "設備のボタンを押すと、物語のトイレでの困りごとと改善案が出ます。"
                : "図の中の番号を押すと、ここに説明が出ます。"}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/** トイレを真上から見た図（ドット絵） */
function FloorPlan() {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      shapeRendering="crispEdges"
      className={styles.plan}
      aria-hidden="true"
    >
      {/* 床（市松もよう） */}
      <rect width={W} height={H} fill="#f6f3ee" />
      {checkerTiles()}
      {/* 壁（上・左・右・下）。下の壁はドアの部分だけあけている */}
      <rect x={4} y={4} width={92} height={3} fill="#2b2b2b" />
      <rect x={4} y={4} width={3} height={67} fill="#2b2b2b" />
      <rect x={93} y={4} width={3} height={67} fill="#2b2b2b" />
      <rect x={4} y={68} width={36} height={3} fill="#2b2b2b" />
      <rect x={60} y={68} width={36} height={3} fill="#2b2b2b" />
      {/* ドア（引き戸） */}
      <rect x={40} y={69} width={20} height={1} fill="#8fa3b1" />
      {/* 便器（上から見た形） */}
      <rect x={15} y={8} width={12} height={5} fill="#9aa9b3" />
      <rect x={16} y={13} width={10} height={13} fill="#9aa9b3" />
      <rect x={17} y={14} width={8} height={11} fill="#ffffff" />
      {/* 手すり（左側だけ） */}
      <rect x={11} y={16} width={2} height={18} fill="#8fa3b1" />
      {/* 呼び出しボタンと流すボタン（そっくり） */}
      <rect x={8} y={48} width={3} height={3} fill="#c7c0b4" />
      <rect x={8} y={53} width={3} height={3} fill="#c7c0b4" />
      {/* 洗面台と鏡 */}
      <rect x={72} y={7} width={20} height={9} fill="#9aa9b3" />
      <rect x={74} y={8} width={16} height={6} fill="#ffffff" />
      {/* ベビーシート（出しっぱなし） */}
      <rect x={76} y={38} width={16} height={16} fill="#e0b26a" />
      <rect x={78} y={40} width={12} height={12} fill="#fde8c8" />
      {/* 車いすが回転するのに必要な円 */}
      {pixelCircle(52, 40, 18)}
    </svg>
  );
}

/** 床の市松もよう（5ドットごとに色を変える） */
function checkerTiles() {
  const tiles = [];
  for (let y = 0; y < H; y += 5) {
    for (let x = 0; x < W; x += 5) {
      if ((x + y) % 10 === 0) {
        tiles.push(<rect key={`${x}-${y}`} x={x} y={y} width={5} height={5} fill="#efe9df" />);
      }
    }
  }
  return tiles;
}

/**
 * ドットで描いた点線の円。
 * 角度を少しずつ変えながら、円周上の位置を計算して1ドットずつ置いている。
 */
function pixelCircle(cx: number, cy: number, r: number) {
  const dots = [];
  for (let i = 0; i < 48; i += 2) {
    const angle = (i / 48) * Math.PI * 2;
    dots.push(
      <rect
        key={i}
        x={Math.round(cx + Math.cos(angle) * r)}
        y={Math.round(cy + Math.sin(angle) * r)}
        width={2}
        height={2}
        fill="#2a9d8f"
      />,
    );
  }
  return dots;
}
