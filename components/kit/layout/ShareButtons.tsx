"use client";

/**
 * SNS で共有するボタンと、リンクをコピーするボタン。
 *
 * 使い方:
 *   <ShareButtons text="記事のタイトル" />
 */
import { useState } from "react";
import { site } from "@/lib/site";
import styles from "./ShareButtons.module.css";

type Props = {
  /** 共有するときの文章(記事タイトルなど) */
  text: string;
  /** 共有する URL(省略すると lib/site.ts の url) */
  url?: string;
  /** X 用のハッシュタグ(カンマ区切り、#は不要) */
  hashtags?: string;
};

export default function ShareButtons({ text, url = site.url, hashtags = site.hashtags }: Props) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const links = [
    {
      name: "X",
      href: `https://twitter.com/intent/tweet?url=${u}&text=${encodeURIComponent(text)}${hashtags ? `&hashtags=${encodeURIComponent(hashtags)}` : ""}`,
    },
    { name: "Bluesky", href: `https://bsky.app/intent/compose?text=${encodeURIComponent(`${text} ${url}`)}` },
    { name: "LINE", href: `https://social-plugins.line.me/lineit/share?url=${u}` },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // クリップボードが使えない環境では何もしない
    }
  }

  return (
    <div className={styles.share} role="group" aria-label="この記事を共有">
      {links.map((l) => (
        <a key={l.name} className={styles.btn} href={l.href} target="_blank" rel="noopener noreferrer">
          {l.name}
        </a>
      ))}
      <button type="button" className={styles.btn} onClick={copy}>
        {copied ? "コピーしました" : "リンクをコピー"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "リンクをコピーしました" : ""}
      </span>
    </div>
  );
}
