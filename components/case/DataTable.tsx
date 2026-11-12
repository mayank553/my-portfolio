import { ui } from "@/content/site";
import Text from "@/components/ui/Placeholder";
import styles from "./DataTable.module.scss";

type Props = { caption: string; columns: string[]; rows: string[][] };

/** Real <table>, scrolls sideways on narrow screens instead of squashing. */
export default function DataTable({ caption, columns, rows }: Props) {
  return (
    <div className={styles.wrap}>
    <p className={styles.hint} aria-hidden="true">
      {ui.swipeHint}
    </p>
    <div className={styles.scroll} role="region" aria-label={caption} tabIndex={0}>
      <table className={styles.table}>
        <caption className={styles.caption}>{caption}</caption>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((cell, j) =>
                j === 0 ? (
                  <th key={j} scope="row">
                    <Text>{cell}</Text>
                  </th>
                ) : (
                  <td key={j}>
                    <Text>{cell}</Text>
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
}
