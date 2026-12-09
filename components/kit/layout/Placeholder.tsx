/**
 * 「ここに〇〇が入る予定」を示す仮の箱。
 * 開発中(npm run dev)だけ表示され、公開用のビルドでは何も表示されません。
 *
 * 使い方:
 *   <Placeholder label="患者数の推移グラフ" owner="佐藤" height={300} />
 */
import styles from "./Placeholder.module.css";

type Props = {
  /** 何が入る予定か */
  label: string;
  /** 担当者 */
  owner?: string;
  /** 高さ(px) */
  height?: number;
  /** true にすると公開用のビルドでも表示する */
  showInProduction?: boolean;
};

export default function Placeholder({ label, owner, height = 240, showInProduction = false }: Props) {
  if (process.env.NODE_ENV === "production" && !showInProduction) return null;
  return (
    <div className={styles.box} style={{ minHeight: height }} role="note">
      <p className={styles.label}>{label}</p>
      {owner && <p className={styles.owner}>担当:{owner}</p>}
    </div>
  );
}
