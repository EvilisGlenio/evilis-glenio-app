type Chave = { x: number; y: number; etiqueta: string; vencendo?: boolean };

const chaves: Chave[] = [
  { x: 142, y: 96, etiqueta: "#A8C5B0" },
  { x: 206, y: 96, etiqueta: "#A8C5B0" },
  { x: 270, y: 96, etiqueta: "#BDB9DC" },
  { x: 334, y: 96, etiqueta: "#A8C5B0" },
  { x: 142, y: 206, etiqueta: "#BDB9DC" },
  { x: 206, y: 206, etiqueta: "#E0694F", vencendo: true },
  { x: 270, y: 206, etiqueta: "#A8C5B0" },
  { x: 334, y: 206, etiqueta: "#E3C99A" },
];

/** Um cofre cheio de chaves; a que está para vencer balança. Os movimentos ficam em cenas.css. */
export function CofreDeChaves() {
  return (
    <svg
      className="capa"
      viewBox="0 0 600 380"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Um cofre aberto com chaves etiquetadas; uma delas, de etiqueta vermelha, balança"
    >
      <defs>
        <linearGradient id="cofreparede" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1E4450" />
          <stop offset="1" stopColor="#3F7F86" />
        </linearGradient>
        <linearGradient id="cofreporta" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8FA3A8" />
          <stop offset="1" stopColor="#C6D0CE" />
        </linearGradient>
      </defs>
      <rect width="600" height="380" fill="url(#cofreparede)" />
      <path
        d="M0 76h600M0 152h600M0 228h600M90 0v76M250 0v76M480 0v76M40 76v76M540 76v76M90 152v76M500 152v76M40 228v110M560 228v110"
        stroke="#F1EDE4"
        strokeWidth="2"
        opacity=".07"
      />
      <rect y="338" width="600" height="42" fill="#5B3F38" />
      <rect y="338" width="600" height="6" fill="#7C594D" />

      <path d="M98 336h48v16H98zM330 336h48v16h-48z" fill="#4C5D63" />
      <rect x="74" y="30" width="328" height="308" rx="16" fill="#7F9297" />
      <rect x="84" y="40" width="308" height="288" rx="10" fill="#A9B7B8" />
      <rect x="100" y="56" width="276" height="256" rx="6" fill="#20292F" />
      <path d="M100 172h276v9H100z" fill="#4C5D63" />
      <path d="M108 78h260M108 194h260" stroke="#C49A5A" strokeWidth="7" strokeLinecap="round" />

      {chaves.map(({ x, y, etiqueta, vencendo }) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y - (y > 150 ? 8 : 14)})`}>
          <g className={vencendo ? "balanca forte" : undefined}>
            <circle cy="13" r="10" fill="none" stroke="#E9BE6A" strokeWidth="6" />
            <path d="M0 24v42M0 54h10M0 64h13" stroke="#E9BE6A" strokeWidth="6" strokeLinecap="round" />
            <path d="M-6 18l-9 13" stroke="#F1EDE4" strokeWidth="1.8" />
            <g transform="rotate(14 -16 32)">
              <rect x="-27" y="30" width="20" height="31" rx="4" fill={etiqueta} />
              <circle cx="-17" cy="36" r="2.2" fill="#20292F" />
              <path d="M-22 45h10M-22 51h7" stroke="#20292F" strokeWidth="2" strokeLinecap="round" opacity=".55" />
            </g>
          </g>
          <path d="M0-4v7a4 4 0 0 0 7 2" fill="none" stroke="#C49A5A" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      ))}

      <path d="M392 44l136-26v338l-136-32z" fill="#62767C" />
      <path d="M400 53l118-22v308l-118-27z" fill="url(#cofreporta)" />
      <path d="M412 67l94-17v270l-94-21z" fill="none" stroke="#8FA3A8" strokeWidth="3" />
      <path d="M528 82h13v22h-13zM528 176h13v22h-13zM528 270h13v22h-13z" fill="#D9DFDC" />
      <g transform="translate(459 184) scale(.82 1)">
        <g className="volante">
          <path d="M0-46V46M-40-23L40 23M-40 23L40-23" stroke="#4C5D63" strokeWidth="8" strokeLinecap="round" />
          <circle r="32" fill="none" stroke="#4C5D63" strokeWidth="8" />
          <circle cy="-46" r="7" fill="#C49A5A" />
          <circle cy="46" r="7" fill="#C49A5A" />
          <circle cx="40" cy="23" r="7" fill="#C49A5A" />
          <circle cx="-40" cy="-23" r="7" fill="#C49A5A" />
          <circle cx="40" cy="-23" r="7" fill="#C49A5A" />
          <circle cx="-40" cy="23" r="7" fill="#C49A5A" />
          <circle r="12" fill="#C49A5A" />
        </g>
      </g>
    </svg>
  );
}
