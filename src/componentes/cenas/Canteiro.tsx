/** Um mapa de calor: cada linha é um dia, cada coluna um horário, de 0 a 4 visitas. */
const visitas = [
  [0, 1, 3, 4, 2, 1, 3, 2, 0],
  [1, 2, 4, 3, 1, 2, 4, 3, 1],
  [0, 2, 3, 4, 2, 3, 4, 2, 0],
  [1, 1, 2, 3, 1, 2, 3, 1, 0],
];

const flor = [
  { raio: 0, cor: "" },
  { raio: 4.5, cor: "#B9A6D8" },
  { raio: 6.5, cor: "#E3A9C0" },
  { raio: 8.5, cor: "#F0A07A" },
  { raio: 10.5, cor: "#F6C85F" },
];

const abelhas = [
  { rota: "um", atraso: "0s" },
  { rota: "dois", atraso: "-4s" },
  { rota: "tres", atraso: "-7s" },
];

/** Flores em grade, maiores onde há mais visitas. Os movimentos ficam em cenas.css. */
export function Canteiro() {
  return (
    <svg
      className="capa"
      viewBox="0 0 600 380"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Um canteiro de flores em grade, com abelhas; onde há mais visitas, as flores são maiores e mais amarelas"
    >
      <defs>
        <linearGradient id="canteiroceu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#27465A" />
          <stop offset="1" stopColor="#8FB6A6" />
        </linearGradient>
      </defs>
      <rect width="600" height="380" fill="url(#canteiroceu)" />
      <circle cx="92" cy="52" r="24" fill="#F8E3AE" />
      <circle cx="92" cy="52" r="40" fill="#F8E3AE" opacity=".16" />
      <path d="M0 122C110 72 220 92 320 112S500 122 600 78V380H0Z" fill="#4F8672" />
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} d={`M${i * 40 - 12} 146V92l12-12 12 12v54z`} fill="#E9E0CC" />
      ))}
      <path d="M0 104h600M0 130h600" stroke="#CFC3A9" strokeWidth="7" />
      <path d="M0 142h600v238H0z" fill="#3C6B58" />

      <path d="M66 148h468l46 208H20z" fill="#A8744B" />
      <path d="M20 356h560v14H20z" fill="#7E5334" />
      <path d="M78 158h444l40 188H38z" fill="#4A3129" />
      {visitas.map((linha, l) => {
        const escala = 0.86 + l * 0.12;
        const y = 194 + l * 46;
        return (
          <g key={l}>
            <path
              d={`M${300 - 252 * escala * 0.82} ${y + 4}H${300 + 252 * escala * 0.82}`}
              stroke="#5E4034"
              strokeWidth={9 * escala}
              strokeLinecap="round"
            />
            {linha.map((v, c) => (
              <g key={c} transform={`translate(${(300 + (c - 4) * 47 * escala).toFixed(1)} ${y}) scale(${escala})`}>
                <path d="M0 3q-9-1-11-9 9 0 11 9q2-8 11-9-2 8-11 9" fill="#7FB08A" />
                {v > 0 && (
                  <g className="haste" style={{ animationDelay: `${-((l * 3 + c * 2) % 7) * 0.6}s` }}>
                    <path d={`M0 3V${-8 - v * 3}`} stroke="#7FB08A" strokeWidth="3" strokeLinecap="round" />
                    <g transform={`translate(0 ${-10 - v * 3})`}>
                      {[0, 72, 144, 216, 288].map((a) => (
                        <circle
                          key={a}
                          cy={-flor[v].raio * 0.75}
                          r={flor[v].raio * 0.72}
                          transform={`rotate(${a})`}
                          fill={flor[v].cor}
                        />
                      ))}
                      <circle r={flor[v].raio * 0.5} fill="#6B3F2B" />
                    </g>
                  </g>
                )}
              </g>
            ))}
          </g>
        );
      })}

      {abelhas.map(({ rota, atraso }) => (
        <g key={rota} className={`abelha ${rota}`} style={{ animationDelay: atraso }}>
          <ellipse cx="-3" cy="-9" rx="5" ry="8" transform="rotate(-24 -3 -9)" fill="#FBF7EE" opacity=".85" />
          <ellipse cx="4" cy="-9" rx="5" ry="8" transform="rotate(18 4 -9)" fill="#FBF7EE" opacity=".85" />
          <ellipse rx="12" ry="8" fill="#F2B632" />
          <path d="M-3-7.5V7.5M3.5-7.5V7.5" stroke="#33241C" strokeWidth="3.4" />
          <circle cx="10" cy="-1" r="4.5" fill="#33241C" />
        </g>
      ))}
    </svg>
  );
}
