const folhas = [
  { x: 112, selo: "pago", atraso: "0s" },
  { x: 206, selo: "pago", atraso: "-1.1s" },
  { x: 300, selo: "vencida", atraso: "-2.3s" },
  { x: 394, selo: "pago", atraso: "-0.6s" },
  { x: 488, selo: "aberta", atraso: "-1.8s" },
];

const alturaDaCorda = (x: number) => 118 - 36 * ((x - 300) / 256) ** 2;

/** As cobranças do mês num varal; a vencida é a vermelha. Os movimentos ficam em cenas.css. */
export function Varal() {
  return (
    <svg
      className="capa"
      viewBox="0 0 600 380"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Cobranças penduradas num varal ao entardecer: três pagas, uma em aberto e uma vencida, em vermelho"
    >
      <defs>
        <linearGradient id="varalceu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4A2F45" />
          <stop offset=".75" stopColor="#D08A74" />
        </linearGradient>
      </defs>
      <rect width="600" height="380" fill="url(#varalceu)" />
      <circle cx="452" cy="238" r="46" fill="#F6D9A8" />
      <circle cx="452" cy="238" r="66" fill="#F6D9A8" opacity=".16" />
      <path d="M0 252C80 214 170 222 250 244S420 268 600 218V380H0Z" fill="#8A5263" />
      <path d="M0 288C130 256 270 284 380 282S530 268 600 262V380H0Z" fill="#5E3B50" />

      <g>
        <path d="M58 286v-52l46-34 46 34v52z" fill="#E9D3BC" />
        <path d="M104 200l46 34v52h-46z" fill="#D9BDA4" />
        <path d="M48 240l56-42 56 42" fill="none" stroke="#8C3F3A" strokeWidth="10" strokeLinejoin="round" />
        <rect x="70" y="248" width="20" height="20" rx="2" fill="#F6D08A" />
        <path d="M80 248v20M70 258h20" stroke="#8C5A48" strokeWidth="2" />
        <path d="M114 286v-32a10 10 0 0 1 20 0v32z" fill="#7B4A45" />
      </g>

      <path d="M0 318C150 296 330 312 600 300V380H0Z" fill="#3E2B3E" />
      <path d="M44 330V78M556 324V78" stroke="#2B1D2C" strokeWidth="9" strokeLinecap="round" />
      <path d="M26 84h36M538 84h36" stroke="#2B1D2C" strokeWidth="7" strokeLinecap="round" />
      <path d="M44 82Q300 154 556 82" fill="none" stroke="#F1E4D2" strokeWidth="2.4" />

      {folhas.map(({ x, selo, atraso }) => {
        const vencida = selo === "vencida";
        const linha = vencida ? "#C98478" : "#C7BBA8";
        return (
          <g key={x} transform={`translate(${x} ${alturaDaCorda(x).toFixed(1)})`}>
            <g className="balanca" style={{ animationDelay: atraso }}>
              <rect x="-35" y="0" width="70" height="98" rx="3" fill={vencida ? "#F3C3B5" : "#FBF7EE"} />
              <path d="M-23 20h28" stroke={vencida ? "#A33E33" : "#6B5A66"} strokeWidth="5" strokeLinecap="round" />
              <path d="M-23 36h46M-23 47h46M-23 58h30" stroke={linha} strokeWidth="3" strokeLinecap="round" />
              {selo === "pago" && (
                <>
                  <circle cx="16" cy="78" r="12" fill="#6F9C80" />
                  <path
                    d="M10 78l4.5 5 8-10"
                    fill="none"
                    stroke="#FBF7EE"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </>
              )}
              {selo === "aberta" && <circle cx="16" cy="78" r="10.5" fill="none" stroke="#B9AC98" strokeWidth="3" />}
              {vencida && (
                <g className="pisca">
                  <circle cx="16" cy="78" r="13" fill="#B23A2E" />
                  <path d="M16 71v8M16 84.5v.1" stroke="#FBF7EE" strokeWidth="3.6" strokeLinecap="round" />
                </g>
              )}
              <rect x="-25" y="-9" width="7" height="19" rx="2" fill="#D9A25F" />
              <rect x="18" y="-9" width="7" height="19" rx="2" fill="#D9A25F" />
            </g>
          </g>
        );
      })}

      <g>
        <path d="M262 304l12-13h56l12 13z" fill="#FBF7EE" />
        <path d="M280 300l8-18 38 6 4 14z" fill="#E8DCC8" />
        <path d="M250 304h104l-11 46h-82z" fill="#C08A55" />
        <path d="M254 318h96M257 332h90" stroke="#8F6038" strokeWidth="3" />
        <path d="M278 306l5 42M302 306v42M326 306l-5 42" stroke="#8F6038" strokeWidth="2.4" />
        <rect x="244" y="299" width="116" height="9" rx="4.5" fill="#D9A25F" />
      </g>
      <path
        d="M176 344l5-16 5 16M190 346l4-11 5 11M438 344l5-17 5 17M456 346l4-12 5 12M86 350l5-14 5 14"
        fill="#5E4257"
      />
    </svg>
  );
}
