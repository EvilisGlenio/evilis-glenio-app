const andares = [152, 194, 236, 278];
const colunas = [70, 114, 158, 398, 442, 486];

/** Janelas acesas depois do expediente. As que têm número apagam uma a uma. */
const acesas: Record<string, number | "fica"> = {
  "0-1": 1,
  "0-4": "fica",
  "1-0": "fica",
  "1-3": 3,
  "2-2": 2,
  "2-5": "fica",
  "3-1": "fica",
  "3-4": 4,
};
const comGente = ["0-4", "1-0", "2-2", "3-4"];

const estrelas = [
  [38, 34], [92, 72], [150, 28], [196, 88], [232, 22], [372, 30], [420, 76], [566, 118], [28, 118], [350, 92], [580, 30],
]; // prettier-ignore

/** Um prédio com relógio e algumas janelas acesas. Os movimentos ficam em cenas.css. */
export function PredioDeNoite() {
  return (
    <svg
      className="capa"
      viewBox="0 0 600 380"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Um prédio de escritório à noite, com um relógio na torre e algumas janelas ainda acesas"
    >
      <defs>
        <linearGradient id="predioceu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141C36" />
          <stop offset="1" stopColor="#4C6791" />
        </linearGradient>
      </defs>
      <rect width="600" height="380" fill="url(#predioceu)" />
      {estrelas.map(([x, y], i) => (
        <circle key={x} cx={x} cy={y} r={i % 3 ? 1.1 : 1.6} fill="#F1EDE4" opacity={i % 2 ? 0.45 : 0.7} />
      ))}
      <circle cx="506" cy="62" r="27" fill="#F1E6CF" />
      <circle cx="517" cy="55" r="23" fill="#1D2744" />
      <path d="M0 246h34v-34h40v20h52v-44h46v60h250v-46h44v26h50v-40h44v30h40v162H0z" fill="#2C3D63" opacity=".7" />

      <rect x="48" y="134" width="504" height="200" fill="#8C6A5E" />
      <rect x="40" y="124" width="520" height="13" rx="2" fill="#B08A78" />
      {andares.map((y, a) =>
        colunas.map((x, c) => {
          const chave = `${a}-${c}`;
          const luz = acesas[chave];
          return (
            <g key={chave}>
              <rect x={x - 3} y={y - 3} width="38" height="32" rx="2" fill="#6B4E47" />
              <rect x={x} y={y} width="32" height="26" fill="#2A3450" />
              {luz && (
                <g
                  className={luz === "fica" ? undefined : "apaga"}
                  style={luz === "fica" ? undefined : { animationDelay: `${luz * 1.6 - 1.6}s` }}
                >
                  <rect x={x} y={y} width="32" height="26" fill="#F5CC7F" />
                  {comGente.includes(chave) && (
                    <path
                      d={`M${x + 9} ${y + 26}v-4a7 7 0 0 1 14 0v4zM${x + 11.5} ${y + 10}a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0`}
                      fill="#7A4B35"
                    />
                  )}
                </g>
              )}
              <path d={`M${x + 16} ${y}v26`} stroke="#6B4E47" strokeWidth="2" />
            </g>
          );
        }),
      )}

      <rect x="212" y="70" width="166" height="264" fill="#A67F6E" />
      <path d="M202 72L295 18l93 54z" fill="#5A3F42" />
      <rect x="202" y="68" width="186" height="11" rx="2" fill="#C9A28D" />
      <circle cx="295" cy="150" r="60" fill="#6B4E47" />
      <circle cx="295" cy="150" r="53" fill="#F8F0DD" />
      <path d="M295 150V103a47 47 0 0 1 33.2 80.2z" fill="#A8C5B0" />
      <path d="M295 150l33.2 33.2A47 47 0 0 1 295 197z" fill="#E08F6B" />
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          d="M295 101v7"
          transform={`rotate(${i * 30} 295 150)`}
          stroke="#4B3A3C"
          strokeWidth={i % 3 ? 2 : 4}
          strokeLinecap="round"
        />
      ))}
      <path className="ponteiro hora" d="M295 150V124" stroke="#33282B" strokeWidth="6" strokeLinecap="round" />
      <path className="ponteiro" d="M295 150V110" stroke="#33282B" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="295" cy="150" r="5" fill="#33282B" />

      <rect x="262" y="250" width="66" height="84" rx="3" fill="#5A3F42" />
      <rect x="268" y="256" width="26" height="78" fill="#F5CC7F" />
      <rect x="297" y="256" width="25" height="78" fill="#E9B968" />
      <path d="M289 296v10M302 296v10" stroke="#5A3F42" strokeWidth="3" strokeLinecap="round" />
      <path d="M250 246h90l8 12H242z" fill="#A8C5B0" />

      <rect y="334" width="600" height="46" fill="#1C2339" />
      <path d="M268 334h54l26 46H242z" fill="#F5CC7F" opacity=".2" />
      <path d="M26 336v-30M574 336v-30" stroke="#3B2C33" strokeWidth="6" />
      <circle cx="26" cy="288" r="27" fill="#35564F" />
      <circle cx="574" cy="288" r="27" fill="#35564F" />
      <path d="M210 336v-66M380 336v-66" stroke="#20263B" strokeWidth="5" />
      <circle cx="210" cy="264" r="24" fill="#F5CC7F" opacity=".16" />
      <circle cx="380" cy="264" r="24" fill="#F5CC7F" opacity=".16" />
      <circle cx="210" cy="264" r="9" fill="#FBE3AE" />
      <circle cx="380" cy="264" r="9" fill="#FBE3AE" />
    </svg>
  );
}
