import { Box } from "@operonstudio/ui";
import * as classes from "./style";

/** A screen's title row, with room for a primary action on the right. */
export const PageHead = ({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) => (
  <Box {...classes.pageHeadStyle}>
    <Box>
      <Box {...classes.titleStyle}>{title}</Box>
      {subtitle && <Box {...classes.subtitleStyle}>{subtitle}</Box>}
    </Box>
    {action}
  </Box>
);

/**
 * A bordered table.
 *
 * `columns` is a grid template rather than a column count so each screen can
 * give its name column the room it needs without every screen agreeing on one
 * layout.
 */
export const Table = ({
  columns,
  headers,
  children,
  footer,
  empty,
  isEmpty,
}: {
  columns: string;
  headers: string[];
  children: React.ReactNode;
  footer?: React.ReactNode;
  empty: string;
  isEmpty: boolean;
}) => (
  <Box {...classes.panelStyle}>
    {!isEmpty && (
      <Box
        {...classes.tableHeadStyle}
        style={{
          ...classes.tableHeadStyle.style,
          gridTemplateColumns: columns,
        }}
      >
        {headers.map((header) => (
          <span key={header}>{header}</span>
        ))}
      </Box>
    )}
    {isEmpty ? <Box {...classes.emptyStyle}>{empty}</Box> : children}
    {footer && <Box {...classes.barStyle}>{footer}</Box>}
  </Box>
);

export const Row = ({
  columns,
  children,
}: {
  columns: string;
  children: React.ReactNode;
}) => (
  <Box
    {...classes.tableRowStyle}
    style={{ ...classes.tableRowStyle.style, gridTemplateColumns: columns }}
  >
    {children}
  </Box>
);
