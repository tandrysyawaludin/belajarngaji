"use client";

import { useLocale } from "@/components/LocaleProvider";

const T = {
  id: { label: (n: number) => `Ilustrasi kisah nabi nomor ${n}` },
  en: { label: (n: number) => `Illustration for prophet story number ${n}` },
  ja: { label: (n: number) => `預言者ものがたり${n}番のイラスト` },
} as const;

/**
 * Ilustrasi simbolis untuk kisah nabi — hanya benda dan pemandangan,
 * TIDAK pernah menggambar sosok nabi. Gaya lembut khas Belajar Ngaji.
 */
export function ProphetArt({ n }: { n: number }) {
  const { locale } = useLocale();
  const skyId = `pa-sky-${n}`;
  return (
    <svg
      viewBox="0 0 320 180"
      className="h-auto w-full rounded-3xl ring-2 ring-sky-100"
      role="img"
      aria-label={T[locale].label(n)}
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
      {n === 9 && <IshaqArt />}
      {n === 10 && <YaqubArt />}
      {n === 11 && <YusufArt />}
      {n === 12 && <AyyubArt />}
      {n === 13 && <SyuaibArt />}
      {n === 14 && <MusaArt />}
      {n === 15 && <HarunArt />}
      {n === 16 && <ZulkifliArt />}
      {n === 17 && <DaudArt />}
      {n === 18 && <SulaimanArt />}
      {n === 19 && <IlyasArt />}
      {n === 20 && <IlyasaArt />}
      {n === 21 && <YunusArt />}
      {n === 22 && <ZakariaArt />}
      {n === 23 && <YahyaArt />}
      {n === 24 && <IsaArt />}
      {n === 25 && <MuhammadArt />}
      {n > 25 && <FallbackArt />}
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

function Star4({ cx, cy, s = 1, fill = "#FFD66E" }: { cx: number; cy: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <path d="M0,-9 L2.4,-2.4 L9,0 L2.4,2.4 L0,9 L-2.4,2.4 L-9,0 L-2.4,-2.4Z" fill={fill} />
    </g>
  );
}

function Crescent({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M14,-14 a17,17 0 1 0 7,23 a13.5,13.5 0 1 1 -7,-23Z"
      fill="#FEF3C7"
      stroke="#F5B81E"
      strokeWidth="1.6"
    />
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

function IshaqArt() {
  return (
    <g>
      {/* bulan sabit cerah tanda kabar gembira */}
      <Crescent x={258} y={26} s={1.15} />
      <Star4 cx={52} cy={28} />
      <Star4 cx={118} cy={18} s={0.7} fill="#ffffff" />
      <Star4 cx={196} cy={46} s={0.75} fill="#ffffff" />
      <Star4 cx={88} cy={56} s={0.6} />
      <Cloud x={70} y={86} s={0.55} />
      {/* padang rumput */}
      <path d="M0,134 Q100,116 200,130 T320,126 V180 H0 Z" fill="#86EFAC" />
      <path d="M0,156 Q130,142 320,152 V180 H0 Z" fill="#4ADE80" />
      {/* tenda */}
      <g>
        <path d="M104,154 L164,82 L224,154 Z" fill="#FFF7ED" stroke="#D6A860" strokeWidth="3" strokeLinejoin="round" />
        <path d="M164,82 L224,154 H184 L164,108 Z" fill="#FDE68A" opacity="0.85" />
        <path d="M164,154 L153,116 Q164,106 175,116 L164,154Z" fill="#92400E" />
        <path d="M164,82 V68" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
        <path d="M164,68 l17,4 -17,5 Z" fill="#FF8FBF" />
      </g>
      {/* bunga-bunga */}
      <circle cx="46" cy="162" r="3.4" fill="#FF8FBF" />
      <circle cx="272" cy="164" r="3.4" fill="#ffffff" />
      <circle cx="294" cy="150" r="3" fill="#FFD66E" />
      <circle cx="66" cy="148" r="3" fill="#ffffff" />
    </g>
  );
}

function YaqubArt() {
  return (
    <g>
      {/* bulan sabit di pojok */}
      <Crescent x={22} y={16} s={0.9} />
      {/* satu bintang besar dikelilingi 12 bintang kecil = keluarga besar */}
      <Star4 cx={160} cy={74} s={2.1} />
      <circle cx="160" cy="74" r="4" fill="#F5B81E" />
      <Star4 cx={160} cy={22} s={0.85} />
      <Star4 cx={208} cy={32} s={0.85} />
      <Star4 cx={244} cy={58} s={0.85} />
      <Star4 cx={256} cy={96} s={0.85} />
      <Star4 cx={238} cy={130} s={0.85} />
      <Star4 cx={204} cy={146} s={0.85} />
      <Star4 cx={160} cy={150} s={0.85} />
      <Star4 cx={116} cy={146} s={0.85} />
      <Star4 cx={82} cy={130} s={0.85} />
      <Star4 cx={64} cy={96} s={0.85} />
      <Star4 cx={76} cy={58} s={0.85} />
      <Star4 cx={112} cy={32} s={0.85} />
      {/* bukit lembut di bawah */}
      <path d="M0,158 Q110,144 220,154 T320,152 V180 H0 Z" fill="#86EFAC" />
      <path d="M0,170 Q140,160 320,168 V180 H0 Z" fill="#4ADE80" />
    </g>
  );
}

function YusufArt() {
  return (
    <g>
      <Sun cx={42} cy={30} r={13} />
      <Crescent x={272} y={14} s={0.85} />
      {/* 11 bintang di langit */}
      <Star4 cx={104} cy={22} s={0.7} />
      <Star4 cx={140} cy={38} s={0.7} />
      <Star4 cx={178} cy={20} s={0.7} />
      <Star4 cx={214} cy={40} s={0.7} />
      <Star4 cx={88} cy={52} s={0.65} />
      <Star4 cx={238} cy={64} s={0.65} />
      <Star4 cx={120} cy={66} s={0.6} fill="#ffffff" />
      <Star4 cx={196} cy={66} s={0.6} fill="#ffffff" />
      <Star4 cx={158} cy={54} s={0.65} />
      <Star4 cx={70} cy={78} s={0.55} fill="#ffffff" />
      <Star4 cx={262} cy={88} s={0.55} fill="#ffffff" />
      {/* ladang gandum emas */}
      <path d="M0,150 Q120,140 320,148 V180 H0 Z" fill="#FDE68A" />
      <g stroke="#E8A93D" strokeWidth="2.4" strokeLinecap="round">
        <path d="M226,168 V138 M252,170 V134 M280,168 V140 M300,172 V142" fill="none" />
      </g>
      <g fill="#F5B81E">
        <ellipse cx="226" cy="132" rx="4.4" ry="7.5" />
        <ellipse cx="252" cy="128" rx="4.4" ry="7.5" />
        <ellipse cx="280" cy="134" rx="4.4" ry="7.5" />
        <ellipse cx="300" cy="136" rx="4" ry="7" />
      </g>
      {/* sumur batu */}
      <g>
        <rect x="52" y="118" width="88" height="34" rx="7" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="2.6" />
        <path d="M52,130 h88 M52,141 h88 M84,118 v34 M108,118 v34" stroke="#94A3B8" strokeWidth="1.8" opacity="0.8" />
        <ellipse cx="96" cy="118" rx="44" ry="8" fill="#64748B" />
        <ellipse cx="96" cy="117" rx="34" ry="5.6" fill="#0F172A" opacity="0.55" />
        <path d="M62,118 V84 M130,118 V84" stroke="#A16207" strokeWidth="5" strokeLinecap="round" />
        <path d="M56,84 h80" stroke="#A16207" strokeWidth="5" strokeLinecap="round" />
        <path d="M96,84 v16" stroke="#78716C" strokeWidth="2.4" />
        <path d="M88,100 h16 l-2.6,13 h-10.8 Z" fill="#D97706" stroke="#92400E" strokeWidth="2" strokeLinejoin="round" />
      </g>
    </g>
  );
}

function AyyubArt() {
  return (
    <g>
      <Sun cx={44} cy={30} r={15} />
      <Cloud x={130} y={26} s={0.7} />
      {/* tanah dan rerumputan */}
      <path d="M0,140 Q110,124 220,136 T320,132 V180 H0 Z" fill="#86EFAC" />
      <path d="M0,160 Q140,148 320,156 V180 H0 Z" fill="#4ADE80" />
      {/* pohon rindang */}
      <path d="M252,158 C256,128 256,104 250,82 L264,82 C258,106 258,130 262,158 Z" fill="#A16207" />
      <circle cx="257" cy="62" r="34" fill="#22C55E" />
      <circle cx="228" cy="76" r="22" fill="#4ADE80" />
      <circle cx="286" cy="76" r="23" fill="#16A34A" opacity="0.85" />
      {/* mata air memancar dari tanah */}
      <g>
        <ellipse cx="128" cy="156" rx="52" ry="11" fill="#7DD3FC" />
        <ellipse cx="128" cy="154" rx="38" ry="7.5" fill="#38BDF8" opacity="0.8" />
        <path d="M112,150 C110,134 104,124 96,116 M128,148 C128,130 128,120 128,110 M144,150 C146,134 152,124 160,116" fill="none" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
        <circle cx="94" cy="110" r="3.2" fill="#7DD3FC" />
        <circle cx="128" cy="102" r="3.6" fill="#7DD3FC" />
        <circle cx="162" cy="110" r="3.2" fill="#7DD3FC" />
        <circle cx="110" cy="120" r="2.4" fill="#BAE6FD" />
        <circle cx="146" cy="120" r="2.4" fill="#BAE6FD" />
        {/* bebatuan di sekitar mata air */}
        <ellipse cx="82" cy="156" rx="10" ry="5.6" fill="#94A3B8" />
        <ellipse cx="176" cy="157" rx="11" ry="6" fill="#94A3B8" />
      </g>
      <circle cx="52" cy="164" r="3.4" fill="#FF8FBF" />
      <circle cx="206" cy="166" r="3.2" fill="#ffffff" />
    </g>
  );
}

function SyuaibArt() {
  return (
    <g>
      <Sun cx={40} cy={28} r={12} />
      {/* tenda pasar sederhana di latar */}
      <g opacity="0.9">
        <path d="M14,120 L44,90 L74,120 Z" fill="#FCA5A5" stroke="#F87171" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M246,118 L278,86 L310,118 Z" fill="#93C5FD" stroke="#60A5FA" strokeWidth="2.2" strokeLinejoin="round" />
      </g>
      {/* tanah pasar */}
      <path d="M0,148 Q120,138 320,146 V180 H0 Z" fill="#FDE68A" />
      <path d="M0,164 Q140,154 320,162 V180 H0 Z" fill="#FCD34D" opacity="0.7" />
      {/* karung gandum */}
      <g fill="#D9A05B" stroke="#B57F3F" strokeWidth="2.2">
        <path d="M40,158 C34,140 40,128 50,124 C60,128 66,140 60,158 Z" />
        <path d="M262,160 C257,144 262,132 271,128 C280,132 285,144 280,160 Z" />
      </g>
      <path d="M43,130 q7,-4 14,0 M264,134 q7,-4 14,0" fill="none" stroke="#92400E" strokeWidth="2.2" strokeLinecap="round" />
      {/* timbangan / neraca seimbang */}
      <g>
        <path d="M160,58 v78" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
        <path d="M160,44 l0,0" stroke="#92400E" strokeWidth="4" />
        <circle cx="160" cy="46" r="5.4" fill="#F5B81E" stroke="#92400E" strokeWidth="2" />
        <path d="M96,62 h128" stroke="#92400E" strokeWidth="4.6" strokeLinecap="round" />
        {/* piringan kiri */}
        <path d="M108,62 L96,88 M108,62 L120,88" stroke="#78716C" strokeWidth="2" />
        <path d="M88,88 a20,9 0 0 0 40,0 Z" fill="#F5B81E" stroke="#B57F3F" strokeWidth="2.2" />
        <ellipse cx="108" cy="82" rx="9" ry="6" fill="#FDE68A" stroke="#E8A93D" strokeWidth="1.8" />
        {/* piringan kanan, sejajar = seimbang */}
        <path d="M212,62 L200,88 M212,62 L224,88" stroke="#78716C" strokeWidth="2" />
        <path d="M192,88 a20,9 0 0 0 40,0 Z" fill="#F5B81E" stroke="#B57F3F" strokeWidth="2.2" />
        <ellipse cx="212" cy="82" rx="9" ry="6" fill="#FDE68A" stroke="#E8A93D" strokeWidth="1.8" />
        {/* alas timbangan */}
        <path d="M138,140 h44 l6,10 h-56 Z" fill="#B45309" stroke="#92400E" strokeWidth="2.2" strokeLinejoin="round" />
      </g>
      <Star4 cx={160} cy={24} s={0.8} />
    </g>
  );
}

function MusaArt() {
  return (
    <g>
      <Sun cx={160} cy={26} r={13} />
      <Cloud x={52} y={52} s={0.6} />
      <Cloud x={272} y={56} s={0.6} />
      {/* gunung di kejauhan, ujung jalan kering */}
      <path d="M118,96 L160,52 L202,96 Z" fill="#94A3B8" />
      <path d="M146,66 L160,52 L174,66 L166,72 L160,64 L154,72 Z" fill="#ffffff" opacity="0.9" />
      {/* jalan kering di tengah */}
      <path d="M118,180 L148,96 H172 L202,180 Z" fill="#FDE68A" />
      <path d="M136,180 L156,110 M184,180 L166,116" stroke="#F5B81E" strokeWidth="2" strokeDasharray="6 7" opacity="0.7" />
      {/* dinding air kiri */}
      <path d="M0,180 V84 Q26,72 44,88 Q64,74 82,90 Q102,78 118,96 L148,180 Z" fill="#38BDF8" />
      <path d="M0,180 V110 Q30,100 56,112 Q86,100 108,116 L128,180 Z" fill="#0EA5E9" opacity="0.65" />
      {/* dinding air kanan */}
      <path d="M320,180 V84 Q294,72 276,88 Q256,74 238,90 Q218,78 202,96 L172,180 Z" fill="#38BDF8" />
      <path d="M320,180 V110 Q290,100 264,112 Q234,100 212,116 L192,180 Z" fill="#0EA5E9" opacity="0.65" />
      {/* buih di puncak dinding air */}
      <g fill="#E0F2FE">
        <circle cx="30" cy="82" r="6" />
        <circle cx="66" cy="86" r="5" />
        <circle cx="98" cy="92" r="5.4" />
        <circle cx="290" cy="82" r="6" />
        <circle cx="254" cy="86" r="5" />
        <circle cx="222" cy="92" r="5.4" />
      </g>
      {/* tongkat bersandar di tepi jalan */}
      <path d="M216,168 C222,140 224,116 218,96 C216,88 208,86 205,92 C203,97 207,101 211,99" fill="none" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

function HarunArt() {
  return (
    <g>
      {/* sinar lembut dari langit */}
      <circle cx="160" cy="86" r="58" fill="#FDE68A" opacity="0.4" />
      <circle cx="160" cy="86" r="38" fill="#FDE68A" opacity="0.45" />
      <Star4 cx={56} cy={30} s={0.8} />
      <Star4 cx={266} cy={26} s={0.8} />
      <Cloud x={262} y={66} s={0.6} />
      {/* bukit */}
      <path d="M0,140 Q110,122 220,136 T320,132 V180 H0 Z" fill="#86EFAC" />
      <path d="M0,160 Q140,148 320,156 V180 H0 Z" fill="#4ADE80" />
      {/* tenda di latar */}
      <g opacity="0.92">
        <path d="M36,142 L74,100 L112,142 Z" fill="#FFF7ED" stroke="#D6A860" strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M74,142 L66,120 Q74,113 82,120 L74,142Z" fill="#92400E" />
      </g>
      {/* dua tongkat bersandar berdampingan = pendamping setia */}
      <g strokeLinecap="round" fill="none">
        <path d="M146,158 C148,124 149,96 144,74 C142,65 133,63 130,69 C128,74 132,78 136,76" stroke="#92400E" strokeWidth="6" />
        <path d="M176,158 C174,124 173,96 178,74 C180,65 189,63 192,69 C194,74 190,78 186,76" stroke="#B45309" strokeWidth="6" />
      </g>
      {/* pita kecil pengikat kedua tongkat */}
      <path d="M148,112 q12,7 26,0 l0,10 q-13,7 -26,0 Z" fill="#FF8FBF" />
      <circle cx="70" cy="162" r="3.2" fill="#FF8FBF" />
      <circle cx="262" cy="166" r="3.2" fill="#ffffff" />
    </g>
  );
}

function ZulkifliArt() {
  return (
    <g>
      {/* suasana malam yang tenang: bulan sabit + bintang */}
      <Crescent x={30} y={18} s={1.05} />
      <Star4 cx={120} cy={26} s={0.75} />
      <Star4 cx={196} cy={16} s={0.65} fill="#ffffff" />
      <Star4 cx={262} cy={42} s={0.8} />
      <Star4 cx={88} cy={58} s={0.55} fill="#ffffff" />
      {/* bukit kecil tempat timbangan berdiri */}
      <path d="M0,146 Q110,128 220,142 T320,138 V180 H0 Z" fill="#86EFAC" />
      <path d="M0,164 Q140,152 320,160 V180 H0 Z" fill="#4ADE80" />
      {/* timbangan keadilan */}
      <g>
        <path d="M138,66 v62" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
        <circle cx="138" cy="54" r="5.4" fill="#F5B81E" stroke="#92400E" strokeWidth="2" />
        <path d="M84,70 h108" stroke="#92400E" strokeWidth="4.6" strokeLinecap="round" />
        <path d="M94,70 L83,92 M94,70 L105,92" stroke="#78716C" strokeWidth="2" />
        <path d="M76,92 a18,8 0 0 0 36,0 Z" fill="#F5B81E" stroke="#B57F3F" strokeWidth="2.2" />
        <path d="M182,70 L171,92 M182,70 L193,92" stroke="#78716C" strokeWidth="2" />
        <path d="M164,92 a18,8 0 0 0 36,0 Z" fill="#F5B81E" stroke="#B57F3F" strokeWidth="2.2" />
        <path d="M118,132 h40 l5,9 h-50 Z" fill="#B45309" stroke="#92400E" strokeWidth="2.2" strokeLinejoin="round" />
      </g>
      {/* sajjadah tergulung (benda saja) di depan */}
      <g transform="rotate(-7 226 148)">
        <rect x="188" y="136" width="76" height="24" rx="12" fill="#FFB7D5" stroke="#E7548F" strokeWidth="2.4" />
        <ellipse cx="264" cy="148" rx="8" ry="12" fill="#FCE7F3" stroke="#E7548F" strokeWidth="2.2" />
        <ellipse cx="264" cy="148" rx="3.6" ry="6" fill="#FF8FBF" />
        <path d="M204,137 v22 M220,137 v22" stroke="#E7548F" strokeWidth="2" opacity="0.65" />
        <path d="M188,148 h-8 M188,142 h-6 M188,154 h-6" stroke="#E7548F" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <circle cx="52" cy="166" r="3.2" fill="#ffffff" />
    </g>
  );
}

function DaudArt() {
  return (
    <g>
      <Sun cx={44} cy={30} r={14} />
      <Cloud x={262} y={28} s={0.7} />
      {/* burung-burung ikut bertasbih di langit */}
      <path d="M96,36 q7,-7 14,0 q7,-7 14,0 M140,22 q6,-6 12,0 q6,-6 12,0 M196,48 q5,-5 10,0 q5,-5 10,0" fill="none" stroke="#0369A1" strokeWidth="2.6" strokeLinecap="round" />
      {/* pegunungan */}
      <path d="M-10,150 L70,66 L132,150 Z" fill="#7DD3FC" opacity="0.75" />
      <path d="M52,82 L70,66 L88,82 L78,88 L70,80 L62,88 Z" fill="#ffffff" />
      <path d="M96,152 L196,52 L292,152 Z" fill="#5EEAD4" opacity="0.8" />
      <path d="M174,72 L196,52 L218,72 L206,80 L196,70 L186,80 Z" fill="#ffffff" />
      <path d="M220,152 L292,84 L336,152 Z" fill="#99F6E4" />
      {/* tanah berbukit */}
      <path d="M0,148 Q110,134 220,144 T320,142 V180 H0 Z" fill="#86EFAC" />
      <path d="M0,164 Q140,152 320,160 V180 H0 Z" fill="#4ADE80" />
      {/* perisai besi buatan tangan */}
      <g>
        <path d="M160,96 L196,106 V132 C196,154 180,166 160,174 C140,166 124,154 124,132 V106 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="3" strokeLinejoin="round" />
        <path d="M160,104 L188,112 V131 C188,148 176,158 160,165 C144,158 132,148 132,131 V112 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" strokeLinejoin="round" />
        <path d="M160,104 V165 M132,124 H188" stroke="#94A3B8" strokeWidth="2" opacity="0.8" />
        <circle cx="160" cy="134" r="10" fill="#FFC94D" stroke="#F5B81E" strokeWidth="2.4" />
        <Star4 cx={160} cy={134} s={0.55} fill="#ffffff" />
        <circle cx="140" cy="114" r="2.6" fill="#64748B" />
        <circle cx="180" cy="114" r="2.6" fill="#64748B" />
        <circle cx="140" cy="148" r="2.6" fill="#64748B" />
        <circle cx="180" cy="148" r="2.6" fill="#64748B" />
      </g>
      <circle cx="62" cy="162" r="3.2" fill="#ffffff" />
      <circle cx="258" cy="164" r="3.2" fill="#FFD66E" />
    </g>
  );
}

function SulaimanArt() {
  return (
    <g>
      <Sun cx={286} cy={28} r={13} />
      {/* pusaran angin lembut */}
      <path d="M28,118 C62,104 92,118 84,134 C78,146 60,144 62,134 C64,126 74,127 75,133 M226,44 C252,34 274,44 268,56 C264,65 250,64 252,56" fill="none" stroke="#ffffff" strokeWidth="4.4" strokeLinecap="round" opacity="0.9" />
      {/* tanah */}
      <path d="M0,152 Q120,140 320,148 V180 H0 Z" fill="#FDE68A" />
      <path d="M0,166 Q140,156 320,164 V180 H0 Z" fill="#FCD34D" opacity="0.7" />
      {/* istana dengan kubah dan menara */}
      <g>
        <rect x="196" y="96" width="92" height="58" rx="4" fill="#FFF7ED" stroke="#D6A860" strokeWidth="2.6" />
        <path d="M206,96 C206,70 226,58 242,44 C258,58 278,70 278,96 Z" fill="#14B8A6" stroke="#0F766E" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M242,44 V32" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
        <Crescent x={234} y={16} s={0.62} />
        <rect x="184" y="78" width="16" height="76" rx="3" fill="#FFF7ED" stroke="#D6A860" strokeWidth="2.4" />
        <path d="M182,80 L192,60 L202,80 Z" fill="#0D9488" />
        <rect x="284" y="78" width="16" height="76" rx="3" fill="#FFF7ED" stroke="#D6A860" strokeWidth="2.4" />
        <path d="M282,80 L292,60 L302,80 Z" fill="#0D9488" />
        <path d="M232,154 v-26 a10,12 0 0 1 20,0 v26 Z" fill="#92400E" />
        <rect x="208" y="108" width="11" height="16" rx="5" fill="#7DD3FC" />
        <rect x="265" y="108" width="11" height="16" rx="5" fill="#7DD3FC" />
        <rect x="188" y="92" width="8" height="12" rx="4" fill="#7DD3FC" />
        <rect x="288" y="92" width="8" height="12" rx="4" fill="#7DD3FC" />
      </g>
      {/* burung hud-hud pembawa kabar */}
      <g>
        <path d="M64,74 L38,92 L58,94 L44,108 L78,94 Z" fill="#92400E" />
        <ellipse cx="92" cy="78" rx="30" ry="17" transform="rotate(-14 92 78)" fill="#F59E0B" stroke="#B45309" strokeWidth="2.2" />
        <path d="M78,66 C92,58 108,62 116,74 C104,84 88,84 78,78 Z" fill="#1F2937" opacity="0.85" />
        <path d="M84,72 l22,6 M82,79 l20,4" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
        <circle cx="120" cy="62" r="13" fill="#FBBF24" stroke="#B45309" strokeWidth="2.2" />
        {/* jambul hud-hud */}
        <path d="M112,52 L104,34 L116,46 L118,30 L124,46 L134,34 L130,52 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
        <path d="M131,64 L158,72 L132,72 Z" fill="#78350F" />
        <circle cx="123" cy="60" r="2.6" fill="#1F2937" />
      </g>
      {/* semut kecil di tanah */}
      <g stroke="#78350F" strokeWidth="2.4" strokeLinecap="round">
        <path d="M86,164 l-8,8 M94,166 l-4,9 M104,166 l2,9 M112,164 l9,7" fill="none" />
        <path d="M122,150 q8,-8 15,-8 M124,154 q10,-4 16,0" fill="none" />
      </g>
      <ellipse cx="82" cy="160" rx="13" ry="9" fill="#92400E" />
      <ellipse cx="100" cy="160" rx="10" ry="8" fill="#B45309" />
      <circle cx="116" cy="156" r="8" fill="#92400E" />
      <circle cx="119" cy="154" r="1.8" fill="#ffffff" />
      <ellipse cx="146" cy="168" rx="7" ry="4.4" fill="#FDE68A" stroke="#E8A93D" strokeWidth="1.6" />
    </g>
  );
}

function IlyasArt() {
  return (
    <g>
      {/* gunung di belakang */}
      <path d="M92,146 L168,44 L244,146 Z" fill="#94A3B8" opacity="0.85" />
      <path d="M148,66 L168,44 L188,66 L178,73 L168,63 L158,73 Z" fill="#ffffff" opacity="0.9" />
      <Sun cx={38} cy={30} r={13} />
      {/* awan hujan di kanan */}
      <Cloud x={258} y={42} s={1} />
      <path d="M232,62 l-6,14 M254,64 l-6,14 M276,62 l-6,14 M243,82 l-6,14 M265,82 l-6,14" stroke="#38BDF8" strokeWidth="3.4" strokeLinecap="round" />
      {/* tanah kering retak di kiri */}
      <path d="M0,140 L160,140 L160,180 H0 Z" fill="#FDE68A" />
      <path d="M18,156 l22,6 -14,8 24,4 M76,150 l16,10 -12,7 20,5 M34,172 l26,-4 M104,168 l22,5" fill="none" stroke="#B57F3F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* tanah hijau subur di kanan setelah hujan */}
      <path d="M160,140 L320,140 V180 H160 Z" fill="#86EFAC" />
      <path d="M160,162 Q240,152 320,160 V180 H160 Z" fill="#4ADE80" />
      <path d="M196,158 q2,-10 8,-14 M214,162 q0,-10 6,-15 M282,158 q2,-10 8,-13" fill="none" stroke="#16A34A" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="232" cy="166" r="3.2" fill="#FF8FBF" />
      <circle cx="300" cy="168" r="3.2" fill="#ffffff" />
      {/* pelangi kecil tanda rahmat */}
      <path d="M196,104 A44,44 0 0 1 284,104" fill="none" stroke="#FCA5A5" strokeWidth="5" opacity="0.75" />
      <path d="M204,104 A36,36 0 0 1 276,104" fill="none" stroke="#FCD34D" strokeWidth="5" opacity="0.75" />
      <path d="M212,104 A28,28 0 0 1 268,104" fill="none" stroke="#86EFAC" strokeWidth="5" opacity="0.75" />
    </g>
  );
}

function IlyasaArt() {
  return (
    <g>
      {/* matahari terbit di lembah */}
      <circle cx="160" cy="104" r="42" fill="#FDE68A" opacity="0.5" />
      <circle cx="160" cy="104" r="26" fill="#FFD66E" stroke="#F5B81E" strokeWidth="2.6" />
      <path d="M160,52 v-12 M112,66 l-9,-9 M208,66 l9,-9 M98,104 H84 M222,104 h14" stroke="#F5B81E" strokeWidth="3.4" strokeLinecap="round" />
      <Cloud x={56} y={30} s={0.65} />
      <Cloud x={268} y={36} s={0.6} />
      <path d="M96,40 q5,-5 10,0 q5,-5 10,0" fill="none" stroke="#0369A1" strokeWidth="2.4" strokeLinecap="round" />
      {/* lembah hijau dua sisi */}
      <path d="M0,180 V96 Q58,112 104,142 L118,180 Z" fill="#4ADE80" />
      <path d="M320,180 V96 Q262,112 216,142 L202,180 Z" fill="#4ADE80" />
      <path d="M0,180 V126 Q52,138 92,158 L100,180 Z" fill="#22C55E" opacity="0.8" />
      <path d="M320,180 V126 Q268,138 228,158 L220,180 Z" fill="#22C55E" opacity="0.8" />
      {/* sungai mengalir ke depan */}
      <path d="M146,180 C152,156 142,146 154,132 C162,123 158,116 160,108 C162,116 158,123 166,132 C178,146 168,156 174,180 Z" fill="#7DD3FC" />
      <path d="M154,164 q6,-4 12,0 M152,146 q6,-4 12,0" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.9" />
      {/* pohon kecil dan bunga-bunga */}
      <path d="M52,150 C54,134 54,122 50,110 L60,110 C56,124 56,136 58,150 Z" fill="#A16207" />
      <circle cx="55" cy="98" r="19" fill="#22C55E" />
      <circle cx="40" cy="106" r="12" fill="#4ADE80" />
      <circle cx="70" cy="106" r="12" fill="#16A34A" opacity="0.85" />
      <circle cx="36" cy="162" r="3.4" fill="#FF8FBF" />
      <circle cx="76" cy="168" r="3.2" fill="#ffffff" />
      <circle cx="248" cy="164" r="3.4" fill="#FFD66E" />
      <circle cx="286" cy="158" r="3.2" fill="#FF8FBF" />
      <circle cx="262" cy="172" r="3" fill="#ffffff" />
    </g>
  );
}

function YunusArt() {
  return (
    <g>
      <Sun cx={42} cy={28} r={13} />
      <Cloud x={150} y={24} s={0.65} />
      {/* laut bergelombang */}
      <path d="M0,104 Q40,92 80,104 T160,104 T240,104 T320,104 V180 H0 Z" fill="#38BDF8" />
      <path d="M0,132 Q40,122 80,132 T160,132 T240,132 T320,132 V180 H0 Z" fill="#0EA5E9" opacity="0.7" />
      {/* perahu kecil */}
      <g>
        <path d="M34,102 L104,102 L92,120 L46,120 Z" fill="#B45309" stroke="#92400E" strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M69,102 V62" stroke="#78350F" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M69,64 L94,94 L69,94 Z" fill="#ffffff" stroke="#BAE6FD" strokeWidth="2" strokeLinejoin="round" />
        <path d="M66,70 L48,94 L66,94 Z" fill="#FEF3C7" stroke="#F5B81E" strokeWidth="1.8" strokeLinejoin="round" />
      </g>
      {/* ikan paus besar */}
      <g>
        <path d="M118,150 C118,122 152,106 196,110 C228,113 250,128 258,142 L286,124 C284,140 286,152 292,164 L260,158 C248,172 222,180 190,178 C150,176 118,168 118,150 Z" fill="#0369A1" />
        <path d="M126,158 C160,170 224,170 254,156 C240,172 214,178 188,177 C158,176 134,168 126,158 Z" fill="#E0F2FE" opacity="0.9" />
        <path d="M188,146 q16,14 8,26 q-18,-6 -20,-22 Z" fill="#0284C7" />
        <circle cx="142" cy="140" r="3.6" fill="#ffffff" />
        <path d="M126,150 q10,6 22,4" fill="none" stroke="#E0F2FE" strokeWidth="2.6" strokeLinecap="round" />
        {/* semburan air paus */}
        <path d="M186,108 C182,94 174,86 166,80 M194,107 C194,92 194,84 194,74 M202,108 C206,94 214,86 222,80" fill="none" stroke="#7DD3FC" strokeWidth="3.6" strokeLinecap="round" />
        <circle cx="162" cy="76" r="3" fill="#7DD3FC" />
        <circle cx="194" cy="68" r="3.4" fill="#7DD3FC" />
        <circle cx="226" cy="76" r="3" fill="#7DD3FC" />
      </g>
      {/* pantai dan pohon labu peneduh */}
      <path d="M238,180 Q282,156 320,162 V180 Z" fill="#FDE68A" />
      <g>
        <path d="M296,168 C292,148 296,132 308,122" fill="none" stroke="#16A34A" strokeWidth="3.4" strokeLinecap="round" />
        <ellipse cx="288" cy="138" rx="13" ry="8" transform="rotate(-28 288 138)" fill="#22C55E" />
        <ellipse cx="310" cy="128" rx="12" ry="7.4" transform="rotate(18 310 128)" fill="#4ADE80" />
        <ellipse cx="300" cy="148" rx="11" ry="7" transform="rotate(-10 300 148)" fill="#16A34A" opacity="0.85" />
        <ellipse cx="284" cy="162" rx="8" ry="10" fill="#84CC16" stroke="#65A30D" strokeWidth="2" />
        <path d="M284,152 q2,-5 6,-6" fill="none" stroke="#65A30D" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <path d="M18,156 q10,-8 20,0 q10,8 20,0" fill="none" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function ZakariaArt() {
  return (
    <g>
      {/* dinding ruang ibadah yang hangat */}
      <rect width="320" height="180" fill="#FEF3C7" opacity="0.65" />
      <Star4 cx={40} cy={30} s={0.7} />
      <Star4 cx={282} cy={26} s={0.7} />
      <Star4 cx={66} cy={70} s={0.5} fill="#ffffff" />
      <Star4 cx={258} cy={74} s={0.5} fill="#ffffff" />
      {/* tiang-tiang samping */}
      <rect x="34" y="52" width="18" height="112" rx="6" fill="#99F6E4" stroke="#14B8A6" strokeWidth="2.4" />
      <rect x="268" y="52" width="18" height="112" rx="6" fill="#99F6E4" stroke="#14B8A6" strokeWidth="2.4" />
      <rect x="28" y="42" width="30" height="13" rx="5" fill="#14B8A6" />
      <rect x="262" y="42" width="30" height="13" rx="5" fill="#14B8A6" />
      {/* mihrab: ceruk lengkung di tengah */}
      <path d="M104,164 V78 C104,48 130,34 160,18 C190,34 216,48 216,78 V164 Z" fill="#0D9488" />
      <path d="M116,164 V80 C116,55 137,43 160,30 C183,43 204,55 204,80 V164 Z" fill="#FFFBEB" stroke="#F5B81E" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M128,164 V84 C128,63 144,52 160,42 C176,52 192,63 192,84 V164 Z" fill="#CCFBF1" opacity="0.8" />
      {/* lantai dan sajjadah */}
      <rect x="0" y="164" width="320" height="16" fill="#FDE68A" />
      <path d="M118,180 L134,164 H186 L202,180 Z" fill="#14B8A6" opacity="0.85" />
      {/* lampu gantung bercahaya */}
      <path d="M160,42 V66" stroke="#92400E" strokeWidth="2.6" />
      <circle cx="160" cy="88" r="24" fill="#FDE68A" opacity="0.55" />
      <path d="M160,64 l13,10 v20 l-13,10 -13,-10 v-20 Z" fill="#FFC94D" stroke="#B57F3F" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="160" cy="85" r="6" fill="#FFF7ED" />
      <Star4 cx={160} cy={85} s={0.45} fill="#F5B81E" />
      {/* mangkuk kurma dan buah rezeki */}
      <g>
        <path d="M216,150 h64 a32,15 0 0 1 -64,0 Z" fill="#0D9488" stroke="#0F766E" strokeWidth="2.4" />
        <ellipse cx="248" cy="150" rx="32" ry="6" fill="#99F6E4" />
        <ellipse cx="230" cy="143" rx="6" ry="9" transform="rotate(-18 230 143)" fill="#92400E" />
        <ellipse cx="246" cy="140" rx="6" ry="9.4" fill="#B45309" />
        <ellipse cx="262" cy="143" rx="6" ry="9" transform="rotate(18 262 143)" fill="#92400E" />
        <circle cx="238" cy="136" r="5.4" fill="#F97316" />
        <circle cx="256" cy="135" r="5.4" fill="#EF4444" opacity="0.9" />
        <path d="M238,131 q2,-5 7,-6 M256,130 q2,-5 7,-6" fill="none" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* kendi air kecil di kiri */}
      <path d="M70,164 C58,152 58,136 70,128 L70,120 h14 v8 C96,136 96,152 84,164 Z" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M84,132 q14,4 10,16" fill="none" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function YahyaArt() {
  return (
    <g>
      <Sun cx={44} cy={30} r={14} />
      <Cloud x={258} y={28} s={0.7} />
      <path d="M116,34 q6,-6 12,0 q6,-6 12,0 M170,20 q5,-5 10,0 q5,-5 10,0" fill="none" stroke="#0369A1" strokeWidth="2.5" strokeLinecap="round" />
      {/* tepi sungai hijau */}
      <path d="M0,128 Q110,112 220,124 T320,120 V180 H0 Z" fill="#86EFAC" />
      {/* sungai mengalir di depan */}
      <path d="M0,180 V152 Q80,140 160,150 T320,146 V180 Z" fill="#38BDF8" />
      <path d="M22,164 q12,-7 24,0 q12,7 24,0 M196,168 q12,-7 24,0 q12,7 24,0" fill="none" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" />
      {/* ilalang di tepi sungai */}
      <g stroke="#16A34A" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M34,152 C32,130 28,116 20,104 M46,154 C46,132 48,118 54,106 M58,152 C60,134 66,122 74,114" />
        <path d="M262,150 C260,128 256,114 248,102 M274,152 C274,130 276,116 282,104 M286,150 C288,132 294,120 302,112" />
      </g>
      <g fill="#B45309">
        <ellipse cx="20" cy="100" rx="4" ry="9" transform="rotate(-14 20 100)" />
        <ellipse cx="55" cy="102" rx="4" ry="9" transform="rotate(10 55 102)" />
        <ellipse cx="248" cy="98" rx="4" ry="9" transform="rotate(-14 248 98)" />
        <ellipse cx="283" cy="100" rx="4" ry="9" transform="rotate(10 283 100)" />
      </g>
      {/* kitab terbuka di atas rehal */}
      <g>
        <path d="M96,140 C118,128 142,128 160,138 C178,128 202,128 224,140 V102 C202,90 178,90 160,100 C142,90 118,90 96,102 Z" fill="#ffffff" stroke="#14B8A6" strokeWidth="3.4" strokeLinejoin="round" />
        <path d="M160,100 V138" stroke="#99F6E4" strokeWidth="3" />
        <path d="M108,106 C124,98 140,98 152,104 M108,118 C124,110 140,110 152,116 M168,104 C180,98 196,98 212,106 M168,116 C180,110 196,110 212,118" stroke="#5EEAD4" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <Star4 cx={160} cy={82} s={0.8} />
        {/* rehal kayu */}
        <path d="M112,152 L160,136 L208,152 M120,160 L160,146 L200,160" fill="none" stroke="#92400E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
}

function IsaArt() {
  return (
    <g>
      <Sun cx={284} cy={28} r={13} />
      <Cloud x={120} y={24} s={0.65} />
      {/* tanah dan mata air kecil */}
      <path d="M0,146 Q120,134 320,142 V180 H0 Z" fill="#86EFAC" />
      <path d="M0,166 Q110,154 220,162 T320,160 V180 H0 Z" fill="#4ADE80" />
      <path d="M58,180 C84,166 76,158 104,150 L126,158 C102,166 110,172 92,180 Z" fill="#7DD3FC" />
      {/* pohon kurma dengan buahnya */}
      <g>
        <path d="M58,152 C62,118 64,92 58,66" fill="none" stroke="#A16207" strokeWidth="8" strokeLinecap="round" />
        <path d="M58,66 q-30,-20 -50,-10 M58,66 q-14,-26 -34,-30 M58,66 q2,-28 18,-38 M58,66 q24,-16 44,-8 M58,66 q26,0 40,14 M58,66 q-28,2 -42,16" fill="none" stroke="#22C55E" strokeWidth="5.6" strokeLinecap="round" />
        <g fill="#F59E0B">
          <circle cx="46" cy="80" r="4.4" />
          <circle cx="56" cy="86" r="4.4" />
          <circle cx="66" cy="80" r="4.4" />
          <circle cx="51" cy="92" r="4" />
          <circle cx="62" cy="92" r="4" />
        </g>
        <ellipse cx="88" cy="160" rx="6" ry="4" fill="#B45309" />
        <ellipse cx="104" cy="166" rx="6" ry="4" fill="#92400E" />
      </g>
      {/* burung kecil dari tanah liat */}
      <g>
        <ellipse cx="160" cy="128" rx="24" ry="15" transform="rotate(-10 160 128)" fill="#D9A05B" stroke="#B57F3F" strokeWidth="2.4" />
        <path d="M146,120 C156,110 172,110 180,120 C170,128 156,128 146,124 Z" fill="#B57F3F" opacity="0.8" />
        <circle cx="182" cy="116" r="10" fill="#E3B878" stroke="#B57F3F" strokeWidth="2.2" />
        <path d="M191,118 L206,122 L191,126 Z" fill="#92400E" />
        <circle cx="185" cy="114" r="2.2" fill="#78350F" />
        <path d="M138,132 L118,144 L140,142 Z" fill="#B57F3F" />
        <path d="M156,142 v8 M168,141 v8" stroke="#92400E" strokeWidth="2.4" strokeLinecap="round" />
        <Star4 cx={160} cy={92} s={0.75} />
        <path d="M132,104 q4,-6 10,-7 M188,100 q6,0 10,5" fill="none" stroke="#FFD66E" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      {/* meja hidangan dari langit: roti dan buah */}
      <g>
        <rect x="222" y="132" width="76" height="9" rx="4" fill="#B45309" />
        <path d="M232,141 v24 M288,141 v24" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
        <path d="M228,141 h64" stroke="#92400E" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        <ellipse cx="244" cy="126" rx="15" ry="8" fill="#FDE68A" stroke="#E8A93D" strokeWidth="2.2" />
        <path d="M236,122 q4,3 8,0 M246,120 q4,3 8,0" fill="none" stroke="#E8A93D" strokeWidth="2" strokeLinecap="round" />
        <path d="M266,132 h30 a15,8 0 0 1 -30,0 Z" fill="#14B8A6" />
        <circle cx="274" cy="124" r="6" fill="#EF4444" opacity="0.92" />
        <circle cx="287" cy="123" r="6" fill="#F97316" />
        <circle cx="281" cy="116" r="5.4" fill="#84CC16" />
      </g>
      <circle cx="140" cy="166" r="3.2" fill="#FF8FBF" />
      <circle cx="212" cy="170" r="3.2" fill="#ffffff" />
    </g>
  );
}

function MuhammadArt() {
  return (
    <g>
      {/* bulan sabit dan bintang di langit */}
      <Crescent x={262} y={14} s={1} />
      <Star4 cx={44} cy={24} s={0.75} />
      <Star4 cx={128} cy={16} s={0.6} fill="#ffffff" />
      <Star4 cx={206} cy={36} s={0.65} />
      <Cloud x={96} y={44} s={0.55} />
      {/* gunung dengan gua di kiri belakang */}
      <path d="M-8,158 L54,62 L118,158 Z" fill="#94A3B8" />
      <path d="M-8,158 L54,62 L76,158 Z" fill="#7C8DA6" opacity="0.8" />
      <path d="M40,128 v-20 a14,16 0 0 1 28,0 v20 Z" fill="#334155" />
      <path d="M46,128 v-16 a8,10 0 0 1 16,0 v16 Z" fill="#0F172A" opacity="0.7" />
      <Star4 cx={54} cy={92} s={0.6} />
      {/* tanah */}
      <path d="M0,156 Q140,144 320,152 V180 H0 Z" fill="#FDE68A" />
      <path d="M0,170 Q150,160 320,168 V180 H0 Z" fill="#FCD34D" opacity="0.7" />
      {/* Ka'bah */}
      <g>
        <rect x="104" y="92" width="72" height="64" rx="4" fill="#1F2937" stroke="#111827" strokeWidth="2.6" />
        <rect x="104" y="105" width="72" height="11" fill="#F5B81E" />
        <rect x="132" y="124" width="15" height="32" rx="2" fill="#B57F3F" stroke="#F5B81E" strokeWidth="1.6" />
        <path d="M112,105 v11 M128,105 v11 M152,105 v11 M168,105 v11" stroke="#B57F3F" strokeWidth="2" />
      </g>
      {/* masjid berkubah dengan menara */}
      <g>
        <rect x="208" y="110" width="84" height="46" rx="4" fill="#FFF7ED" stroke="#D6A860" strokeWidth="2.6" />
        <path d="M218,110 C218,88 234,78 250,64 C266,78 282,88 282,110 Z" fill="#14B8A6" stroke="#0F766E" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M250,64 V54" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
        <Crescent x={243} y={40} s={0.55} />
        <rect x="296" y="76" width="15" height="80" rx="3" fill="#FFF7ED" stroke="#D6A860" strokeWidth="2.4" />
        <rect x="292" y="98" width="23" height="7" rx="3" fill="#14B8A6" />
        <path d="M294,78 L303.5,56 L313,78 Z" fill="#0D9488" />
        <path d="M240,156 v-22 a10,11 0 0 1 20,0 v22 Z" fill="#92400E" />
        <rect x="218" y="120" width="11" height="15" rx="5" fill="#7DD3FC" />
        <rect x="271" y="120" width="11" height="15" rx="5" fill="#7DD3FC" />
        <rect x="300" y="84" width="7" height="10" rx="3.4" fill="#7DD3FC" />
      </g>
      {/* pohon kurma kecil di antara keduanya */}
      <path d="M192,158 C194,140 196,128 192,116" fill="none" stroke="#A16207" strokeWidth="5" strokeLinecap="round" />
      <path d="M192,116 q-16,-12 -28,-7 M192,116 q-6,-16 -18,-19 M192,116 q4,-16 15,-20 M192,116 q15,-8 26,-3" fill="none" stroke="#22C55E" strokeWidth="4" strokeLinecap="round" />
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
