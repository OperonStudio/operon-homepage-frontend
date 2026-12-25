import { useId } from "react";

/** The example shop's product. It lights up when its page is personalised. */
export const Lamp = ({ lit = true }: { lit?: boolean }) => {
  const id = useId();
  const glow = { opacity: lit ? 1 : 0, transition: "opacity .5s ease" };
  return (
    <svg
      viewBox="0 0 420 400"
      aria-hidden="true"
      style={{ display: "block", width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id={`${id}cone`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--lamp-light)" stopOpacity=".95" />
          <stop offset="1" stopColor="var(--lamp-light)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}shade`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--lamp-shade)" />
          <stop offset="1" stopColor="var(--lamp-shade-deep)" />
        </linearGradient>
      </defs>
      <rect y="332" width="420" height="68" fill="var(--lamp-table)" />
      <g style={glow}>
        <path d="M196 150L70 336H352L276 118z" fill={`url(#${id}cone)`} />
        <ellipse cx="214" cy="336" rx="150" ry="16" fill="var(--lamp-pool)" />
      </g>
      <ellipse
        cx="318"
        cy="340"
        rx="64"
        ry="11"
        fill="var(--lamp-table-shadow)"
      />
      <path
        d="M262 326h112a6 6 0 0 1 6 6v6H256v-6a6 6 0 0 1 6-6z"
        fill="var(--lamp-metal)"
      />
      <path
        d="M318 326V206C318 120 292 78 238 78"
        stroke="var(--lamp-metal)"
        strokeWidth="9"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="318" cy="206" r="10" fill="var(--lamp-shade)" />
      <path
        d="M186 146c-6-44 20-84 58-92 14-3 26 4 30 18l14 44z"
        fill={`url(#${id}shade)`}
      />
      <path
        d="M186 146l102-30c4 10-6 20-46 32-36 11-54 8-56-2z"
        fill="var(--lamp-shade-inside)"
      />
      <g style={glow}>
        <path
          d="M196 146l88-26c1 8-10 15-42 25-28 8-43 7-46 1z"
          fill="var(--lamp-bulb)"
        />
      </g>
    </svg>
  );
};
