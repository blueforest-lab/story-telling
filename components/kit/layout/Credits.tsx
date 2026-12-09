/**
 * 制作メンバーを役割ごとに並べる。Footer の中で使うことを想定しています。
 *
 * 使い方:
 *   <Credits people={[{ name: "山田花子", role: "文" }, { name: "佐藤太郎", role: "開発" }]} />
 */
import { Fragment } from "react";
import styles from "./Credits.module.css";

type Person = { name: string; role: string; url?: string };

type Props = {
  people: Person[];
  title?: string;
};

export default function Credits({ people, title = "制作" }: Props) {
  // 役割ごとにまとめる(最初に登場した順)
  const groups = new Map<string, Person[]>();
  for (const p of people) {
    groups.set(p.role, [...(groups.get(p.role) ?? []), p]);
  }

  return (
    <div>
      <h2 className={styles.title}>{title}</h2>
      <dl className={styles.list}>
        {[...groups.entries()].map(([role, members]) => (
          <div key={role} className={styles.row}>
            <dt className={styles.role}>{role}</dt>
            <dd>
              {members.map((m, i) => (
                <Fragment key={m.name}>
                  {m.url ? <a href={m.url}>{m.name}</a> : m.name}
                  {i < members.length - 1 && "、"}
                </Fragment>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
