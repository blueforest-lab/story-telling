"use client";

/**
 * 「使いにくいところをさがそう」：トイレの見取り図の上にある丸ボタンを押すと、
 * 問題点と改善アイデアが表示されるパートです。
 *
 * useState（状態）を3つ使っています。
 *   mode       … 見取り図が「改善前（before）」か「改善後（after）」か
 *   selectedId … いま選んでいる場所
 *   foundIds   … これまでに押した場所の一覧（「5つ中◯つ発見」に使う）
 */
import { useState } from "react";
import {
  explore as defaultExplore,
  exploreLabels,
  exploreModes,
  hotspots as defaultHotspots,
  type ExploreMode,
  type Hotspot,
  type StoryData,
} from "@/data/story";
import styles from "./ToiletChecker.module.css";

// 見取り図の大きさ（ドット）。data/story.ts の x, y はこの大きさが基準
const W = 100;
const H = 75;

type Props = {
  explore?: StoryData["explore"];
  hotspots?: Hotspot[];
};

export default function ToiletChecker({
  explore = defaultExplore,
  hotspots = defaultHotspots,
}: Props) {
  const [mode, setMode] = useState<ExploreMode>("before");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [foundIds, setFoundIds] = useState<string[]>([]);

  const selected = hotspots.find((h) => h.id === selectedId);
  const currentMode = exploreModes[mode];

  function handleClick(id: string) {
    setSelectedId(id);
    if (!foundIds.includes(id)) {
      setFoundIds([...foundIds, id]);
    }
  }

  return (
    <section
      className={styles.wrapper}
      aria-labelledby={explore.title ? "checker-title" : undefined}
    >
      {explore.title && (
        <h2 id="checker-title" className={styles.heading}>
          {explore.title}
        </h2>
      )}
      {explore.intro && <p className={styles.intro}>{explore.intro}</p>}

      {/* ---------- 改善前 / 改善後の切り替えボタン ---------- */}
      <div
        className={styles.modeSwitch}
        role="group"
        aria-label={exploreLabels.switchGroupLabel}
      >
        {(["before", "after"] as const).map((key) => (
          <button
            key={key}
            type="button"
            className={styles.modeButton}
            data-mode={key}
            aria-pressed={mode === key}
            onClick={() => setMode(key)}
          >
            {exploreModes[key].label}
          </button>
        ))}
      </div>

      <div className={styles.layout}>
        {/* ---------- 見取り図 ---------- */}
        <div className={styles.map}>
          <FloorPlan mode={mode} />

          {/* ボタンは SVG の上に、HTML の <button> として重ねている（キーボードでも押せる） */}
          {hotspots.map((h, i) => (
            <button
              key={h.id}
              type="button"
              className={styles.spot}
              style={{ left: `${(h.x / W) * 100}%`, top: `${(h.y / H) * 100}%` }}
              data-found={foundIds.includes(h.id)}
              data-mode={mode}
              aria-pressed={selectedId === h.id}
              aria-label={h.label}
              onClick={() => handleClick(h.id)}
            >
              {i + 1}
            </button>
          ))}
        </div>

        {/* ---------- 説明パネル ---------- */}
        {/* aria-live：中身が変わったら読み上げソフトが自動で読む */}
        <div className={styles.panel} aria-live="polite">
          <div className={styles.panelHeader}>
            <span className={styles.modeBadge} data-mode={mode}>
              {currentMode.badge}
            </span>
            <p className={styles.counter}>
              {hotspots.length}つ中 <strong>{foundIds.length}</strong>つ 発見
            </p>
          </div>
          <p className={styles.modeSummary}>{currentMode.summary}</p>

          {selected ? (
            <>
              <h3 className={styles.panelTitle}>{selected.label}</h3>
              {/* 改善前/改善後に合わせて、今注目したい項目を上に表示する */}
              <dl className={styles.detail} data-mode={mode}>
                {mode === "before" ? (
                  <>
                    <dt data-kind="before">{exploreLabels.beforeHeading}</dt>
                    <dd>{selected.problem}</dd>
                    <dt data-kind="after">{exploreLabels.afterHeading}</dt>
                    <dd>{selected.idea}</dd>
                  </>
                ) : (
                  <>
                    <dt data-kind="after">{exploreLabels.afterHeading}</dt>
                    <dd>{selected.idea}</dd>
                    <dt data-kind="before">{exploreLabels.beforeHeading}</dt>
                    <dd>{selected.problem}</dd>
                  </>
                )}
              </dl>
            </>
          ) : (
            <p className={styles.placeholder}>{exploreLabels.placeholder}</p>
          )}
        </div>
      </div>
    </section>
  );
}

/** トイレを真上から見た図（ドット絵）。mode に応じて改善前・改善後を描き分ける */
function FloorPlan({ mode }: { mode: ExploreMode }) {
  const isAfter = mode === "after";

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

      {/* 壁（上・左・右・下）。改善後はドアの開口を広くする */}
      <rect x={4} y={4} width={92} height={3} fill="#2b2b2b" />
      <rect x={4} y={4} width={3} height={67} fill="#2b2b2b" />
      <rect x={93} y={4} width={3} height={67} fill="#2b2b2b" />
      {isAfter ? (
        <>
          <rect x={4} y={68} width={32} height={3} fill="#2b2b2b" />
          <rect x={64} y={68} width={32} height={3} fill="#2b2b2b" />
          {/* 1. ドア（広い自動ドア＋開ボタン） */}
          <rect x={36} y={68} width={28} height={3} fill="#2a9d8f" />
          <rect x={38} y={69} width={24} height={1} fill="#ffffff" />
          <rect x={65} y={64} width={3} height={3} fill="#2a9d8f" />
          <rect x={66} y={65} width={1} height={1} fill="#ffffff" />
        </>
      ) : (
        <>
          <rect x={4} y={68} width={36} height={3} fill="#2b2b2b" />
          <rect x={60} y={68} width={36} height={3} fill="#2b2b2b" />
          {/* 1. ドア（重い引き戸） */}
          <rect x={40} y={69} width={20} height={1} fill="#8fa3b1" />
        </>
      )}

      {/* 便器（上から見た形） */}
      <rect x={15} y={8} width={12} height={5} fill="#9aa9b3" />
      <rect x={16} y={13} width={10} height={13} fill="#9aa9b3" />
      <rect x={17} y={14} width={8} height={11} fill="#ffffff" />

      {/* 2. 手すり：改善前は左側だけ、改善後は左右両側につける */}
      <rect x={11} y={16} width={2} height={18} fill={isAfter ? "#2a9d8f" : "#8fa3b1"} />
      {isAfter && <rect x={28} y={16} width={2} height={18} fill="#2a9d8f" />}

      {/* 4. 呼び出しボタンと流すボタン：改善後は色・形・位置をはっきり分ける */}
      {isAfter ? (
        <>
          {/* 流すボタン（青緑・横長・上側） */}
          <rect x={8} y={44} width={4} height={3} fill="#2a9d8f" />
          <rect x={9} y={45} width={2} height={1} fill="#ffffff" />
          {/* 呼び出しボタン（赤・大きめ・離して配置） */}
          <rect x={8} y={54} width={4} height={4} fill="#d62f2f" />
          <rect x={9} y={55} width={2} height={2} fill="#ffffff" />
        </>
      ) : (
        <>
          {/* そっくりな2つのボタン */}
          <rect x={8} y={48} width={3} height={3} fill="#c7c0b4" />
          <rect x={8} y={53} width={3} height={3} fill="#c7c0b4" />
        </>
      )}

      {/* 3. 洗面台と鏡：改善後は低い位置・角度付きで顔が映る鏡を表現 */}
      {isAfter ? (
        <>
          <rect x={73} y={6} width={18} height={3} fill="#2a9d8f" />
          <rect x={75} y={7} width={14} height={1} fill="#ffffff" />
          <rect x={72} y={9} width={20} height={8} fill="#9aa9b3" />
          <rect x={74} y={10} width={16} height={5} fill="#ffffff" />
        </>
      ) : (
        <>
          <rect x={72} y={7} width={20} height={9} fill="#9aa9b3" />
          <rect x={74} y={8} width={16} height={6} fill="#ffffff" />
        </>
      )}

      {/* 5. ベビーシート：改善前は出しっぱなし、改善後は壁側に折りたたんで広さを確保 */}
      {isAfter ? (
        <>
          <rect x={90} y={38} width={3} height={16} fill="#2a9d8f" />
          <rect x={91} y={40} width={1} height={12} fill="#ffffff" />
        </>
      ) : (
        <>
          <rect x={76} y={38} width={16} height={16} fill="#e0b26a" />
          <rect x={78} y={40} width={12} height={12} fill="#fde8c8" />
        </>
      )}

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
