export function RouteMap() {
  return (
    <svg
      viewBox="0 0 640 520"
      className="marketing-route-map h-auto w-full"
      role="img"
      aria-labelledby="routeMapTitle routeMapDesc"
    >
      <title id="routeMapTitle">Illustrative Bhopal route coverage</title>
      <desc id="routeMapDesc">
        Stylized map showing Hoshangabad Road, Kolar Road, M.P. Nagar and
        surrounding commercial areas
      </desc>
      <rect
        width="640"
        height="520"
        rx="24"
        className="marketing-route-map-canvas"
      />
      <rect
        x="24"
        y="24"
        width="592"
        height="472"
        rx="18"
        className="marketing-route-map-panel"
        strokeWidth="1"
      />

      <path
        d="M70 390 C140 360, 180 300, 230 250 C280 200, 320 170, 390 150 C460 130, 520 120, 570 110"
        className="marketing-route-map-road"
        strokeWidth="18"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M90 120 C150 160, 190 220, 240 280 C290 340, 340 390, 430 420 C500 442, 545 430, 580 390"
        className="marketing-route-map-road"
        strokeWidth="14"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M120 450 C200 410, 260 340, 310 270 C360 200, 410 150, 500 120"
        stroke="var(--primary)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="10 10"
        fill="none"
        opacity="0.9"
      />
      <path
        d="M80 200 C160 220, 220 260, 280 320 C340 380, 400 410, 510 400"
        stroke="var(--accent)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="8 12"
        fill="none"
        opacity="0.95"
      />

      <g>
        <circle cx="230" cy="250" r="10" fill="var(--primary)" />
        <circle
          cx="230"
          cy="250"
          r="18"
          stroke="var(--primary)"
          strokeWidth="2"
          opacity="0.28"
          fill="none"
        />
        <text
          x="252"
          y="245"
          className="marketing-route-map-label"
          fontFamily="var(--font-sans)"
          fontSize="16"
          fontWeight="600"
        >
          M.P. Nagar
        </text>
        <text
          x="252"
          y="266"
          className="marketing-route-map-caption"
          fontFamily="var(--font-sans)"
          fontSize="12"
        >
          Central business area
        </text>
      </g>

      <g>
        <circle cx="390" cy="150" r="10" fill="var(--accent)" />
        <circle
          cx="390"
          cy="150"
          r="18"
          stroke="var(--accent)"
          strokeWidth="2"
          opacity="0.28"
          fill="none"
        />
        <text
          x="412"
          y="145"
          className="marketing-route-map-label"
          fontFamily="var(--font-sans)"
          fontSize="16"
          fontWeight="600"
        >
          Hoshangabad Road
        </text>
        <text
          x="412"
          y="166"
          className="marketing-route-map-caption"
          fontFamily="var(--font-sans)"
          fontSize="12"
        >
          Major corridor
        </text>
      </g>

      <g>
        <circle cx="280" cy="320" r="10" fill="var(--primary)" />
        <circle
          cx="280"
          cy="320"
          r="18"
          stroke="var(--primary)"
          strokeWidth="2"
          opacity="0.28"
          fill="none"
        />
        <text
          x="302"
          y="315"
          className="marketing-route-map-label"
          fontFamily="var(--font-sans)"
          fontSize="16"
          fontWeight="600"
        >
          Kolar Road
        </text>
        <text
          x="302"
          y="336"
          className="marketing-route-map-caption"
          fontFamily="var(--font-sans)"
          fontSize="12"
        >
          Retail &amp; neighbourhoods
        </text>
      </g>

      <g>
        <circle cx="510" cy="400" r="8" fill="var(--accent)" />
        <text
          x="430"
          y="430"
          className="marketing-route-map-label"
          fontFamily="var(--font-sans)"
          fontSize="14"
          fontWeight="600"
        >
          Commercial hotspots
        </text>
      </g>

      <rect x="48" y="48" width="188" height="64" rx="12" fill="var(--primary)" />
      <text
        x="68"
        y="78"
        fill="var(--primary-foreground)"
        fontFamily="var(--font-sans)"
        fontSize="14"
        fontWeight="600"
      >
        Illustrative coverage
      </text>
      <text
        x="68"
        y="98"
        fill="var(--primary-foreground)"
        fontFamily="var(--font-sans)"
        fontSize="12"
        opacity="0.88"
      >
        Not live GPS tracking
      </text>
    </svg>
  );
}
