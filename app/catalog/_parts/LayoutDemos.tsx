"use client";

/** カタログ「1. ページの骨格」の実例 */
import { useState } from "react";
import CatalogEntry from "./CatalogEntry";
import {
  Hero,
  Byline,
  Prose,
  Wide,
  Methods,
  Credits,
  Footer,
  Header,
  ChapterBreak,
  ChapterNav,
  Reveal,
  TextVersionToggle,
  VisualOnly,
  TextOnly,
  ShareButtons,
  Placeholder,
} from "@/components/kit";
import demo from "./demo.module.css";

export default function LayoutDemos() {
  const [revealKey, setRevealKey] = useState(0);

  return (
    <>
      <CatalogEntry
        name="Section"
        description="記事の「章」。1人のメンバーが1つの Section を担当します。title を付けると目次(ChapterNav)に自動で載ります。"
        code={`
<Section id="labels" title="表示ルールの穴" number={2}>
  <Prose>
    <p>本文…</p>
  </Prose>
</Section>`}
        props={[
          { name: "id", type: "string", description: "章の ID(英数字とハイフン)。URL の #id になる" },
          { name: "title", type: "string", description: "章の見出し。目次にも使われる" },
          { name: "number", type: "number", description: "章番号(01 のように表示)" },
          { name: "showTitle", type: "boolean", default: "true", description: "false で見出しを隠す(目次には載る)" },
          { name: "tone", type: '"default" | "muted" | "dark"', default: '"default"', description: "背景色" },
        ]}
      />

      <CatalogEntry
        name="Prose"
        description="本文を読みやすい行幅(1行約36字)にそろえる枠。中の p・h3・ul・blockquote に、自動で本文用のスタイルが付きます。"
        code={`
<Prose>
  <p>1段落目。</p>
  <p>2段落目。<strong>強調</strong>もできます。</p>
  <h3>小見出し</h3>
  <ul><li>箇条書き</li></ul>
</Prose>`}
        props={[{ name: "size", type: '"base" | "lg"', default: '"base"', description: "文字の大きさ" }]}
      >
        <div className={demo.pad}>
          <Prose>
            <p>ストーリーテリングでは、1段落に1つの主張を書くと読みやすくなります。</p>
            <p>
              2段落目。<strong>強調したい語</strong>は strong で囲みます。
            </p>
            <h3>小見出し</h3>
            <ul>
              <li>箇条書きの1つ目</li>
              <li>箇条書きの2つ目</li>
            </ul>
            <blockquote>引用はこのように表示されます。</blockquote>
          </Prose>
        </div>
      </CatalogEntry>

      <CatalogEntry
        name="Wide"
        description="図や画像を本文より広く見せる枠。prose(本文と同じ)/ wide(約960px)/ max(約1280px)/ full(画面いっぱい)。"
        code={`
<Wide width="wide"><LineChart … /></Wide>
<Wide width="full" padded={false}><Figure … /></Wide>`}
        props={[
          { name: "width", type: '"prose" | "wide" | "max" | "full"', default: '"wide"', description: "幅" },
          { name: "padded", type: "boolean", default: "true", description: "左右に余白を付けるか" },
        ]}
      >
        <Wide width="prose">
          <div className={demo.box}>prose</div>
        </Wide>
        <Wide width="wide">
          <div className={demo.box}>wide</div>
        </Wide>
      </CatalogEntry>

      <CatalogEntry
        name="Hero / Byline"
        description="絵のないシンプルなタイトルと、著者・日付。このサイトの見本では、ドット絵入りのタイトル画面(sections/00-hero/)を使っています。"
        code={`
<Hero kicker="食品表示を調べてみた" title="見えないゴマのリスク" dek="200種類を調べると…">
  <Byline authors={[{ name: "山田花子" }]} published="2026-12-01" />
</Hero>`}
        props={[
          { name: "title", type: "string", description: "見出し(必須)" },
          { name: "kicker / dek", type: "string", description: "上の小さな文字 / リード文" },
          { name: "align", type: '"left" | "center"', default: '"center"', description: "寄せ方" },
          { name: "tone", type: '"light" | "dark"', default: '"light"', description: "背景" },
          { name: "fullHeight", type: "boolean", default: "false", description: "画面の高さいっぱい" },
          { name: "Byline: authors", type: "{ name, url? }[]", description: "著者" },
          { name: "Byline: published / updated", type: "string", description: '"YYYY-MM-DD"' },
        ]}
      >
        <Hero kicker="食品表示を調べてみた" title="見えないゴマのリスク" dek="200種類を調べると、3分の1以上で判断できなかった。">
          <Byline authors={[{ name: "山田花子" }, { name: "佐藤太郎" }]} published="2026-12-01" />
        </Hero>
      </CatalogEntry>

      <CatalogEntry
        name="Header"
        description="ページ上部の細いバー(サイト名・リンク・共有)。下にスクロールすると隠れ、上に戻すと現れます。サイト名は lib/site.ts の name。links には実在するページだけを書いてください。"
        code={`<Header title="記事のタイトル" links={[{ label: "部品カタログ", href: "/catalog" }]} />`}
        props={[
          { name: "title", type: "string", description: "共有するときの文章(記事タイトル)" },
          { name: "name", type: "string", default: "site.name", description: "サイト名" },
          { name: "links", type: "{ label, href }[]", description: "右側のリンク" },
          { name: "share", type: "boolean", default: "true", description: "X 共有とリンクコピー" },
          { name: "autoHide", type: "boolean", default: "true", description: "下スクロールで隠す" },
          { name: "tone", type: '"light" | "dark"', default: '"light"', description: "背景" },
          { name: "logo", type: "ReactNode", description: "サイト名の代わりのロゴ" },
        ]}
      >
        <Header title="カタログ" autoHide={false} links={[{ label: "記事に戻る", href: "/" }]} />
      </CatalogEntry>

      <CatalogEntry
        name="ChapterBreak"
        description="章と章の間に挟む、画面いっぱいの見出し。長い記事にリズムを作ります。image に写真を渡すと背景になり、文字が読めるよう自動で暗くします。"
        code={`
<ChapterBreak number={2} title="表示ルールの穴" subtitle="なぜ「わからない」が生まれるのか" />

import factory from "./factory.jpg";   // 画像を import すると自動で最適化される
<ChapterBreak number={3} title="工場で何が起きているか" image={factory} credit="撮影:山田花子" />`}
        props={[
          { name: "title", type: "string", description: "見出し(必須)" },
          { name: "number / subtitle", type: "number | string / string", description: "章番号 / 一文" },
          { name: "tone", type: '"dark" | "light" | "accent"', default: '"dark"', description: "背景(画像なしのとき)" },
          { name: "image / imageAlt / credit", type: "画像 / string", description: "背景の写真" },
          { name: "height", type: '"full" | "half"', default: '"full"', description: "高さ" },
        ]}
      >
        <ChapterBreak number={2} title="表示ルールの穴" subtitle="なぜ「わからない」が生まれるのか" height="half" />
      </CatalogEntry>

      <CatalogEntry
        name="ChapterNav"
        description="章の目次。title 付きの Section を自動で見つけて一覧にし、今読んでいる章を強調します。floating にすると画面右に固定されます(幅1100px以上)。"
        code={`
<ChapterNav />
<ChapterNav variant="floating" />`}
        props={[
          { name: "variant", type: '"inline" | "floating"', default: '"inline"', description: "表示方法" },
          { name: "items", type: "{ id, title }[]", description: "自動で探さず手で指定する場合" },
        ]}
      >
        <ChapterNav
          items={[
            { id: "layout", title: "ページの骨格" },
            { id: "scrolly", title: "スクロールテリング" },
          ]}
        />
      </CatalogEntry>

      <CatalogEntry
        name="Reveal"
        description="中身が画面に入ったときに、ふわっと表示します。stagger で中の要素を時間差で表示します。「動きを減らす」設定の人や JavaScript が動かない環境では最初から表示されます。"
        code={`
<Reveal><Prose><p>この段落がふわっと現れる。</p></Prose></Reveal>

<Reveal effect="up" stagger={120}>
  <div>カード1</div>
  <div>カード2</div>
</Reveal>`}
        props={[
          { name: "effect", type: '"fade" | "up" | "down" | "left" | "right" | "scale"', default: '"up"', description: "現れ方" },
          { name: "delay / duration", type: "number", default: "0 / 700", description: "開始までの時間 / かける時間(ms)" },
          { name: "stagger", type: "number", default: "0", description: "中の要素を時間差で表示する間隔(ms)" },
          { name: "once", type: "boolean", default: "true", description: "一度表示したら隠さない" },
        ]}
      >
        <div className={demo.pad}>
          <button type="button" className={demo.button} onClick={() => setRevealKey((k) => k + 1)}>
            もう一度再生
          </button>
          <Reveal key={revealKey} stagger={150} once={false}>
            <div className={demo.box}>カード1</div>
            <div className={demo.box}>カード2</div>
            <div className={demo.box}>カード3</div>
          </Reveal>
        </div>
      </CatalogEntry>

      <CatalogEntry
        name="VisualOnly / TextOnly / TextVersionToggle"
        description="図のある版とテキスト版の切り替え。図は VisualOnly で、その内容を文章にしたものは TextOnly で包みます(URL に ?text=1 を付けても同じ)。"
        code={`
<TextVersionToggle />
<VisualOnly><LineChart … /></VisualOnly>
<TextOnly><Prose><p>2020年以降に急増した。</p></Prose></TextOnly>`}
      >
        <div className={demo.pad}>
          <TextVersionToggle />
          <VisualOnly>
            <div className={demo.box}>図のある版で表示される部分</div>
          </VisualOnly>
          <TextOnly>
            <p className={demo.box}>テキスト版で表示される部分</p>
          </TextOnly>
        </div>
      </CatalogEntry>

      <CatalogEntry
        name="Methods / Footer / Credits"
        description="出典と手法の説明欄、ページの一番下、制作メンバーの一覧(役割ごとに自動でまとめる)。"
        code={`
<Methods sources={[{ name: "〇〇省「〇〇調査」", url: "https://…", note: "2025年版" }]}>
  <p>200商品を対象に…</p>
</Methods>
<Footer>
  <Credits people={[{ name: "山田花子", role: "文" }, { name: "佐藤太郎", role: "開発" }]} />
</Footer>`}
      >
        <Methods sources={[{ name: "〇〇省「〇〇調査」", url: "https://example.com", note: "2025年版" }]}>
          <p>200商品を対象に、原材料表示とメーカーへの問い合わせで分類した。</p>
        </Methods>
        <Footer>
          <Credits
            people={[
              { name: "山田花子", role: "文" },
              { name: "佐藤太郎", role: "開発" },
              { name: "鈴木一郎", role: "開発" },
            ]}
          />
        </Footer>
      </CatalogEntry>

      <CatalogEntry
        name="ShareButtons"
        description="X・Bluesky・LINE・Facebook での共有と、リンクのコピー。URL は lib/site.ts の url。"
        code={`<ShareButtons text="記事のタイトル" />`}
      >
        <ShareButtons text="記事のタイトル" />
      </CatalogEntry>

      <CatalogEntry
        name="Placeholder"
        description="「ここに〇〇が入る予定」を示す仮の箱。開発中だけ表示され、公開用のビルドでは消えます。"
        code={`<Placeholder label="患者数の推移グラフ" owner="佐藤" height={300} />`}
      >
        <div className={demo.pad}>
          <Placeholder label="患者数の推移グラフ" owner="佐藤" height={140} showInProduction />
        </div>
      </CatalogEntry>
    </>
  );
}
