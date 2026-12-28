export default function Lotus() {
  return (
    <svg
      role="img"
      aria-label="Une fleur de lotus"
      viewBox="0 0 640 300"
      className="block h-auto w-full bg-mint"
    >
      <g className="stroke-ink" strokeWidth="6" strokeLinejoin="round">
        <path d="M0 246H640V300H0z" className="fill-periwinkle" />
        <path
          d="M320 246Q170 250 116 146Q240 130 320 246z"
          className="fill-tangerine"
        />
        <path
          d="M320 246Q470 250 524 146Q400 130 320 246z"
          className="fill-tangerine"
        />
        <path
          d="M320 246Q196 196 200 78Q312 116 320 246z"
          className="fill-white"
        />
        <path
          d="M320 246Q444 196 440 78Q328 116 320 246z"
          className="fill-white"
        />
        <path
          d="M320 246Q240 150 320 40Q400 150 320 246z"
          className="fill-tangerine"
        />
        <path d="M150 272H250M290 272H420M460 272H500" fill="none" />
      </g>
    </svg>
  );
}
