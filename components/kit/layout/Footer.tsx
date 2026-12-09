/**
 * ページの一番下。中に Credits などを入れます。
 *
 * 使い方:
 *   <Footer><Credits people={…} /></Footer>
 */
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import styles from "./Footer.module.css";

type Props = {
  /** グループ名(省略すると lib/site.ts の name) */
  projectName?: string;
  /** 著作権表記の年(省略すると lib/site.ts の year) */
  year?: number;
  children?: ReactNode;
};

export default function Footer({ projectName = site.name, year = site.year, children }: Props) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {children}
        <p className={styles.copy}>
          © {year} {projectName}
        </p>
      </div>
    </footer>
  );
}
