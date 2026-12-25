/**
 * Icons the design uses that @operonstudio/icons does not have yet. They belong
 * there; everything else comes from that package.
 */
const glyph =
  (d: string) =>
  ({ size = 16 }: { size?: number }) => (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ display: "block", flex: "none" }}
    >
      <path d={d} />
    </svg>
  );

export const ChangesGlyph = glyph("M3 5h7M3 11h4M11 8v6M8 11h6");
export const ContentGlyph = glyph("M3 3h10v10H3zM3 6.5h10M6.5 6.5V13");
export const RuleGlyph = glyph("M4 3v4a3 3 0 0 0 3 3h5M4 7v6M10 8l2 2-2 2");
export const EventGlyph = glyph("M3 3l4 10 1.6-4.4L13 7z");
export const PageGlyph = glyph("M4 2h5l3 3v9H4zM9 2v3h3");
export const ResultsGlyph = glyph("M3 13V8M8 13V3M13 13v-7");
