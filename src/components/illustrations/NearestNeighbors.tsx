export default function NearestNeighbors() {
  return (
    <svg
      role="img"
      aria-label="Un nuage de points où un point inconnu est relié à ses trois plus proches voisins"
      viewBox="0 0 420 270"
      className="block h-auto w-full bg-white"
    >
      <g className="stroke-ink" strokeWidth="5" strokeLinejoin="round">
        <path d="M36 20V236H400" fill="none" />
        <circle cx="222" cy="130" r="74" className="fill-periwinkle" />
        <path d="M222 130L178 98M222 130L262 92M222 130L188 172" fill="none" />
        <g className="fill-tangerine">
          <circle cx="80" cy="60" r="12" />
          <circle cx="118" cy="104" r="12" />
          <circle cx="86" cy="142" r="12" />
          <circle cx="178" cy="98" r="12" />
          <circle cx="188" cy="172" r="12" />
          <circle cx="126" cy="196" r="12" />
          <circle cx="140" cy="46" r="12" />
        </g>
        <g className="fill-mint">
          <rect x="251" y="81" width="22" height="22" />
          <rect x="318" y="50" width="22" height="22" />
          <rect x="358" y="98" width="22" height="22" />
          <rect x="312" y="136" width="22" height="22" />
          <rect x="346" y="184" width="22" height="22" />
        </g>
        <path d="M222 112L240 130L222 148L204 130z" className="fill-ink" />
      </g>
    </svg>
  );
}
