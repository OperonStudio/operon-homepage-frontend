import { MARK, WORDMARK } from "./paths";

/** Always one colour: whatever the text around it is. */
export const Mark = ({ size = 20 }: { size?: number }) => (
  <svg
    viewBox="0 0 100 100"
    width={size}
    height={size}
    aria-hidden="true"
    style={{ display: "block", flex: "none" }}
  >
    <path fill="currentColor" d={MARK} />
  </svg>
);

export const Logo = ({ height = 30 }: { height?: number }) => (
  <svg
    viewBox="0 0 387.84 100"
    width={Math.round(height * 3.8784)}
    height={height}
    role="img"
    aria-label="Operon"
    style={{ display: "block" }}
  >
    <path fill="currentColor" d={`${MARK}${WORDMARK}`} />
  </svg>
);
