// Helsingborgs stads logotyp återskapad som SVG (vapensköld + ordbild).
// En SVG används istället för PNG så att logotypen blir skarp i alla
// storlekar och inte kräver någon extern bildfil. Färgerna följer
// stadens mörkblå profil.
export default function Logo({ height = 40, visaText = true }) {
  return (
    <span className="logo" aria-label="Helsingborgs stad">
      <svg
        height={height}
        viewBox="0 0 60 72"
        role="img"
        aria-hidden="true"
        className="logo__sköld"
      >
        {/* Vapensköld */}
        <path
          d="M4 4 H56 V40 C56 56 44 66 30 70 C16 66 4 56 4 40 Z"
          fill="#1B3A5C"
          stroke="#ffffff"
          strokeWidth="2"
        />
        {/* Stiliserat torn/borg i vitt */}
        <g fill="#ffffff">
          <rect x="16" y="30" width="28" height="22" />
          <rect x="13" y="24" width="6" height="10" />
          <rect x="27" y="20" width="6" height="14" />
          <rect x="41" y="24" width="6" height="10" />
          {/* Port */}
          <path
            d="M26 52 V44 a4 4 0 0 1 8 0 V52 Z"
            fill="#1B3A5C"
          />
        </g>
      </svg>
      {visaText && <span className="logo__text">HELSINGBORG</span>}
    </span>
  )
}
