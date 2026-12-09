"use client";

/**
 * ページ上部の細いバー(サイト名・リンク・共有)。
 * 下にスクロールすると隠れ、上に戻すと現れるので、読む邪魔になりません。
 *
 * 使い方:
 *   <Header title="記事のタイトル" />
 *   <Header title="…" links={[{ label: "部品カタログ", href: "/catalog" }]} />
 *   ※ links には実在するページだけを書く
 */
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { site } from "@/lib/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./Header.module.css";

type HeaderLink = { label: string; href: string };

type Props = {
  /** 共有するときの文章(記事タイトル) */
  title: string;
  /** サイト名(省略すると lib/site.ts の name) */
  name?: string;
  links?: HeaderLink[];
  /** X 共有とリンクコピーのボタンを出す */
  share?: boolean;
  /** 下にスクロールすると隠す */
  autoHide?: boolean;
  tone?: "light" | "dark";
  /** サイト名の代わりに表示するロゴ */
  logo?: ReactNode;
};

export default function Header({
  title,
  name = site.name,
  links = [],
  share = true,
  autoHide = true,
  tone = "light",
  logo,
}: Props) {
  const reduced = useReducedMotion();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 8);
        if (autoHide && !reduced) {
          // 少しの揺れでは切り替えない
          if (y > lastY + 6 && y > 120) setHidden(true);
          else if (y < lastY - 6) setHidden(false);
        }
        lastY = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [autoHide, reduced]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // 何もしない
    }
  }

  const xUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(site.url)}&text=${encodeURIComponent(title)}`;

  return (
    <header className={styles.header} data-hidden={hidden} data-scrolled={scrolled} data-tone={tone}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/">
          {logo ?? name}
        </Link>
        <nav className={styles.nav} aria-label="サイト">
          {links.map((l) => (
            <Link key={l.href} className={styles.link} href={l.href}>
              {l.label}
            </Link>
          ))}
          {share && (
            <>
              <a className={styles.icon} href={xUrl} target="_blank" rel="noopener noreferrer" aria-label="X で共有">
                𝕏
              </a>
              <button type="button" className={styles.icon} onClick={copy} aria-label="記事のリンクをコピー">
                {copied ? "✓" : "🔗"}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? "リンクをコピーしました" : ""}
              </span>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
