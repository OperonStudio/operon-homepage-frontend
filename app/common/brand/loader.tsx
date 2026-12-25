import "./loader.css";
import { MARK_LOWER, MARK_UPPER } from "./paths";

export const Loader = ({ size = 132 }: { size?: number }) => (
  <svg
    viewBox="0 0 100 100"
    width={size}
    height={size}
    role="img"
    aria-label="Loading"
    className="operon-loader"
  >
    <g>
      <path fill="currentColor" d={MARK_UPPER} />
      <path fill="currentColor" d={MARK_LOWER} />
    </g>
  </svg>
);

/** The first load of a console. Stays blank for 300 ms, so a fast load never flashes it. */
export const LoadingScreen = ({ label }: { label: string }) => (
  <div className="operon-loading-screen">
    <Loader />
    <p>{label}</p>
  </div>
);
