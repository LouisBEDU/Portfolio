export default function ChatThread() {
  return (
    <svg
      role="img"
      aria-label="Un fil de discussion avec deux réponses"
      viewBox="0 0 420 270"
      className="block h-auto w-full bg-mint"
    >
      <g className="stroke-ink" strokeWidth="5" strokeLinejoin="round">
        <path d="M62 90V216H110M62 142H110" fill="none" />
        <rect
          x="34"
          y="26"
          width="270"
          height="66"
          rx="12"
          className="fill-white"
        />
        <rect
          x="110"
          y="112"
          width="230"
          height="58"
          rx="12"
          className="fill-tangerine"
        />
        <rect
          x="110"
          y="188"
          width="276"
          height="58"
          rx="12"
          className="fill-white"
        />
        <path
          d="M58 50H236M58 70H170M134 142H280M134 208H352M134 227H240"
          fill="none"
        />
        <path
          d="M340 78C322 64 312 54 312 42A15 15 0 0 1 340 34A15 15 0 0 1 368 42C368 54 358 64 340 78z"
          className="fill-tangerine"
        />
      </g>
    </svg>
  );
}
