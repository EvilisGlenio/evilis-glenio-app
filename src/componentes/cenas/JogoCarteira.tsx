/** Jogo de plataforma com fichas que terminam na carteira. Os movimentos ficam em cenas.css. */
export function JogoCarteira() {
  return (
    <svg
      className="capa"
      viewBox="0 0 600 380"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Um jogo de plataforma, com uma criança pulando atrás de fichas que terminam numa carteira"
    >
      <defs>
        <linearGradient id="cj" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A274A" />
          <stop offset="1" stopColor="#75699F" />
        </linearGradient>
      </defs>
      <rect width="600" height="380" fill="url(#cj)" />
      <circle cx="278" cy="86" r="0.8" fill="#F1EDE4" opacity="0.33" />
      <circle cx="406" cy="78" r="1.1" fill="#F1EDE4" opacity="0.65" />
      <circle cx="48" cy="125" r="1.5" fill="#F1EDE4" opacity="0.57" />
      <circle cx="437" cy="42" r="1.1" fill="#F1EDE4" opacity="0.68" />
      <circle cx="254" cy="42" r="0.8" fill="#F1EDE4" opacity="0.30" />
      <circle cx="304" cy="204" r="1.5" fill="#F1EDE4" opacity="0.28" />
      <circle cx="413" cy="175" r="0.8" fill="#F1EDE4" opacity="0.66" />
      <circle cx="123" cy="54" r="1.1" fill="#F1EDE4" opacity="0.65" />
      <circle cx="464" cy="201" r="1.1" fill="#F1EDE4" opacity="0.38" />
      <circle cx="486" cy="49" r="0.8" fill="#F1EDE4" opacity="0.65" />
      <circle cx="33" cy="87" r="1.1" fill="#F1EDE4" opacity="0.31" />
      <circle cx="142" cy="164" r="0.8" fill="#F1EDE4" opacity="0.68" />
      <circle cx="2" cy="170" r="0.8" fill="#F1EDE4" opacity="0.65" />
      <circle cx="122" cy="8" r="0.8" fill="#F1EDE4" opacity="0.31" />
      <circle cx="551" cy="113" r="1.5" fill="#F1EDE4" opacity="0.47" />
      <circle cx="553" cy="96" r="1.1" fill="#F1EDE4" opacity="0.34" />
      <circle cx="459" cy="156" r="0.8" fill="#F1EDE4" opacity="0.33" />
      <circle cx="365" cy="211" r="0.8" fill="#F1EDE4" opacity="0.37" />
      <circle cx="410" cy="188" r="1.5" fill="#F1EDE4" opacity="0.37" />
      <circle cx="597" cy="220" r="0.8" fill="#F1EDE4" opacity="0.64" />
      <circle cx="241" cy="200" r="0.8" fill="#F1EDE4" opacity="0.53" />
      <circle cx="26" cy="84" r="1.5" fill="#F1EDE4" opacity="0.48" />
      <circle cx="339" cy="153" r="1.1" fill="#F1EDE4" opacity="0.30" />
      <circle cx="529" cy="84" r="0.8" fill="#F1EDE4" opacity="0.43" />
      <circle cx="592" cy="129" r="0.8" fill="#F1EDE4" opacity="0.42" />
      <circle cx="365" cy="6" r="0.8" fill="#F1EDE4" opacity="0.35" />
      <circle cx="266" cy="75" r="0.8" fill="#F1EDE4" opacity="0.39" />
      <circle cx="171" cy="117" r="0.8" fill="#F1EDE4" opacity="0.26" />
      <circle cx="468" cy="179" r="1.1" fill="#F1EDE4" opacity="0.41" />
      <circle cx="467" cy="127" r="0.8" fill="#F1EDE4" opacity="0.44" />
      <circle cx="139" cy="212" r="1.1" fill="#F1EDE4" opacity="0.48" />
      <circle cx="574" cy="126" r="0.8" fill="#F1EDE4" opacity="0.55" />
      <circle cx="103" cy="186" r="1.1" fill="#F1EDE4" opacity="0.26" />
      <circle cx="564" cy="179" r="1.1" fill="#F1EDE4" opacity="0.68" />
      <circle cx="592" cy="136" r="0.8" fill="#F1EDE4" opacity="0.27" />
      <circle cx="270" cy="174" r="1.1" fill="#F1EDE4" opacity="0.53" />
      <circle cx="580" cy="82" r="0.8" fill="#F1EDE4" opacity="0.47" />
      <circle cx="167" cy="212" r="1.5" fill="#F1EDE4" opacity="0.50" />
      <circle cx="418" cy="20" r="1.1" fill="#F1EDE4" opacity="0.31" />
      <circle cx="337" cy="176" r="1.5" fill="#F1EDE4" opacity="0.65" />
      <circle cx="470" cy="84" r="36" fill="#F1E6F2" opacity=".92" />
      <circle cx="486" cy="76" r="32" fill="#3C375F" />
      <path d="M0 300l70-70 60 52 90-96 100 104 80-66 92 78 108-92v170H0z" fill="#4D477A" />
      <path d="M0 344c80-40 150-30 220-6s160 14 230-12 110-20 150-6v60H0z" fill="#3A3560" />
      <path d="M34 276h136l-14 26q-44 22-108 0z" fill="#6A4E63" />
      <path d="M48 302q54 20 108 0l-5 8q-48 14-98 0z" fill="#543D52" />
      <rect x="30" y="268" width="144" height="13" rx="6.5" fill="#9CC4A6" />
      <path d="M42 279q5 9 10 0z" fill="#9CC4A6" />
      <path d="M64 279q5 9 10 0z" fill="#9CC4A6" />
      <path d="M86 279q5 9 10 0z" fill="#9CC4A6" />
      <path d="M108 279q5 9 10 0z" fill="#9CC4A6" />
      <path d="M130 279q5 9 10 0z" fill="#9CC4A6" />
      <path d="M152 279q5 9 10 0z" fill="#9CC4A6" />
      <path d="M214 230h112l-14 26q-32 22-84 0z" fill="#6A4E63" />
      <path d="M228 256q42 20 84 0l-5 8q-36 14-74 0z" fill="#543D52" />
      <rect x="210" y="222" width="120" height="13" rx="6.5" fill="#9CC4A6" />
      <path d="M222 233q5 9 10 0z" fill="#9CC4A6" />
      <path d="M244 233q5 9 10 0z" fill="#9CC4A6" />
      <path d="M266 233q5 9 10 0z" fill="#9CC4A6" />
      <path d="M288 233q5 9 10 0z" fill="#9CC4A6" />
      <path d="M310 233q5 9 10 0z" fill="#9CC4A6" />
      <path d="M404 278h166l-14 26q-59 22-138 0z" fill="#6A4E63" />
      <path d="M418 304q69 20 138 0l-5 8q-63 14-128 0z" fill="#543D52" />
      <rect x="400" y="270" width="174" height="13" rx="6.5" fill="#9CC4A6" />
      <path d="M412 281q5 9 10 0z" fill="#9CC4A6" />
      <path d="M434 281q5 9 10 0z" fill="#9CC4A6" />
      <path d="M456 281q5 9 10 0z" fill="#9CC4A6" />
      <path d="M478 281q5 9 10 0z" fill="#9CC4A6" />
      <path d="M500 281q5 9 10 0z" fill="#9CC4A6" />
      <path d="M522 281q5 9 10 0z" fill="#9CC4A6" />
      <path d="M544 281q5 9 10 0z" fill="#9CC4A6" />
      <g transform="translate(82 232) scale(1)">
        <g className="flutua" style={{ animationDelay: "0s" }}>
          <circle r="15" fill="#B98A3A" cy="2.5" />
          <circle r="15" fill="#F0C97C" />
          <path d="M0-8l7 8-7 8-7-8z" fill="#8A6325" />
        </g>
      </g>
      <g transform="translate(122 232) scale(1)">
        <g className="flutua" style={{ animationDelay: "-0.6s" }}>
          <circle r="15" fill="#B98A3A" cy="2.5" />
          <circle r="15" fill="#F0C97C" />
          <path d="M0-8l7 8-7 8-7-8z" fill="#8A6325" />
        </g>
      </g>
      <g transform="translate(192 158)">
        <g className="pula">
          <path d="M-9 30l-9 15M7 30l13 9" stroke="#2C2A4A" strokeWidth="8" strokeLinecap="round" />
          <path d="M-19 45h-6M20 39l5-4" stroke="#F1EDE4" strokeWidth="7" strokeLinecap="round" />
          <path d="M-13 2h26l4 30h-34z" fill="#DD8468" />
          <path d="M12 8l20-16M-12 8l-17 9" stroke="#DD8468" strokeWidth="8" strokeLinecap="round" />
          <circle cx="34" cy="-10" r="5" fill="#A66A4C" />
          <circle cx="-31" cy="18" r="5" fill="#A66A4C" />
          <circle cy="-15" r="18" fill="#A66A4C" />
          <path d="M-18-14c-3-24 36-28 37-4-10 1-18-3-22-9-2 7-8 11-15 13z" fill="#2B1C22" />
          <circle cx="-19" cy="-22" r="8" fill="#2B1C22" />
          <circle cx="6" cy="-13" r="2.1" fill="#2B1C22" />
          <circle cx="14" cy="-13" r="2.1" fill="#2B1C22" />
          <path d="M6-6q5 4 9-1" stroke="#2B1C22" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      </g>
      <g transform="translate(252 150) scale(1)">
        <g className="flutua" style={{ animationDelay: "-1.2s" }}>
          <circle r="15" fill="#B98A3A" cy="2.5" />
          <circle r="15" fill="#F0C97C" />
          <path d="M0-8l7 8-7 8-7-8z" fill="#8A6325" />
        </g>
      </g>
      <g transform="translate(306 126) scale(1)">
        <g className="flutua" style={{ animationDelay: "-1.8s" }}>
          <circle r="15" fill="#B98A3A" cy="2.5" />
          <circle r="15" fill="#F0C97C" />
          <path d="M0-8l7 8-7 8-7-8z" fill="#8A6325" />
        </g>
      </g>
      <g transform="translate(366 128) scale(1)">
        <g className="flutua" style={{ animationDelay: "-2.4s" }}>
          <circle r="15" fill="#B98A3A" cy="2.5" />
          <circle r="15" fill="#F0C97C" />
          <path d="M0-8l7 8-7 8-7-8z" fill="#8A6325" />
        </g>
      </g>
      <g transform="translate(424 154) scale(0.92)">
        <g className="flutua" style={{ animationDelay: "-3s" }}>
          <circle r="15" fill="#B98A3A" cy="2.5" />
          <circle r="15" fill="#F0C97C" />
          <path d="M0-8l7 8-7 8-7-8z" fill="#8A6325" />
        </g>
      </g>
      <g transform="translate(486 224)">
        <path d="M-50-26q0-12 12-12h72q10 0 10 10v10h-94z" fill="#A8C5B0" />
        <rect x="-54" y="-22" width="108" height="66" rx="12" fill="#C97E66" />
        <rect
          x="-47"
          y="-15"
          width="94"
          height="52"
          rx="8"
          fill="none"
          stroke="#9A5A46"
          strokeWidth="2.5"
          strokeDasharray="7 6"
        />
        <path d="M54 0H26a11 11 0 0 0 0 22h28z" fill="#9A5A46" />
        <circle cx="29" cy="11" r="5" fill="#F0C97C" />
      </g>
    </svg>
  );
}
