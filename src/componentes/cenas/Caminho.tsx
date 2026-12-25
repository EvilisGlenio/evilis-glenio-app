const nos = [
  { x: 12, y: 30, cor: "#E3C99A" },
  { x: 212, y: 100, cor: "#BDB9DC" },
  { x: 412, y: 100, cor: "#BDB9DC" },
  { x: 612, y: 100, cor: "#BDB9DC" },
  { x: 812, y: 30, cor: "#A8C5B0" },
];

/** O caminho de uma mudança: sai da linha principal, volta da revisão e entra no merge. */
export function Caminho() {
  return (
    <svg
      className="grafo"
      viewBox="0 0 1000 156"
      role="img"
      aria-label="Uma branch sai da linha principal, passa por código, revisão e testes, volta da revisão para o código quando há algo a acertar, e entra de novo na linha principal no merge"
    >
      <path d="M0 30H1000" stroke="#4A4D57" strokeWidth="2.5" />
      <path d="M12 30C70 30 150 100 212 100H612C690 100 750 30 812 30" fill="none" stroke="#7E7A9E" strokeWidth="2.5" />
      <path
        d="M412 100C396 152 228 152 212 100"
        fill="none"
        stroke="#7E7A9E"
        strokeWidth="2"
        strokeDasharray="1 7"
        strokeLinecap="round"
      />
      {nos.map((n) => (
        <g key={n.x}>
          <circle cx={n.x} cy={n.y} r="11" fill="#1C1E24" stroke={n.cor} strokeWidth="2.5" />
          <circle cx={n.x} cy={n.y} r="5" fill={n.cor} />
        </g>
      ))}
      <circle className="anda" r="7" fill="#F1EDE4" />
    </svg>
  );
}
