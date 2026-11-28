/**
 * Ilustrasi simbolis untuk kisah nabi — hanya benda dan pemandangan,
 * TIDAK pernah menggambar sosok nabi. Gaya lembut khas Belajar Ngaji.
 */
export function ProphetArt({ n }: { n: number }) {
  const skyId = `pa-sky-${n}`;
  return (
    <svg
      viewBox="0 0 320 180"
      className="h-auto w-full rounded-3xl ring-2 ring-sky-100"
      role="img"
      aria-label={`Ilustrasi kisah nabi nomor ${n}`}
    >
      <defs>
        <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="70%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#FEF9EC" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#${skyId})`} />
      {n === 1 && <AdamArt />}
      {n === 2 && <IdrisArt />}
      {n === 3 && <NuhArt />}
      {n === 4 && <HudArt />}
      {n === 5 && <ShalihArt />}
      {n === 6 && <IbrahimArt />}
      {n === 7 && <LuthArt />}
      {n === 8 && <IsmailArt />}
      {n > 8 && <FallbackArt />}
    </svg>
  );
}

function Sun({ cx, cy, r = 16 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 8} fill="#FDE68A" opacity="0.45" />
      <circle cx={cx} cy={cy} r={r} fill="#FFD66E" stroke="#F5B81E" strokeWidth="2.5" />
    </g>
  );
}

function Cloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#ffffff" opacity="0.95">
      <ellipse cx="0" cy="0" rx="26" ry="13" />
      <ellipse cx="-14" cy="4" rx="16" ry="9" />
      <ellipse cx="15" cy="4" rx="18" ry="10" />
    </g>
  );
}

function AdamArt() {
  return (
    <g>
      <Sun cx={42} cy={34} />
      <Cloud x={250} y={30} s={0.8} />
      {/* bukit hijau */}
      <path d="M0,132 Q80,104 170,126 T320,120 V180 H0 Z" fill="#86EFAC" />
      <path d="M0,152 Q110,132 220,148 T320,146 V180 H0 Z" fill="#4ADE80" />
      {/* sungai kecil */}
      <path d="M196,180 C216,158 196,150 224,136 C240,128 236,120 252,112 L268,120 C252,130 258,138 240,148 C216,160 236,166 218,180 Z" fill="#7DD3FC" opacity="0.9" />
      {/* pohon besar */}
      <path d="M104,150 C108,118 108,96 102,74 L118,74 C112,98 112,120 116,150 Z" fill="#A16207" />
      <circle cx="110" cy="58" r="34" fill="#22C55E" />
      <circle cx="82" cy="72" r="22" fill="#4ADE80" />
      <circle cx="140" cy="72" r="24" fill="#16A34A" opacity="0.85" />
      <circle cx="96" cy="50" r="4" fill="#EF4444" />
      <circle cx="122" cy="62" r="4" fill="#EF4444" />
      <circle cx="110" cy="76" r="4" fill="#F97316" />
      <circle cx="134" cy="46" r="4" fill="#EF4444" />
      {/* bunga-bunga */}
      <circle cx="52" cy="156" r="3.4" fill="#FF8FBF" />
      <circle cx="66" cy="164" r="3" fill="#fff" />
      <circle cx="168" cy="158" r="3.4" fill="#FFD66E" />
      <circle cx="288" cy="160" r="3.4" fill="#FF8FBF" />
    </g>
  );
}

function IdrisArt() {
  return (
    <g>
      <Cloud x={52} y={28} s={0.7} />
      <Cloud x={272} y={40} s={0.6} />
      {/* bintang-bintang kecil */}
      <path d="M250,16 l1.8,4.4 4.4,1.8 -4.4,1.8 -1.8,4.4 -1.8,-4.4 -4.4,-1.8 4.4,-1.8Z" fill="#FFD66E" />
      <path d="M84,52 l1.4,3.4 3.4,1.4 -3.4,1.4 -1.4,3.4 -1.4,-3.4 -3.4,-1.4 3.4,-1.4Z" fill="#FFD66E" />
      {/* meja / alas */}
      <rect x="0" y="132" width="320" height="48" fill="#FDE68A" />
      <rect x="0" y="132" width="320" height="7" fill="#F59E0B" opacity="0.55" />
      {/* buku terbuka */}
      <path d="M96,148 C118,134 142,134 160,146 C178,134 202,134 224,148 V108 C202,95 178,95 160,106 C142,95 118,95 96,108 Z" fill="#ffffff" stroke="#7EC8F7" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M160,106 V146" stroke="#BAE6FD" strokeWidth="3" />
      <path d="M108,112 C124,103 140,103 152,110 M108,124 C124,115 140,115 152,122 M168,110 C180,103 196,103 212,112 M168,122 C180,115 196,115 212,124" stroke="#7DD3FC" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      {/* pena bulu */}
      <path d="M226,120 C252,96 258,66 250,44 C226,52 208,78 210,106 C212,118 218,124 226,120Z" fill="#ffffff" stroke="#94A3B8" strokeWidth="2.4" />
      <path d="M214,112 C226,90 238,68 248,50" stroke="#94A3B8" strokeWidth="2.2" fill="none" />
      {/* gulungan kain + jarum */}
      <rect x="28" y="112" width="52" height="26" rx="12" fill="#FFB7D5" stroke="#F472B6" strokeWidth="2.4" />
      <circle cx="41" cy="125" r="6.5" fill="#FCE7F3" stroke="#F472B6" strokeWidth="2" />
      <path d="M262,128 L300,104" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
      <circle cx="298" cy="106" r="3.6" fill="none" stroke="#64748B" strokeWidth="2" />
      <path d="M262,128 C276,116 288,118 300,106" stroke="#E7548F" strokeWidth="2" fill="none" strokeDasharray="4 3" />
    </g>
  );
}

function NuhArt() {
  return (
    <g>
      {/* pelangi */}
      <path d="M196,104 A76,76 0 0 1 348,104" fill="none" stroke="#FCA5A5" strokeWidth="7" opacity="0.8" />
      <path d="M204,104 A68,68 0 0 1 340,104" fill="none" stroke="#FCD34D" strokeWidth="7" opacity="0.8" />
      <path d="M212,104 A60,60 0 0 1 332,104" fill="none" stroke="#86EFAC" strokeWidth="7" opacity="0.8" />
      <Sun cx={40} cy={32} r={14} />
      {/* burung */}
      <path d="M84,44 q6,-6 12,0 q6,-6 12,0" fill="none" stroke="#0369A1" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M120,26 q5,-5 10,0 q5,-5 10,0" fill="none" stroke="#0369A1" strokeWidth="2.4" strokeLinecap="round" />
      {/* laut */}
      <path d="M0,118 Q40,106 80,118 T160,118 T240,118 T320,118 V180 H0 Z" fill="#38BDF8" />
      <path d="M0,140 Q40,130 80,140 T160,140 T240,140 T320,140 V180 H0 Z" fill="#0EA5E9" opacity="0.75" />
      {/* kapal */}
      <g>
        <path d="M88,120 L232,120 L214,148 L106,148 Z" fill="#B45309" stroke="#92400E" strokeWidth="3" strokeLinejoin="round" />
        <rect x="118" y="88" width="84" height="32" rx="4" fill="#D97706" stroke="#92400E" strokeWidth="3" />
        <path d="M110,90 L160,64 L210,90 Z" fill="#92400E" />
        <rect x="150" y="100" width="20" height="20" rx="3" fill="#78350F" />
        <path d="M160,64 V48" stroke="#78350F" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M160,48 l20,6 -20,6 Z" fill="#FF8FBF" />
        <circle cx="132" cy="104" r="4" fill="#FEF3C7" />
        <circle cx="188" cy="104" r="4" fill="#FEF3C7" />
      </g>
      <path d="M20,162 q10,-8 20,0 q10,8 20,0 M236,166 q10,-8 20,0 q10,8 20,0" fill="none" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function HudArt() {
  return (
    <g>
      <Sun cx={286} cy={30} r={13} />
      {/* menara kuno */}
      <g fill="#D6A860" stroke="#B57F3F" strokeWidth="2.4">
        <rect x="238" y="96" width="52" height="58" rx="3" />
        <rect x="246" y="72" width="36" height="26" rx="3" />
        <rect x="254" y="52" width="20" height="22" rx="3" />
      </g>
      <rect x="258" y="106" width="12" height="18" rx="5" fill="#92400E" />
      <rect x="258" y="80" width="10" height="12" rx="4" fill="#92400E" />
      {/* tanah berpasir */}
      <path d="M0,152 Q90,140 190,150 T320,148 V180 H0 Z" fill="#FDE68A" />
      <path d="M0,166 Q120,156 320,164 V180 H0 Z" fill="#FCD34D" opacity="0.7" />
      {/* pohon palem miring tertiup angin */}
      <path d="M74,156 C78,124 88,100 108,86" fill="none" stroke="#A16207" strokeWidth="7" strokeLinecap="round" />
      <path d="M108,86 q-22,-14 -36,-6 M108,86 q-8,-20 -24,-24 M108,86 q6,-20 22,-26 M108,86 q20,-10 34,-2 M108,86 q16,2 26,12" fill="none" stroke="#22C55E" strokeWidth="5.4" strokeLinecap="round" />
      {/* angin berputar */}
      <path d="M150,52 C186,36 214,58 202,78 C192,94 168,90 170,76 C172,66 184,66 186,74" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.95" />
      <path d="M120,116 C150,104 178,114 196,104 M206,124 C226,116 246,122 262,116" fill="none" stroke="#ffffff" strokeWidth="4.4" strokeLinecap="round" opacity="0.8" />
      <path d="M28,66 C48,58 66,64 82,58" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
    </g>
  );
}

function ShalihArt() {
  return (
    <g>
      <Sun cx={40} cy={30} r={13} />
      <Cloud x={120} y={26} s={0.65} />
      {/* tebing batu berpahat */}
      <path d="M196,180 V44 Q196,30 210,30 H306 Q320,30 320,44 V180 Z" fill="#D6A860" />
      <path d="M196,180 V44 Q196,30 210,30 H236 V180 Z" fill="#C79A52" />
      <rect x="222" y="66" width="26" height="40" rx="10" fill="#92400E" opacity="0.85" />
      <rect x="268" y="58" width="20" height="28" rx="8" fill="#92400E" opacity="0.7" />
      <rect x="272" y="112" width="24" height="34" rx="9" fill="#92400E" opacity="0.85" />
      <path d="M210,44 h96 M210,122 h96" stroke="#B57F3F" strokeWidth="2.4" opacity="0.7" />
      {/* tanah */}
      <path d="M0,158 Q120,148 320,156 V180 H0 Z" fill="#FDE68A" />
      {/* unta betina */}
      <g fill="#D9A05B" stroke="#B57F3F" strokeWidth="2.4">
        <rect x="52" y="142" width="8" height="26" rx="3" />
        <rect x="76" y="142" width="8" height="26" rx="3" />
        <rect x="112" y="142" width="8" height="26" rx="3" />
        <rect x="134" y="142" width="8" height="26" rx="3" />
        <ellipse cx="98" cy="128" rx="50" ry="20" />
        <path d="M138,116 C152,104 156,88 154,72 L168,74 C170,94 162,112 148,124 Z" />
        <rect x="146" y="58" width="30" height="17" rx="7" transform="rotate(14 161 66)" />
        <path d="M64,114 a15,12 0 0 1 28,0 Z" stroke="none" />
        <path d="M50,120 C40,128 38,140 42,150" fill="none" strokeLinecap="round" />
      </g>
      <circle cx="166" cy="64" r="2.6" fill="#78350F" />
      <path d="M176,66 q8,2 10,8" fill="none" stroke="#B57F3F" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

function IbrahimArt() {
  return (
    <g>
      {/* langit senja */}
      <rect width="320" height="180" fill="#7DD3FC" opacity="0.35" />
      <path d="M272,26 a15,15 0 1 0 6,20 a11.5,11.5 0 1 1 -6,-20Z" fill="#FEF3C7" />
      <path d="M44,26 l1.8,4.4 4.4,1.8 -4.4,1.8 -1.8,4.4 -1.8,-4.4 -4.4,-1.8 4.4,-1.8Z" fill="#fff" />
      <path d="M96,48 l1.3,3.2 3.2,1.3 -3.2,1.3 -1.3,3.2 -1.3,-3.2 -3.2,-1.3 3.2,-1.3Z" fill="#fff" opacity="0.9" />
      <path d="M228,58 l1.3,3.2 3.2,1.3 -3.2,1.3 -1.3,3.2 -1.3,-3.2 -3.2,-1.3 3.2,-1.3Z" fill="#fff" opacity="0.9" />
      {/* tanah */}
      <path d="M0,150 Q120,140 320,148 V180 H0 Z" fill="#FDE68A" />
      {/* Ka'bah kecil */}
      <g>
        <rect x="150" y="86" width="76" height="66" rx="4" fill="#1F2937" stroke="#111827" strokeWidth="2.6" />
        <rect x="150" y="100" width="76" height="11" fill="#F5B81E" />
        <rect x="180" y="120" width="15" height="32" rx="2" fill="#B57F3F" stroke="#F5B81E" strokeWidth="1.6" />
        <path d="M150,86 L188,66 L226,86" fill="none" stroke="#111827" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
      </g>
      {/* api biru yang sejuk */}
      <g>
        <path d="M74,150 C52,128 58,102 74,84 C80,98 86,100 88,84 C104,104 108,128 90,150 Z" fill="#38BDF8" opacity="0.9" />
        <path d="M78,150 C66,134 70,116 80,104 C90,118 92,134 84,150 Z" fill="#BAE6FD" />
        <path d="M64,152 h44" stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
        <circle cx="60" cy="96" r="3" fill="#E0F2FE" />
        <circle cx="102" cy="76" r="2.4" fill="#E0F2FE" />
      </g>
      {/* bintang kecil dekat Ka'bah */}
      <path d="M252,110 l1.6,4 4,1.6 -4,1.6 -1.6,4 -1.6,-4 -4,-1.6 4,-1.6Z" fill="#FFD66E" />
    </g>
  );
}

function LuthArt() {
  return (
    <g>
      {/* matahari terbit */}
      <circle cx="262" cy="118" r="30" fill="#FDE68A" opacity="0.55" />
      <circle cx="262" cy="118" r="19" fill="#FFD66E" stroke="#F5B81E" strokeWidth="2.4" />
      {/* kota kecil di kejauhan */}
      <g fill="#94A3B8" opacity="0.85">
        <rect x="18" y="102" width="26" height="26" rx="2" />
        <rect x="48" y="94" width="20" height="34" rx="2" />
        <rect x="72" y="106" width="30" height="22" rx="2" />
        <path d="M52,94 l6,-12 6,12 Z" fill="#64748B" />
      </g>
      <rect x="28" y="112" width="6" height="8" fill="#FEF3C7" />
      <rect x="56" y="106" width="6" height="8" fill="#FEF3C7" />
      {/* bukit & jalan keluar menuju matahari */}
      <path d="M0,132 Q120,116 320,128 V180 H0 Z" fill="#86EFAC" />
      <path d="M0,156 Q140,142 320,152 V180 H0 Z" fill="#4ADE80" />
      <path d="M84,176 C130,152 190,140 244,128 L258,140 C206,152 150,164 108,180 Z" fill="#FEF3C7" stroke="#F5B81E" strokeWidth="1.6" strokeDasharray="7 6" />
      <Cloud x={150} y={30} s={0.75} />
      <path d="M210,44 q5,-5 10,0 q5,-5 10,0" fill="none" stroke="#0369A1" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

function IsmailArt() {
  return (
    <g>
      <Sun cx={44} cy={30} r={13} />
      <Cloud x={262} y={28} s={0.7} />
      {/* dua bukit kecil Shafa & Marwah */}
      <path d="M0,180 V138 Q36,108 74,138 V180 Z" fill="#D6A860" />
      <path d="M246,180 V142 Q282,114 320,142 V180 Z" fill="#D6A860" />
      <path d="M14,132 Q36,116 58,132" fill="none" stroke="#B57F3F" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
      <path d="M260,136 Q282,122 304,136" fill="none" stroke="#B57F3F" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
      {/* jejak sa'i */}
      <path d="M78,168 C120,156 200,156 242,168" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeDasharray="2 9" opacity="0.95" />
      {/* tanah lembah */}
      <path d="M0,168 Q160,156 320,166 V180 H0 Z" fill="#FDE68A" />
      {/* sumur Zamzam */}
      <g>
        <ellipse cx="160" cy="140" rx="34" ry="11" fill="#B57F3F" />
        <ellipse cx="160" cy="136" rx="34" ry="11" fill="#D6A860" stroke="#B57F3F" strokeWidth="2.4" />
        <ellipse cx="160" cy="135" rx="24" ry="7.5" fill="#38BDF8" />
        {/* percikan air */}
        <path d="M146,128 C144,116 138,110 132,104 M160,126 C160,112 160,104 160,96 M174,128 C176,116 182,110 188,104" fill="none" stroke="#38BDF8" strokeWidth="3.6" strokeLinecap="round" />
        <circle cx="130" cy="100" r="3" fill="#7DD3FC" />
        <circle cx="160" cy="90" r="3.4" fill="#7DD3FC" />
        <circle cx="190" cy="100" r="3" fill="#7DD3FC" />
        <path d="M118,116 l1.5,3.8 3.8,1.5 -3.8,1.5 -1.5,3.8 -1.5,-3.8 -3.8,-1.5 3.8,-1.5Z" fill="#FFD66E" />
        <path d="M204,112 l1.3,3.2 3.2,1.3 -3.2,1.3 -1.3,3.2 -1.3,-3.2 -3.2,-1.3 3.2,-1.3Z" fill="#FFD66E" />
      </g>
      {/* Ka'bah mungil di kejauhan */}
      <g opacity="0.9">
        <rect x="216" y="96" width="17" height="15" rx="1.5" fill="#1F2937" />
        <rect x="216" y="100" width="17" height="3" fill="#F5B81E" />
      </g>
    </g>
  );
}

function FallbackArt() {
  return (
    <g>
      <Sun cx={46} cy={32} />
      <Cloud x={238} y={34} s={0.85} />
      <path d="M0,134 Q90,108 180,128 T320,122 V180 H0 Z" fill="#86EFAC" />
      <path d="M0,156 Q120,138 320,150 V180 H0 Z" fill="#4ADE80" />
      <path d="M160,66 l4.4,10.6 10.6,4.4 -10.6,4.4 -4.4,10.6 -4.4,-10.6 -10.6,-4.4 10.6,-4.4Z" fill="#FFD66E" stroke="#F5B81E" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="70" cy="160" r="3.4" fill="#FF8FBF" />
      <circle cx="252" cy="164" r="3.4" fill="#fff" />
    </g>
  );
}
