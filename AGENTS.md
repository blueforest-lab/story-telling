<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AIアシスタントへの指示書（AGENTS.md）

このファイルは、このプロジェクトを手伝う AI（Claude Code / Cursor / Codex / GitHub Copilot など）が最初に読むためのものです。
人間向けの説明は `README.md` にあります。

## このプロジェクトは何か

- **ドット絵のスクロリーテリング・サイト**を作るための制作キットです。
  縦にスクロールすると、文章に合わせてドット絵やグラフが切り替わります。
- 見本として「車いすの高校生ミナが、ショッピングモールで車いす対応トイレを探す物語」が入っています。
- 利用者の多くは **Web 制作の初心者** です。利用者は、この見本をもとに **別のテーマの物語サイト** を作ります。

## 作業を始める前に読むもの（この順番で）

1. `docs/03_設計書.md` … 構成、データの流れ、部品の役割、「変えてよい所／変えない所」
2. `docs/04_デザインガイド.md` … ドット絵スタイルのルール（色・線・影・動き・文字）
3. `docs/05_ドット絵ルール.md` … `data/sprites.ts` の書き方
4. 利用者が企画シート（`docs/01_企画シート.md` を埋めたもの）を渡してきたら、それを最優先の仕様として扱う
5. 見た目の見本：`docs/images/` のスクリーンショット

## 守ってほしいルール

### 進め方
- **小さく進める。** 1回の依頼で変えるのは1つのパート（例：物語の文章だけ、主人公の絵だけ）にする。大きな依頼は手順に分けて提案してから進める。
- **変更のあとは必ず `npm run check`**（lint ＋ build）を実行し、エラーが0になってから完了を報告する。
- 完了報告は **日本語で、初心者にわかる言葉で**：「どのファイルの、何を、なぜ変えたか」と「ブラウザで確認する方法」を短く書く。
- 企画シートに書かれていない内容（数字・人物・出来事）が必要なときは、勝手に決めずに利用者へ質問する。どうしても仮で埋めるときは「（仮）」と明記する。

### コードの書き方
- **文章・数字は `data/story.ts`、ドット絵は `data/sprites.ts` に置く。** コンポーネントの中に文章や数字を直接書かない。
- **新しいライブラリ（npm パッケージ）を追加しない。** 必要だと思ったら、理由を説明して利用者の許可を得る。
- スタイルは **CSS Modules**（`Xxx.module.css`）で書く。Tailwind や CSS-in-JS は使わない。
- 部品は `components/部品名/部品名.tsx` ＋ `部品名.module.css` の形で作る。
- `useState` や `useEffect`、イベント処理を使う部品だけ、1行目に `"use client"` を書く。
- **初心者が読むので、日本語のコメントを付ける。** 「何をしているか」だけでなく「なぜそうするか」も短く書く。
- TypeScript の型はシンプルに。`any` は使わない。

### デザイン
- **ドット絵スタイルを崩さない。** `border-radius`（角丸）、ぼかしのある影、グラデーションの写真的な表現、細い線は使わない。詳しくは `docs/04_デザインガイド.md`。
- SVG の絵は `shapeRendering="crispEdges"` を付け、座標と大きさはすべて **整数（ドット単位）** にする。
- 動きは `transition` / `animation` に `steps()` を使い、カクカク動かす。
- 色は `app/globals.css` の CSS 変数、またはドット絵用の `palette` から選ぶ。新しい色が必要なら変数として追加する。

### アクセシビリティ（必須）
- 物語の文章だけで内容がすべて伝わるようにする（絵は `aria-hidden="true"`）。
- グラフは `<figure>` と `<figcaption>`、リストで数字が読み上げられるようにする。
- 押せるものは必ず `<button>` か `<a>` にする（`<div onClick>` は禁止）。キーボードで操作できること。
- `:focus-visible` の枠線を消さない。
- `prefers-reduced-motion` の設定（`app/globals.css`）を消さない。
- 文字と背景のコントラストを十分にとる（目安：4.5:1 以上）。

### データの扱い
- 実際の統計を使うときは、**出典（調査名・発表元・年）をページに表示する**。
- 仮の数字のあいだは、グラフの「※ 仮の数字です」と、`credits.note` の注意書きを消さない。
- 実在の人物・施設・企業の名前を、事実でない出来事と結びつけない。

## よく使うコマンド

| コマンド | 内容 |
| --- | --- |
| `npm install` | 最初の1回だけ。必要なパッケージを入れる |
| `npm run dev` | 開発サーバー（http://localhost:3000） |
| `npm run check` | lint と build をまとめて実行。**変更後は必ずこれ** |

## 確認用のページ

- `/` … 本編
- `/sprites` … `data/sprites.ts` のドット絵を一覧で拡大表示する制作用ページ。行の長さのズレも警告する。ドット絵を描いたり直したりしたら、ここで確認する。
