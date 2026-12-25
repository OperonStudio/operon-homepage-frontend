import {
  cardHeadStyle,
  floatingCardStyle,
  merge,
  mutedStyle,
  strongStyle,
} from "../style";
import * as classes from "./style";

const ROWS = [
  { version: 15, name: "La lámpara Arc", bar: 86, seen: "4,120", added: "212" },
  { version: 14, name: "The Arc lamp", bar: 52, seen: "9,870", added: "306" },
  { version: 13, name: "Arc, in black", bar: 40, seen: "8,450", added: "203" },
];

const number = merge(classes.cellStyle, classes.numberStyle);

export const VersionResults = () => (
  <div {...merge(floatingCardStyle, classes.cardStyle)}>
    <div {...cardHeadStyle}>
      <span {...strongStyle}>Add to basket, by version</span>
      <span {...mutedStyle}>Example data</span>
    </div>
    <table {...classes.tableStyle}>
      <thead>
        <tr>
          <th colSpan={2} aria-label="Version" />
          <th {...classes.headStyle}>Share who added it</th>
          <th {...merge(classes.headStyle, classes.headNumberStyle)}>Seen</th>
          <th {...merge(classes.headStyle, classes.headNumberStyle)}>Added</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((row, i) => (
          <tr key={row.version}>
            <td {...merge(classes.cellStyle, classes.versionStyle)}>
              {row.version}
            </td>
            <th scope="row" {...merge(classes.cellStyle, classes.nameStyle)}>
              {row.name}
            </th>
            <td {...merge(classes.cellStyle, classes.shareStyle)}>
              <span {...classes.trackStyle}>
                <span
                  {...classes.barStyle}
                  data-best={i === 0}
                  style={{ width: `${row.bar}%` }}
                />
              </span>
            </td>
            <td {...number}>{row.seen}</td>
            <td {...number}>{row.added}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
