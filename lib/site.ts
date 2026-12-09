/**
 * サイト全体の設定。公開前に書き換えてください。
 * 記事のタイトルと説明文は、Google ドキュメント(または data/story.ts)の値が使われます。
 */
export const site = {
  /** 公開URL(末尾のスラッシュなし)。Vercel なら環境変数 NEXT_PUBLIC_SITE_URL に設定してもよい */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  /** サイト名(グループ名・ゼミ名など)。ヘッダーやフッターに表示される */
  name: "story-telling",
  /** 著作権表記の年 */
  year: 2026,
  /** X(旧 Twitter)のハッシュタグ(カンマ区切り、#は不要) */
  hashtags: "",
};
