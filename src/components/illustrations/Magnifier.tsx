export default function Magnifier() {
  return (
    <svg
      role="img"
      aria-label="Une loupe au-dessus d'annonces de services"
      viewBox="0 0 640 300"
      className="block h-auto w-full bg-tangerine"
    >
      <g className="stroke-ink" strokeWidth="6" strokeLinejoin="round">
        <rect x="60" y="54" width="230" height="86" className="fill-white" />
        <rect x="60" y="164" width="230" height="86" className="fill-white" />
        <rect x="316" y="54" width="230" height="86" className="fill-white" />
        <rect x="316" y="164" width="230" height="86" className="fill-white" />
        <path
          d="M130 84H262M130 110H220M130 194H262M130 220H200M386 84H518M386 110H470M386 194H518"
          fill="none"
        />
        <circle cx="95" cy="97" r="15" className="fill-periwinkle" />
        <circle cx="95" cy="207" r="15" className="fill-mint" />
        <circle cx="351" cy="97" r="15" className="fill-mint" />
        <circle cx="351" cy="207" r="15" className="fill-periwinkle" />
        <path d="M462 206L556 286" strokeWidth="34" strokeLinecap="square" />
        <circle cx="404" cy="154" r="78" className="fill-mint" />
        <path d="M368 156L394 182L444 128" fill="none" strokeWidth="16" />
      </g>
    </svg>
  );
}
