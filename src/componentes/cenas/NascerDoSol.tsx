/** Rodapé: a mesma baía da abertura, com o sol nascendo. Os movimentos ficam em cenas.css. */
export function NascerDoSol() {
  return (
    <svg
      className="aurora"
      viewBox="0 130 1440 450"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="O sol nascendo no mar de Natal, com o Morro do Careca e uma jangada"
    >
      <defs>
        <linearGradient id="ceu2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#15161B" />
          <stop offset=".38" stopColor="#23262F" />
          <stop offset=".68" stopColor="#4A4453" />
          <stop offset=".88" stopColor="#94695F" />
          <stop offset="1" stopColor="#D39C7B" />
        </linearGradient>
        <linearGradient id="mar2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7E625F" />
          <stop offset=".35" stopColor="#3F474E" />
          <stop offset="1" stopColor="#16262A" />
        </linearGradient>
        <radialGradient id="sol2">
          <stop offset="0" stopColor="#FFE0AE" stopOpacity=".55" />
          <stop offset=".3" stopColor="#F0B98C" stopOpacity=".27" />
          <stop offset=".65" stopColor="#F0B98C" stopOpacity=".07" />
          <stop offset="1" stopColor="#F0B98C" stopOpacity="0" />
        </radialGradient>
        <clipPath id="hor">
          <rect y="0" width="1440" height="452" />
        </clipPath>
      </defs>
      <rect y="130" width="1440" height="324" fill="url(#ceu2)" />
      <circle cx="1006" cy="171" r="1" fill="#E6E3DD" opacity="0.30" />
      <circle cx="965" cy="187" r="1.3" fill="#E6E3DD" opacity="0.26" />
      <circle cx="1437" cy="255" r="0.8" fill="#E6E3DD" opacity="0.10" />
      <circle cx="1206" cy="173" r="1" fill="#E6E3DD" opacity="0.30" />
      <circle cx="1246" cy="179" r="1.3" fill="#E6E3DD" opacity="0.28" />
      <circle cx="871" cy="192" r="0.8" fill="#E6E3DD" opacity="0.25" />
      <circle cx="1091" cy="141" r="0.8" fill="#E6E3DD" opacity="0.37" />
      <circle cx="960" cy="180" r="1" fill="#E6E3DD" opacity="0.28" />
      <circle cx="949" cy="199" r="0.8" fill="#E6E3DD" opacity="0.24" />
      <circle cx="1318" cy="229" r="0.8" fill="#E6E3DD" opacity="0.17" />
      <circle cx="811" cy="135" r="0.8" fill="#E6E3DD" opacity="0.38" />
      <circle cx="1016" cy="153" r="1.3" fill="#E6E3DD" opacity="0.34" />
      <circle cx="958" cy="135" r="0.8" fill="#E6E3DD" opacity="0.38" />
      <circle cx="1093" cy="232" r="0.8" fill="#E6E3DD" opacity="0.16" />
      <circle cx="1263" cy="210" r="1" fill="#E6E3DD" opacity="0.21" />
      <circle cx="910" cy="133" r="1" fill="#E6E3DD" opacity="0.39" />
      <circle cx="906" cy="268" r="1" fill="#E6E3DD" opacity="0.07" />
      <circle cx="1246" cy="264" r="0.8" fill="#E6E3DD" opacity="0.08" />
      <circle cx="748" cy="203" r="1.3" fill="#E6E3DD" opacity="0.23" />
      <circle cx="721" cy="196" r="0.8" fill="#E6E3DD" opacity="0.24" />
      <circle cx="1012" cy="139" r="1" fill="#E6E3DD" opacity="0.38" />
      <circle cx="782" cy="132" r="1.3" fill="#E6E3DD" opacity="0.39" />
      <circle cx="791" cy="182" r="1.3" fill="#E6E3DD" opacity="0.27" />
      <circle cx="793" cy="134" r="1.3" fill="#E6E3DD" opacity="0.39" />
      <circle cx="1256" cy="142" r="1" fill="#E6E3DD" opacity="0.37" />
      <circle cx="1155" cy="146" r="0.8" fill="#E6E3DD" opacity="0.36" />
      <circle cx="956" cy="133" r="0.8" fill="#E6E3DD" opacity="0.39" />
      <circle cx="640" cy="173" r="1.3" fill="#E6E3DD" opacity="0.30" />
      <circle cx="883" cy="170" r="0.8" fill="#E6E3DD" opacity="0.30" />
      <circle cx="809" cy="238" r="1" fill="#E6E3DD" opacity="0.14" />
      <circle cx="1437" cy="181" r="1.3" fill="#E6E3DD" opacity="0.28" />
      <circle cx="1153" cy="201" r="0.8" fill="#E6E3DD" opacity="0.23" />
      <circle cx="674" cy="178" r="0.8" fill="#E6E3DD" opacity="0.28" />
      <circle cx="811" cy="204" r="1" fill="#E6E3DD" opacity="0.22" />
      <path d="M560 372h150" stroke="#E9B79C" strokeWidth="5" strokeLinecap="round" opacity="0.28" />
      <path d="M610 384h210" stroke="#E9B79C" strokeWidth="5" strokeLinecap="round" opacity="0.2" />
      <path d="M900 350h120" stroke="#E9B79C" strokeWidth="5" strokeLinecap="round" opacity="0.22" />
      <path d="M860 398h90" stroke="#E9B79C" strokeWidth="5" strokeLinecap="round" opacity="0.3" />
      <path d="M250 360h110" stroke="#E9B79C" strokeWidth="5" strokeLinecap="round" opacity="0.14" />
      <g clipPath="url(#hor)">
        <circle className="clarao" cx="800" cy="444" r="260" fill="url(#sol2)" />
        <circle cx="800" cy="444" r="44" fill="#FBE3B4" />
      </g>
      <rect y="452" width="1440" height="129" fill="url(#mar2)" />
      <rect x="-10" y="430" width="17" height="25" fill="#2A2B35" />
      <rect x="-3" y="435" width="2.4" height="3" fill="#E3C99A" opacity="0.51" />
      <rect x="7" y="434" width="20" height="21" fill="#2A2B35" />
      <rect x="20" y="446" width="2.4" height="3" fill="#E3C99A" opacity="0.47" />
      <rect x="32" y="430" width="34" height="25" fill="#2A2B35" />
      <rect x="39" y="445" width="2.4" height="3" fill="#E3C99A" opacity="0.84" />
      <rect x="41" y="446" width="2.4" height="3" fill="#E3C99A" opacity="0.58" />
      <rect x="48" y="447" width="2.4" height="3" fill="#E3C99A" opacity="0.77" />
      <rect x="66" y="421" width="27" height="34" fill="#2A2B35" />
      <rect x="77" y="434" width="2.4" height="3" fill="#E3C99A" opacity="0.56" />
      <rect x="71" y="433" width="2.4" height="3" fill="#E3C99A" opacity="0.55" />
      <rect x="78" y="441" width="2.4" height="3" fill="#E3C99A" opacity="0.57" />
      <rect x="79" y="432" width="2.4" height="3" fill="#E3C99A" opacity="0.83" />
      <rect x="93" y="441" width="21" height="14" fill="#2A2B35" />
      <rect x="97" y="445" width="2.4" height="3" fill="#E3C99A" opacity="0.81" />
      <rect x="114" y="439" width="22" height="16" fill="#2A2B35" />
      <rect x="129" y="446" width="2.4" height="3" fill="#E3C99A" opacity="0.70" />
      <rect x="138" y="437" width="26" height="18" fill="#2A2B35" />
      <rect x="151" y="444" width="2.4" height="3" fill="#E3C99A" opacity="0.62" />
      <rect x="147" y="443" width="2.4" height="3" fill="#E3C99A" opacity="0.76" />
      <rect x="164" y="441" width="27" height="14" fill="#2A2B35" />
      <rect x="172" y="445" width="2.4" height="3" fill="#E3C99A" opacity="0.44" />
      <rect x="193" y="431" width="16" height="24" fill="#2A2B35" />
      <rect x="197" y="445" width="2.4" height="3" fill="#E3C99A" opacity="0.60" />
      <rect x="211" y="419" width="31" height="36" fill="#2A2B35" />
      <rect x="236" y="429" width="2.4" height="3" fill="#E3C99A" opacity="0.46" />
      <rect x="227" y="429" width="2.4" height="3" fill="#E3C99A" opacity="0.45" />
      <rect x="218" y="424" width="2.4" height="3" fill="#E3C99A" opacity="0.49" />
      <rect x="221" y="430" width="2.4" height="3" fill="#E3C99A" opacity="0.74" />
      <rect x="221" y="435" width="2.4" height="3" fill="#E3C99A" opacity="0.48" />
      <rect x="244" y="428" width="14" height="27" fill="#2A2B35" />
      <rect x="247" y="433" width="2.4" height="3" fill="#E3C99A" opacity="0.63" />
      <rect x="258" y="416" width="30" height="39" fill="#2A2B35" />
      <rect x="267" y="432" width="2.4" height="3" fill="#E3C99A" opacity="0.70" />
      <rect x="276" y="438" width="2.4" height="3" fill="#E3C99A" opacity="0.65" />
      <rect x="281" y="446" width="2.4" height="3" fill="#E3C99A" opacity="0.54" />
      <rect x="266" y="426" width="2.4" height="3" fill="#E3C99A" opacity="0.49" />
      <rect x="281" y="440" width="2.4" height="3" fill="#E3C99A" opacity="0.46" />
      <rect x="290" y="437" width="15" height="18" fill="#2A2B35" />
      <rect x="293" y="445" width="2.4" height="3" fill="#E3C99A" opacity="0.80" />
      <rect x="307" y="442" width="19" height="13" fill="#2A2B35" />
      <rect x="326" y="417" width="26" height="38" fill="#2A2B35" />
      <rect x="342" y="429" width="2.4" height="3" fill="#E3C99A" opacity="0.51" />
      <rect x="335" y="433" width="2.4" height="3" fill="#E3C99A" opacity="0.47" />
      <rect x="337" y="428" width="2.4" height="3" fill="#E3C99A" opacity="0.83" />
      <rect x="347" y="435" width="2.4" height="3" fill="#E3C99A" opacity="0.51" />
      <rect x="354" y="427" width="20" height="28" fill="#2A2B35" />
      <rect x="359" y="437" width="2.4" height="3" fill="#E3C99A" opacity="0.44" />
      <rect x="361" y="442" width="2.4" height="3" fill="#E3C99A" opacity="0.51" />
      <rect x="374" y="433" width="16" height="22" fill="#2A2B35" />
      <rect x="384" y="438" width="2.4" height="3" fill="#E3C99A" opacity="0.66" />
      <rect x="392" y="431" width="14" height="24" fill="#2A2B35" />
      <rect x="397" y="438" width="2.4" height="3" fill="#E3C99A" opacity="0.66" />
      <rect x="411" y="428" width="18" height="27" fill="#2A2B35" />
      <rect x="422" y="443" width="2.4" height="3" fill="#E3C99A" opacity="0.62" />
      <rect x="417" y="441" width="2.4" height="3" fill="#E3C99A" opacity="0.47" />
      <rect x="434" y="427" width="30" height="28" fill="#2A2B35" />
      <rect x="454" y="444" width="2.4" height="3" fill="#E3C99A" opacity="0.46" />
      <rect x="449" y="439" width="2.4" height="3" fill="#E3C99A" opacity="0.78" />
      <rect x="456" y="444" width="2.4" height="3" fill="#E3C99A" opacity="0.66" />
      <rect x="469" y="438" width="34" height="17" fill="#2A2B35" />
      <rect x="474" y="442" width="2.4" height="3" fill="#E3C99A" opacity="0.69" />
      <rect x="498" y="444" width="2.4" height="3" fill="#E3C99A" opacity="0.60" />
      <rect x="503" y="447" width="34" height="8" fill="#2A2B35" />
      <rect x="542" y="439" width="31" height="16" fill="#2A2B35" />
      <rect x="557" y="443" width="2.4" height="3" fill="#E3C99A" opacity="0.76" />
      <rect x="563" y="445" width="2.4" height="3" fill="#E3C99A" opacity="0.64" />
      <rect x="578" y="446" width="30" height="9" fill="#2A2B35" />
      <path
        className="onda o1"
        d="M-120 474q30.0 -3 60.0 0t60.0 0t60.0 0t60.0 0t60.0 0t60.0 0t60.0 0t60.0 0t60.0 0t60.0 0t60.0 0t60.0 0t60.0 0t60.0 0t60.0 0t60.0 0t60.0 0t60.0 0t60.0 0t60.0 0t60.0 0t60.0 0t60.0 0t60.0 0V590H-120Z"
        fill="#5A5559"
        opacity="0.4"
      />
      <path
        className="onda o2"
        d="M-180 500q45.0 -4.5 90.0 0t90.0 0t90.0 0t90.0 0t90.0 0t90.0 0t90.0 0t90.0 0t90.0 0t90.0 0t90.0 0t90.0 0t90.0 0t90.0 0t90.0 0t90.0 0t90.0 0t90.0 0V590H-180Z"
        fill="#2E3C42"
        opacity="0.6"
      />
      <path
        className="onda o3"
        d="M-260 534q65.0 -6.5 130.0 0t130.0 0t130.0 0t130.0 0t130.0 0t130.0 0t130.0 0t130.0 0t130.0 0t130.0 0t130.0 0t130.0 0t130.0 0t130.0 0V590H-260Z"
        fill="#16262A"
        opacity="0.8"
      />
      <path
        className="brilho b0"
        d="M795 457h12"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        className="brilho b1"
        d="M785 461h26"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.73"
      />
      <path
        className="brilho b2"
        d="M788 465h15"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.71"
      />
      <path
        className="brilho b0"
        d="M777 469h27"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.70"
      />
      <path
        className="brilho b1"
        d="M791 473h24"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.68"
      />
      <path
        className="brilho b2"
        d="M792 478h20"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.66"
      />
      <path
        className="brilho b0"
        d="M772 482h38"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.64"
      />
      <path
        className="brilho b1"
        d="M789 486h29"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.62"
      />
      <path
        className="brilho b2"
        d="M777 490h29"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.61"
      />
      <path
        className="brilho b0"
        d="M788 494h39"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.59"
      />
      <path
        className="brilho b1"
        d="M790 498h28"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.57"
      />
      <path
        className="brilho b2"
        d="M786 502h41"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        className="brilho b0"
        d="M780 506h38"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.53"
      />
      <path
        className="brilho b1"
        d="M767 510h29"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.52"
      />
      <path
        className="brilho b2"
        d="M785 514h32"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.50"
      />
      <path
        className="brilho b0"
        d="M792 518h38"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.48"
      />
      <path
        className="brilho b1"
        d="M774 523h45"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.46"
      />
      <path
        className="brilho b2"
        d="M766 527h67"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.44"
      />
      <path
        className="brilho b0"
        d="M795 531h54"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.43"
      />
      <path
        className="brilho b1"
        d="M743 535h74"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.41"
      />
      <path
        className="brilho b2"
        d="M781 539h56"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.39"
      />
      <path
        className="brilho b0"
        d="M743 543h64"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.37"
      />
      <path
        className="brilho b1"
        d="M801 547h47"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.35"
      />
      <path
        className="brilho b2"
        d="M736 551h74"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.34"
      />
      <path
        className="brilho b0"
        d="M754 555h60"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.32"
      />
      <path
        className="brilho b1"
        d="M764 560h43"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.30"
      />
      <path
        className="brilho b2"
        d="M798 564h69"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.28"
      />
      <path
        className="brilho b0"
        d="M750 568h48"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.26"
      />
      <path
        className="brilho b1"
        d="M753 572h69"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.25"
      />
      <path
        className="brilho b2"
        d="M758 576h87"
        stroke="#F0CFA0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.23"
      />
      <g style={{ filter: "brightness(.62) saturate(.8)" }} transform="translate(115 -138) scale(.92)">
        <path
          d="M962 652C1010 636 1040 580 1078 508C1120 428 1172 362 1235 360C1306 358 1352 404 1440 420V700H962Z"
          fill="#2A3E36"
        />
        <ellipse cx="1020" cy="550" rx="17" ry="11" fill="#223530" />
        <ellipse cx="1236" cy="439" rx="12" ry="7" fill="#30483E" />
        <ellipse cx="1431" cy="564" rx="7" ry="5" fill="#385246" />
        <ellipse cx="1251" cy="649" rx="14" ry="9" fill="#223530" />
        <ellipse cx="1301" cy="614" rx="13" ry="8" fill="#30483E" />
        <ellipse cx="1369" cy="497" rx="15" ry="9" fill="#30483E" />
        <ellipse cx="1346" cy="600" rx="12" ry="7" fill="#385246" />
        <ellipse cx="1437" cy="580" rx="16" ry="10" fill="#30483E" />
        <ellipse cx="1231" cy="489" rx="7" ry="5" fill="#263931" />
        <ellipse cx="993" cy="603" rx="10" ry="6" fill="#385246" />
        <ellipse cx="1243" cy="553" rx="9" ry="6" fill="#2B4038" />
        <ellipse cx="1411" cy="503" rx="15" ry="9" fill="#2B4038" />
        <ellipse cx="994" cy="610" rx="11" ry="7" fill="#2B4038" />
        <ellipse cx="1374" cy="499" rx="10" ry="6" fill="#223530" />
        <ellipse cx="1289" cy="461" rx="13" ry="8" fill="#385246" />
        <ellipse cx="1004" cy="586" rx="13" ry="8" fill="#2B4038" />
        <ellipse cx="1220" cy="525" rx="10" ry="6" fill="#385246" />
        <ellipse cx="1288" cy="419" rx="9" ry="6" fill="#263931" />
        <ellipse cx="1228" cy="497" rx="8" ry="5" fill="#223530" />
        <ellipse cx="1379" cy="462" rx="10" ry="6" fill="#263931" />
        <ellipse cx="1263" cy="413" rx="15" ry="10" fill="#385246" />
        <ellipse cx="1243" cy="597" rx="17" ry="10" fill="#263931" />
        <ellipse cx="1285" cy="397" rx="16" ry="10" fill="#223530" />
        <ellipse cx="1299" cy="560" rx="17" ry="10" fill="#263931" />
        <ellipse cx="1288" cy="444" rx="8" ry="5" fill="#263931" />
        <ellipse cx="1398" cy="604" rx="12" ry="7" fill="#263931" />
        <ellipse cx="1304" cy="531" rx="14" ry="9" fill="#2B4038" />
        <ellipse cx="1396" cy="442" rx="16" ry="10" fill="#385246" />
        <ellipse cx="1370" cy="478" rx="14" ry="9" fill="#263931" />
        <ellipse cx="1018" cy="554" rx="10" ry="6" fill="#263931" />
        <ellipse cx="1242" cy="445" rx="14" ry="8" fill="#30483E" />
        <ellipse cx="1277" cy="482" rx="10" ry="6" fill="#263931" />
        <ellipse cx="1084" cy="473" rx="7" ry="5" fill="#223530" />
        <ellipse cx="1385" cy="501" rx="16" ry="10" fill="#2B4038" />
        <ellipse cx="1351" cy="570" rx="10" ry="6" fill="#385246" />
        <ellipse cx="1053" cy="526" rx="9" ry="6" fill="#30483E" />
        <ellipse cx="1092" cy="450" rx="12" ry="8" fill="#385246" />
        <ellipse cx="987" cy="630" rx="15" ry="10" fill="#223530" />
        <ellipse cx="1387" cy="576" rx="15" ry="9" fill="#263931" />
        <ellipse cx="1301" cy="566" rx="17" ry="10" fill="#30483E" />
        <ellipse cx="1326" cy="528" rx="9" ry="6" fill="#30483E" />
        <ellipse cx="1402" cy="589" rx="16" ry="10" fill="#2B4038" />
        <ellipse cx="1357" cy="621" rx="10" ry="6" fill="#385246" />
        <ellipse cx="1218" cy="561" rx="7" ry="5" fill="#223530" />
        <ellipse cx="1379" cy="618" rx="8" ry="5" fill="#263931" />
        <ellipse cx="1301" cy="450" rx="13" ry="8" fill="#263931" />
        <ellipse cx="1311" cy="471" rx="10" ry="6" fill="#30483E" />
        <ellipse cx="1368" cy="608" rx="13" ry="8" fill="#385246" />
        <ellipse cx="1277" cy="411" rx="14" ry="9" fill="#263931" />
        <ellipse cx="1350" cy="428" rx="11" ry="7" fill="#263931" />
        <ellipse cx="1090" cy="488" rx="7" ry="4" fill="#223530" />
        <ellipse cx="1301" cy="594" rx="16" ry="10" fill="#263931" />
        <ellipse cx="1298" cy="494" rx="13" ry="8" fill="#385246" />
        <ellipse cx="1048" cy="527" rx="17" ry="11" fill="#2B4038" />
        <ellipse cx="1230" cy="595" rx="11" ry="7" fill="#2B4038" />
        <ellipse cx="1364" cy="614" rx="9" ry="5" fill="#2B4038" />
        <ellipse cx="1367" cy="473" rx="11" ry="7" fill="#223530" />
        <ellipse cx="1247" cy="560" rx="9" ry="6" fill="#263931" />
        <ellipse cx="1349" cy="434" rx="9" ry="5" fill="#2B4038" />
        <ellipse cx="1238" cy="621" rx="16" ry="10" fill="#385246" />
        <ellipse cx="1040" cy="559" rx="7" ry="4" fill="#223530" />
        <ellipse cx="1244" cy="448" rx="11" ry="7" fill="#263931" />
        <ellipse cx="1008" cy="571" rx="16" ry="10" fill="#263931" />
        <ellipse cx="1290" cy="381" rx="10" ry="6" fill="#30483E" />
        <ellipse cx="1439" cy="477" rx="16" ry="10" fill="#385246" />
        <ellipse cx="1000" cy="605" rx="13" ry="8" fill="#223530" />
        <ellipse cx="1284" cy="548" rx="10" ry="6" fill="#263931" />
        <ellipse cx="1378" cy="649" rx="11" ry="7" fill="#2B4038" />
        <ellipse cx="1065" cy="486" rx="9" ry="5" fill="#2B4038" />
        <ellipse cx="1292" cy="453" rx="7" ry="4" fill="#223530" />
        <ellipse cx="990" cy="610" rx="17" ry="10" fill="#2B4038" />
        <ellipse cx="1334" cy="460" rx="9" ry="6" fill="#385246" />
        <ellipse cx="1362" cy="592" rx="17" ry="10" fill="#2B4038" />
        <ellipse cx="1411" cy="531" rx="15" ry="10" fill="#385246" />
        <ellipse cx="996" cy="624" rx="9" ry="6" fill="#385246" />
        <ellipse cx="1315" cy="519" rx="10" ry="6" fill="#263931" />
        <ellipse cx="1270" cy="499" rx="10" ry="6" fill="#2B4038" />
        <ellipse cx="1397" cy="490" rx="8" ry="5" fill="#263931" />
        <ellipse cx="1082" cy="494" rx="7" ry="5" fill="#30483E" />
        <ellipse cx="1234" cy="561" rx="9" ry="5" fill="#2B4038" />
        <ellipse cx="1068" cy="481" rx="11" ry="7" fill="#2B4038" />
        <ellipse cx="1229" cy="637" rx="9" ry="6" fill="#30483E" />
        <ellipse cx="1306" cy="431" rx="10" ry="6" fill="#385246" />
        <ellipse cx="1416" cy="496" rx="9" ry="5" fill="#263931" />
        <ellipse cx="1317" cy="561" rx="16" ry="10" fill="#2B4038" />
        <ellipse cx="1389" cy="616" rx="13" ry="8" fill="#223530" />
        <ellipse cx="1426" cy="633" rx="8" ry="5" fill="#385246" />
        <ellipse cx="1366" cy="526" rx="11" ry="7" fill="#223530" />
        <ellipse cx="1246" cy="515" rx="7" ry="5" fill="#385246" />
        <ellipse cx="1256" cy="631" rx="9" ry="5" fill="#385246" />
        <ellipse cx="1268" cy="427" rx="12" ry="7" fill="#223530" />
        <ellipse cx="1367" cy="563" rx="16" ry="10" fill="#2B4038" />
        <ellipse cx="1348" cy="526" rx="17" ry="11" fill="#2B4038" />
        <ellipse cx="1069" cy="483" rx="10" ry="6" fill="#223530" />
        <ellipse cx="1352" cy="512" rx="12" ry="8" fill="#385246" />
        <ellipse cx="1278" cy="397" rx="13" ry="8" fill="#385246" />
        <ellipse cx="1384" cy="427" rx="12" ry="7" fill="#2B4038" />
        <ellipse cx="1336" cy="534" rx="16" ry="10" fill="#30483E" />
        <ellipse cx="1354" cy="443" rx="10" ry="6" fill="#263931" />
        <ellipse cx="1420" cy="474" rx="10" ry="6" fill="#385246" />
        <ellipse cx="1371" cy="556" rx="16" ry="10" fill="#2B4038" />
        <ellipse cx="1227" cy="460" rx="17" ry="10" fill="#30483E" />
        <ellipse cx="1240" cy="648" rx="11" ry="7" fill="#263931" />
        <ellipse cx="1303" cy="608" rx="16" ry="10" fill="#223530" />
        <ellipse cx="1080" cy="502" rx="15" ry="9" fill="#30483E" />
        <ellipse cx="1301" cy="507" rx="8" ry="5" fill="#2B4038" />
        <ellipse cx="1268" cy="460" rx="7" ry="4" fill="#2B4038" />
        <ellipse cx="1300" cy="579" rx="11" ry="7" fill="#263931" />
        <ellipse cx="1335" cy="443" rx="8" ry="5" fill="#263931" />
        <ellipse cx="1215" cy="634" rx="10" ry="6" fill="#385246" />
        <ellipse cx="1293" cy="503" rx="16" ry="10" fill="#385246" />
        <ellipse cx="1251" cy="555" rx="10" ry="6" fill="#2B4038" />
        <ellipse cx="1291" cy="446" rx="11" ry="7" fill="#30483E" />
        <ellipse cx="1255" cy="613" rx="11" ry="7" fill="#263931" />
        <ellipse cx="1372" cy="550" rx="12" ry="8" fill="#2B4038" />
        <ellipse cx="1344" cy="399" rx="7" ry="5" fill="#223530" />
        <ellipse cx="1289" cy="472" rx="16" ry="10" fill="#2B4038" />
        <ellipse cx="1289" cy="421" rx="8" ry="5" fill="#30483E" />
        <ellipse cx="1290" cy="543" rx="17" ry="10" fill="#2B4038" />
        <ellipse cx="1437" cy="518" rx="15" ry="9" fill="#223530" />
        <ellipse cx="1304" cy="649" rx="8" ry="5" fill="#385246" />
        <ellipse cx="1284" cy="593" rx="16" ry="10" fill="#223530" />
        <ellipse cx="1435" cy="477" rx="11" ry="7" fill="#30483E" />
        <ellipse cx="1347" cy="396" rx="17" ry="10" fill="#223530" />
        <ellipse cx="1343" cy="626" rx="14" ry="8" fill="#385246" />
        <ellipse cx="1338" cy="423" rx="12" ry="7" fill="#2B4038" />
        <ellipse cx="1364" cy="621" rx="8" ry="5" fill="#385246" />
        <ellipse cx="1229" cy="520" rx="8" ry="5" fill="#2B4038" />
        <ellipse cx="1044" cy="522" rx="12" ry="8" fill="#263931" />
        <ellipse cx="1254" cy="502" rx="17" ry="10" fill="#223530" />
        <ellipse cx="1224" cy="485" rx="13" ry="8" fill="#2B4038" />
        <ellipse cx="1319" cy="574" rx="9" ry="5" fill="#223530" />
        <ellipse cx="1266" cy="486" rx="12" ry="7" fill="#223530" />
        <ellipse cx="1278" cy="608" rx="7" ry="5" fill="#385246" />
        <ellipse cx="1229" cy="555" rx="11" ry="7" fill="#385246" />
        <ellipse cx="1240" cy="410" rx="17" ry="10" fill="#2B4038" />
        <ellipse cx="1321" cy="455" rx="11" ry="7" fill="#385246" />
        <ellipse cx="1345" cy="493" rx="13" ry="8" fill="#263931" />
        <ellipse cx="1365" cy="417" rx="12" ry="8" fill="#223530" />
        <ellipse cx="1292" cy="573" rx="7" ry="5" fill="#263931" />
        <ellipse cx="1326" cy="516" rx="7" ry="4" fill="#385246" />
        <ellipse cx="1255" cy="403" rx="14" ry="9" fill="#263931" />
        <ellipse cx="1422" cy="508" rx="13" ry="8" fill="#263931" />
        <ellipse cx="1367" cy="455" rx="15" ry="9" fill="#2B4038" />
        <ellipse cx="1220" cy="582" rx="8" ry="5" fill="#2B4038" />
        <ellipse cx="1353" cy="636" rx="13" ry="8" fill="#263931" />
        <ellipse cx="1294" cy="404" rx="17" ry="10" fill="#263931" />
        <ellipse cx="1358" cy="597" rx="13" ry="8" fill="#2B4038" />
        <ellipse cx="1440" cy="540" rx="11" ry="7" fill="#2B4038" />
        <ellipse cx="1236" cy="630" rx="13" ry="8" fill="#2B4038" />
        <ellipse cx="1266" cy="563" rx="9" ry="6" fill="#223530" />
        <ellipse cx="1433" cy="632" rx="8" ry="5" fill="#2B4038" />
        <ellipse cx="1018" cy="562" rx="15" ry="10" fill="#223530" />
        <ellipse cx="1309" cy="571" rx="11" ry="7" fill="#223530" />
        <ellipse cx="1029" cy="570" rx="8" ry="5" fill="#2B4038" />
        <ellipse cx="1056" cy="536" rx="11" ry="7" fill="#385246" />
        <ellipse cx="1408" cy="466" rx="14" ry="9" fill="#385246" />
        <ellipse cx="1254" cy="517" rx="11" ry="7" fill="#223530" />
        <ellipse cx="1253" cy="501" rx="15" ry="9" fill="#30483E" />
        <ellipse cx="1204" cy="645" rx="10" ry="6" fill="#385246" />
        <ellipse cx="1317" cy="538" rx="10" ry="6" fill="#2B4038" />
        <ellipse cx="1350" cy="461" rx="9" ry="6" fill="#30483E" />
        <ellipse cx="1240" cy="643" rx="16" ry="10" fill="#385246" />
        <ellipse cx="1294" cy="515" rx="9" ry="5" fill="#263931" />
        <ellipse cx="1243" cy="525" rx="10" ry="6" fill="#30483E" />
        <ellipse cx="1097" cy="476" rx="17" ry="10" fill="#223530" />
        <ellipse cx="1321" cy="478" rx="9" ry="5" fill="#30483E" />
        <ellipse cx="1250" cy="622" rx="16" ry="10" fill="#263931" />
        <ellipse cx="1312" cy="462" rx="16" ry="10" fill="#263931" />
        <ellipse cx="1035" cy="568" rx="9" ry="5" fill="#263931" />
        <ellipse cx="1289" cy="457" rx="13" ry="8" fill="#263931" />
        <ellipse cx="1217" cy="615" rx="9" ry="5" fill="#223530" />
        <ellipse cx="1374" cy="554" rx="12" ry="8" fill="#30483E" />
        <ellipse cx="1228" cy="556" rx="16" ry="10" fill="#263931" />
        <ellipse cx="1340" cy="561" rx="12" ry="8" fill="#385246" />
        <ellipse cx="1317" cy="635" rx="12" ry="7" fill="#223530" />
        <ellipse cx="1316" cy="620" rx="8" ry="5" fill="#223530" />
        <ellipse cx="1284" cy="398" rx="16" ry="10" fill="#2B4038" />
        <ellipse cx="1410" cy="641" rx="9" ry="6" fill="#263931" />
        <ellipse cx="1016" cy="556" rx="13" ry="8" fill="#223530" />
        <ellipse cx="1232" cy="493" rx="14" ry="9" fill="#2B4038" />
        <ellipse cx="1225" cy="471" rx="12" ry="7" fill="#30483E" />
        <ellipse cx="1385" cy="434" rx="8" ry="5" fill="#30483E" />
        <ellipse cx="1239" cy="642" rx="13" ry="8" fill="#30483E" />
        <ellipse cx="1394" cy="474" rx="9" ry="6" fill="#263931" />
        <ellipse cx="1412" cy="645" rx="16" ry="10" fill="#30483E" />
        <ellipse cx="1376" cy="634" rx="7" ry="4" fill="#385246" />
        <ellipse cx="1347" cy="649" rx="13" ry="8" fill="#223530" />
        <ellipse cx="1335" cy="432" rx="16" ry="10" fill="#2B4038" />
        <ellipse cx="1421" cy="430" rx="7" ry="5" fill="#30483E" />
        <ellipse cx="1298" cy="521" rx="13" ry="8" fill="#2B4038" />
        <ellipse cx="985" cy="610" rx="15" ry="9" fill="#385246" />
        <ellipse cx="1364" cy="503" rx="10" ry="6" fill="#263931" />
        <ellipse cx="1095" cy="456" rx="11" ry="7" fill="#263931" />
        <ellipse cx="1281" cy="631" rx="11" ry="7" fill="#30483E" />
        <ellipse cx="1053" cy="536" rx="12" ry="7" fill="#263931" />
        <ellipse cx="1263" cy="539" rx="13" ry="8" fill="#223530" />
        <ellipse cx="1384" cy="454" rx="9" ry="6" fill="#263931" />
        <ellipse cx="1217" cy="578" rx="9" ry="6" fill="#2B4038" />
        <ellipse cx="1345" cy="533" rx="8" ry="5" fill="#223530" />
        <ellipse cx="1400" cy="648" rx="11" ry="7" fill="#30483E" />
        <ellipse cx="1241" cy="634" rx="8" ry="5" fill="#2B4038" />
        <ellipse cx="1009" cy="568" rx="17" ry="10" fill="#385246" />
        <ellipse cx="1401" cy="450" rx="9" ry="6" fill="#385246" />
        <ellipse cx="1422" cy="635" rx="10" ry="6" fill="#30483E" />
        <ellipse cx="1415" cy="466" rx="8" ry="5" fill="#30483E" />
        <ellipse cx="1387" cy="584" rx="16" ry="10" fill="#385246" />
        <ellipse cx="1405" cy="452" rx="16" ry="10" fill="#30483E" />
        <ellipse cx="1315" cy="564" rx="8" ry="5" fill="#263931" />
        <ellipse cx="1068" cy="498" rx="12" ry="8" fill="#223530" />
        <ellipse cx="1356" cy="510" rx="15" ry="9" fill="#263931" />
        <ellipse cx="1416" cy="441" rx="9" ry="6" fill="#2B4038" />
        <ellipse cx="1404" cy="644" rx="16" ry="10" fill="#223530" />
        <ellipse cx="1275" cy="405" rx="12" ry="7" fill="#223530" />
        <ellipse cx="1370" cy="518" rx="9" ry="6" fill="#385246" />
        <ellipse cx="1430" cy="435" rx="15" ry="9" fill="#385246" />
        <ellipse cx="1232" cy="450" rx="7" ry="5" fill="#385246" />
        <ellipse cx="1320" cy="443" rx="7" ry="4" fill="#30483E" />
        <ellipse cx="1264" cy="392" rx="7" ry="4" fill="#263931" />
        <ellipse cx="992" cy="612" rx="7" ry="5" fill="#263931" />
        <ellipse cx="1371" cy="542" rx="14" ry="9" fill="#263931" />
        <ellipse cx="1269" cy="463" rx="11" ry="7" fill="#223530" />
        <ellipse cx="1249" cy="488" rx="12" ry="8" fill="#385246" />
        <ellipse cx="1268" cy="620" rx="14" ry="8" fill="#385246" />
        <ellipse cx="1217" cy="646" rx="10" ry="6" fill="#30483E" />
        <ellipse cx="1410" cy="492" rx="13" ry="8" fill="#385246" />
        <ellipse cx="1114" cy="449" rx="14" ry="9" fill="#263931" />
        <ellipse cx="1324" cy="598" rx="14" ry="8" fill="#2B4038" />
        <ellipse cx="1287" cy="488" rx="12" ry="7" fill="#223530" />
        <ellipse cx="1277" cy="642" rx="10" ry="6" fill="#385246" />
        <ellipse cx="1008" cy="590" rx="8" ry="5" fill="#223530" />
        <ellipse cx="1362" cy="600" rx="10" ry="6" fill="#223530" />
        <ellipse cx="1032" cy="571" rx="8" ry="5" fill="#2B4038" />
        <ellipse cx="1074" cy="508" rx="15" ry="10" fill="#263931" />
        <ellipse cx="1430" cy="632" rx="14" ry="9" fill="#263931" />
        <ellipse cx="1353" cy="600" rx="9" ry="5" fill="#385246" />
        <ellipse cx="1403" cy="423" rx="12" ry="8" fill="#263931" />
        <ellipse cx="1292" cy="488" rx="16" ry="10" fill="#2B4038" />
        <ellipse cx="1429" cy="464" rx="10" ry="6" fill="#263931" />
        <ellipse cx="1381" cy="483" rx="9" ry="5" fill="#263931" />
        <ellipse cx="1433" cy="567" rx="8" ry="5" fill="#2B4038" />
        <ellipse cx="986" cy="618" rx="12" ry="7" fill="#385246" />
        <ellipse cx="1212" cy="644" rx="9" ry="6" fill="#223530" />
        <ellipse cx="1338" cy="571" rx="12" ry="8" fill="#263931" />
        <ellipse cx="997" cy="603" rx="15" ry="9" fill="#2B4038" />
        <ellipse cx="1400" cy="484" rx="17" ry="10" fill="#223530" />
        <ellipse cx="1011" cy="571" rx="9" ry="6" fill="#385246" />
        <ellipse cx="1015" cy="564" rx="14" ry="9" fill="#2B4038" />
        <ellipse cx="1249" cy="440" rx="10" ry="6" fill="#2B4038" />
        <ellipse cx="1375" cy="535" rx="9" ry="6" fill="#30483E" />
        <ellipse cx="1344" cy="629" rx="8" ry="5" fill="#385246" />
        <ellipse cx="1332" cy="535" rx="13" ry="8" fill="#223530" />
        <ellipse cx="1396" cy="473" rx="12" ry="8" fill="#2B4038" />
        <ellipse cx="1334" cy="406" rx="9" ry="5" fill="#223530" />
        <ellipse cx="1426" cy="603" rx="13" ry="8" fill="#263931" />
        <ellipse cx="1004" cy="578" rx="8" ry="5" fill="#2B4038" />
        <ellipse cx="1418" cy="468" rx="10" ry="6" fill="#2B4038" />
        <ellipse cx="1235" cy="373" rx="12" ry="7" fill="#223530" />
        <ellipse cx="1324" cy="494" rx="13" ry="8" fill="#223530" />
        <ellipse cx="1242" cy="440" rx="13" ry="8" fill="#385246" />
        <ellipse cx="993" cy="598" rx="11" ry="7" fill="#385246" />
        <ellipse cx="1267" cy="432" rx="9" ry="6" fill="#385246" />
        <ellipse cx="1434" cy="622" rx="16" ry="10" fill="#2B4038" />
        <ellipse cx="1138" cy="413" rx="15" ry="10" fill="#223530" />
        <ellipse cx="1248" cy="578" rx="16" ry="10" fill="#30483E" />
        <ellipse cx="1307" cy="503" rx="11" ry="7" fill="#385246" />
        <ellipse cx="1081" cy="466" rx="16" ry="10" fill="#223530" />
        <ellipse cx="1337" cy="510" rx="12" ry="7" fill="#223530" />
        <ellipse cx="1394" cy="644" rx="15" ry="9" fill="#385246" />
        <ellipse cx="1388" cy="429" rx="9" ry="6" fill="#30483E" />
        <ellipse cx="1314" cy="637" rx="14" ry="8" fill="#385246" />
        <ellipse cx="1230" cy="644" rx="10" ry="6" fill="#385246" />
        <ellipse cx="993" cy="617" rx="15" ry="9" fill="#263931" />
        <ellipse cx="1026" cy="580" rx="16" ry="10" fill="#263931" />
        <ellipse cx="1437" cy="475" rx="16" ry="10" fill="#2B4038" />
        <ellipse cx="1309" cy="474" rx="11" ry="7" fill="#385246" />
        <ellipse cx="1240" cy="523" rx="17" ry="10" fill="#30483E" />
        <ellipse cx="1327" cy="542" rx="15" ry="9" fill="#223530" />
        <ellipse cx="1417" cy="486" rx="13" ry="8" fill="#223530" />
        <ellipse cx="1419" cy="498" rx="16" ry="10" fill="#385246" />
        <ellipse cx="1287" cy="457" rx="15" ry="9" fill="#385246" />
        <ellipse cx="1293" cy="407" rx="7" ry="5" fill="#385246" />
        <ellipse cx="1226" cy="648" rx="13" ry="8" fill="#263931" />
        <ellipse cx="1019" cy="578" rx="14" ry="9" fill="#263931" />
        <ellipse cx="1362" cy="496" rx="10" ry="6" fill="#263931" />
        <ellipse cx="1248" cy="515" rx="12" ry="8" fill="#385246" />
        <ellipse cx="1284" cy="419" rx="10" ry="6" fill="#223530" />
        <ellipse cx="1099" cy="479" rx="8" ry="5" fill="#2B4038" />
        <ellipse cx="1275" cy="384" rx="9" ry="6" fill="#2B4038" />
        <ellipse cx="1376" cy="458" rx="14" ry="9" fill="#263931" />
        <ellipse cx="1355" cy="542" rx="13" ry="8" fill="#263931" />
        <ellipse cx="1087" cy="499" rx="13" ry="8" fill="#30483E" />
        <ellipse cx="1280" cy="629" rx="15" ry="9" fill="#385246" />
        <ellipse cx="1065" cy="512" rx="13" ry="8" fill="#30483E" />
        <ellipse cx="1372" cy="588" rx="15" ry="9" fill="#223530" />
        <ellipse cx="1413" cy="427" rx="10" ry="6" fill="#223530" />
        <ellipse cx="1258" cy="612" rx="8" ry="5" fill="#2B4038" />
        <ellipse cx="1265" cy="527" rx="7" ry="5" fill="#30483E" />
        <ellipse cx="1301" cy="469" rx="12" ry="7" fill="#263931" />
        <ellipse cx="1086" cy="460" rx="9" ry="6" fill="#2B4038" />
        <ellipse cx="1104" cy="441" rx="10" ry="6" fill="#223530" />
        <ellipse cx="1063" cy="512" rx="9" ry="5" fill="#2B4038" />
        <ellipse cx="1328" cy="552" rx="14" ry="8" fill="#223530" />
        <ellipse cx="1439" cy="607" rx="15" ry="10" fill="#263931" />
        <ellipse cx="995" cy="608" rx="7" ry="5" fill="#2B4038" />
        <ellipse cx="1267" cy="454" rx="9" ry="6" fill="#223530" />
        <ellipse cx="1296" cy="567" rx="14" ry="9" fill="#385246" />
        <ellipse cx="1283" cy="615" rx="9" ry="6" fill="#2B4038" />
        <ellipse cx="1232" cy="515" rx="10" ry="6" fill="#263931" />
        <ellipse cx="1220" cy="647" rx="8" ry="5" fill="#2B4038" />
        <ellipse cx="991" cy="605" rx="11" ry="7" fill="#2B4038" />
        <ellipse cx="1393" cy="553" rx="12" ry="8" fill="#2B4038" />
        <ellipse cx="1250" cy="421" rx="12" ry="7" fill="#30483E" />
        <ellipse cx="1292" cy="438" rx="11" ry="7" fill="#223530" />
        <ellipse cx="1355" cy="647" rx="16" ry="10" fill="#223530" />
        <ellipse cx="993" cy="605" rx="14" ry="8" fill="#30483E" />
        <ellipse cx="1260" cy="441" rx="10" ry="6" fill="#30483E" />
        <ellipse cx="1421" cy="551" rx="8" ry="5" fill="#30483E" />
        <ellipse cx="1314" cy="586" rx="8" ry="5" fill="#2B4038" />
        <ellipse cx="1315" cy="575" rx="15" ry="9" fill="#2B4038" />
        <ellipse cx="1322" cy="620" rx="13" ry="8" fill="#263931" />
        <ellipse cx="1351" cy="625" rx="14" ry="9" fill="#263931" />
        <ellipse cx="1274" cy="545" rx="16" ry="10" fill="#2B4038" />
        <ellipse cx="1379" cy="481" rx="16" ry="10" fill="#263931" />
        <ellipse cx="1023" cy="569" rx="14" ry="9" fill="#385246" />
        <ellipse cx="1304" cy="645" rx="14" ry="8" fill="#385246" />
        <ellipse cx="1410" cy="494" rx="7" ry="4" fill="#385246" />
        <ellipse cx="1401" cy="458" rx="12" ry="7" fill="#385246" />
        <ellipse cx="1284" cy="553" rx="13" ry="8" fill="#385246" />
        <ellipse cx="1000" cy="593" rx="12" ry="7" fill="#385246" />
        <path
          d="M1200 374C1214 368 1226 370 1232 378C1224 440 1196 520 1176 668H1010C1080 610 1160 470 1200 374Z"
          fill="#CFC5AC"
        />
        <path d="M1200 374C1160 470 1080 610 1010 668H1072C1120 600 1178 480 1212 372Z" fill="#E4DBC3" />
        <path
          d="M900 668C1000 646 1130 652 1240 660C1330 666 1400 656 1440 650V800H740C800 740 850 682 900 668Z"
          fill="#8C8A78"
        />
        <path d="M900 668C1000 646 1130 652 1240 660L1200 676C1090 670 980 676 850 716Z" fill="#B5AF99" />
      </g>
      <g transform="translate(176 -88) scale(.86)">
        <g className="jangada">
          <path d="M470 664h92l-12 11h-70z" fill="#6B4F40" />
          <path d="M516 664V566" stroke="#C9B79A" strokeWidth="3" />
          <path d="M519 568C560 596 572 632 566 656H519Z" fill="#EFE6D3" />
          <path d="M519 568C540 600 546 632 542 656H519Z" fill="#D8CBB1" />
          <path d="M478 684h84M490 692h56" stroke="#EFE6D3" strokeWidth="2.4" opacity=".28" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
