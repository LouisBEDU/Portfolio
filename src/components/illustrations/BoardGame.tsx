export default function BoardGame() {
  return (
    <svg
      role="img"
      aria-label="Un plateau de jeu avec deux pions et un dé"
      viewBox="0 0 420 270"
      className="block h-auto w-full bg-periwinkle"
    >
      <g className="stroke-ink" strokeWidth="5" strokeLinejoin="round">
        <g className="fill-white">
          <rect x="30" y="186" width="60" height="54" />
          <rect x="150" y="186" width="60" height="54" />
          <rect x="210" y="132" width="60" height="54" />
          <rect x="270" y="78" width="60" height="54" />
          <rect
            x="330"
            y="24"
            width="60"
            height="54"
            className="fill-tangerine"
          />
        </g>
        <g className="fill-mint">
          <rect x="90" y="186" width="60" height="54" />
          <rect x="210" y="186" width="60" height="54" />
          <rect x="330" y="78" width="60" height="54" />
        </g>
        <rect
          x="270"
          y="132"
          width="60"
          height="54"
          className="fill-tangerine"
        />
        <path d="M98 214Q120 190 142 214z" className="fill-tangerine" />
        <path d="M100 216L112 164H128L140 216z" className="fill-tangerine" />
        <circle cx="120" cy="150" r="17" className="fill-tangerine" />
        <path d="M340 108L352 56H368L380 108z" className="fill-white" />
        <circle cx="360" cy="42" r="17" className="fill-white" />
        <rect
          x="44"
          y="34"
          width="84"
          height="84"
          rx="12"
          className="fill-white"
        />
      </g>
      <g className="fill-ink">
        <circle cx="66" cy="56" r="8" />
        <circle cx="106" cy="56" r="8" />
        <circle cx="86" cy="76" r="8" />
        <circle cx="66" cy="96" r="8" />
        <circle cx="106" cy="96" r="8" />
      </g>
    </svg>
  );
}
