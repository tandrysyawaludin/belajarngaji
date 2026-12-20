"use client";

import { useLocale } from "@/components/LocaleProvider";
import type { Locale } from "@/data/prophets";

const LABELS: Record<Locale, string[]> = {
  id: [
    "Ilustrasi buku terbuka dengan bintang dan bulan sabit",
    "Ilustrasi tetes air dan baskom yang bersih berkilau",
    "Ilustrasi teko air, baskom, handuk, dan pasir tayammum",
    "Ilustrasi menara masjid dengan gelombang suara adzan",
    "Ilustrasi masjid, sajadah, dan lengkung matahari",
    "Ilustrasi kompas, jalan perjalanan, dan masjid kecil",
    "Ilustrasi masjid di malam hari dengan bulan dan bintang",
  ],
  en: [
    "Illustration of an open book with a star and crescent moon",
    "Illustration of a water drop and a clean sparkling basin",
    "Illustration of a water jug, basin, towel, and tayammum sand",
    "Illustration of a minaret with adzan sound waves",
    "Illustration of a mosque, prayer mat, and the sun's arc",
    "Illustration of a compass, a journey road, and a small mosque",
    "Illustration of a mosque at night with moon and stars",
  ],
  ja: [
    "開いた本と星と三日月のイラスト",
    "水のしずくと、きれいに光るたらいのイラスト",
    "水差し、たらい、タオル、タヤンムムの砂のイラスト",
    "アザーンの音の波とミナレットのイラスト",
    "モスクと礼拝マットと太陽の弧のイラスト",
    "コンパスと旅の道と小さなモスクのイラスト",
    "月と星のある夜のモスクのイラスト",
  ],
};

/**
 * Ilustrasi banner untuk kelompok materi Tuntunan Sholat — hanya benda
 * dan pemandangan, tanpa sosok orang. Gaya lembut Sky Adventure.
 * index mengikuti urutan PRAYER_TOPIC_GROUPS (0-6).
 */
export function PrayerArt({ index }: { index: number }) {
  const { locale } = useLocale();
  const loc = locale as Locale;
  const skyId = `pra-sky-${index}`;
  const night = index === 6;
  return (
    <svg
      viewBox="0 0 320 140"
      className="h-auto w-full rounded-3xl ring-2 ring-sky-100"
      role="img"
      aria-label={LABELS[loc][index] ?? LABELS[loc][0]}
    >
      <defs>
        <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
          {night ? (
            <>
              <stop offset="0%" stopColor="#1E3A5F" />
              <stop offset="70%" stopColor="#2C5F7C" />
              <stop offset="100%" stopColor="#3E7C8F" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="70%" stopColor="#D9F2F7" />
              <stop offset="100%" stopColor="#FEF9EC" />
            </>
          )}
        </linearGradient>
      </defs>
      <rect width="320" height="140" fill={`url(#${skyId})`} />
      {index === 0 && <PengantarArt />}
      {index === 1 && <ThaharahArt />}
      {index === 2 && <WuduArt />}
      {index === 3 && <AdzanArt />}
      {index === 4 && <FardluArt />}
      {index === 5 && <KhususArt />}
      {index === 6 && <SunnahArt />}
    </svg>
  );
}

function Star({ cx, cy, r = 7, fill = "#FFC94D" }: { cx: number; cy: number; r?: number; fill?: string }) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`);
  }
  return <polygon points={pts.join(" ")} fill={fill} stroke="#F5B81E" strokeWidth="1.2" strokeLinejoin="round" />;
}

function Crescent({ cx, cy, r = 14, fill = "#FFC94D" }: { cx: number; cy: number; r?: number; fill?: string }) {
  return (
    <path
      d={`M ${cx + r * 0.72} ${cy - r} A ${r} ${r} 0 1 0 ${cx + r * 0.72} ${cy + r} A ${r * 0.82} ${r * 0.82} 0 1 1 ${cx + r * 0.72} ${cy - r} Z`}
      fill={fill}
      stroke="#F5B81E"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  );
}

function Sparkle({ cx, cy, r = 6, fill = "#2FA8C9" }: { cx: number; cy: number; r?: number; fill?: string }) {
  return (
    <path
      d={`M ${cx} ${cy - r} Q ${cx + r * 0.18} ${cy - r * 0.18} ${cx + r} ${cy} Q ${cx + r * 0.18} ${cy + r * 0.18} ${cx} ${cy + r} Q ${cx - r * 0.18} ${cy + r * 0.18} ${cx - r} ${cy} Q ${cx - r * 0.18} ${cy - r * 0.18} ${cx} ${cy - r} Z`}
      fill={fill}
      opacity="0.85"
    />
  );
}

function Cloud({ cx, cy, s = 1, fill = "#FFFFFF" }: { cx: number; cy: number; s?: number; fill?: string }) {
  return (
    <g fill={fill} opacity="0.92">
      <ellipse cx={cx} cy={cy} rx={26 * s} ry={11 * s} />
      <ellipse cx={cx - 15 * s} cy={cy + 3 * s} rx={16 * s} ry={8 * s} />
      <ellipse cx={cx + 16 * s} cy={cy + 3 * s} rx={17 * s} ry={8.5 * s} />
      <ellipse cx={cx + 1 * s} cy={cy - 6 * s} rx={15 * s} ry={9 * s} />
    </g>
  );
}

function Ground({ fill = "#A7E8C5" }: { fill?: string }) {
  return <path d="M0 118 Q 80 106 160 114 T 320 112 V140 H0 Z" fill={fill} />;
}

/** Masjid berkubah sederhana; (x,y) = tengah alas bangunan. */
function Mosque({ x, y, s = 1, body = "#FFFFFF", dome = "#2FA8C9", trim = "#17708C" }: { x: number; y: number; s?: number; body?: string; dome?: string; trim?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-46" y="-34" width="92" height="34" rx="4" fill={body} stroke={trim} strokeWidth="2" />
      <path d="M-34 -34 Q-34 -62 0 -70 Q34 -62 34 -34 Z" fill={dome} stroke={trim} strokeWidth="2" strokeLinejoin="round" />
      <line x1="0" y1="-70" x2="0" y2="-80" stroke={trim} strokeWidth="2.5" strokeLinecap="round" />
      <Crescent cx={3} cy={-86} r={7} />
      <path d="M-10 0 V-18 Q-10 -27 0 -27 Q10 -27 10 -18 V0 Z" fill={trim} opacity="0.85" />
      <rect x="-36" y="-24" width="11" height="15" rx="5" fill="#BDEBFF" stroke={trim} strokeWidth="1.5" />
      <rect x="25" y="-24" width="11" height="15" rx="5" fill="#BDEBFF" stroke={trim} strokeWidth="1.5" />
    </g>
  );
}

/** Menara masjid; (x,y) = tengah alas. */
function Minaret({ x, y, s = 1, body = "#FFFFFF", dome = "#FFC94D", trim = "#17708C" }: { x: number; y: number; s?: number; body?: string; dome?: string; trim?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-9" y="-78" width="18" height="78" rx="3" fill={body} stroke={trim} strokeWidth="2" />
      <rect x="-14" y="-64" width="28" height="8" rx="3" fill={dome} stroke={trim} strokeWidth="1.5" />
      <rect x="-5" y="-52" width="10" height="14" rx="5" fill="#BDEBFF" stroke={trim} strokeWidth="1.5" />
      <path d="M-13 -78 Q0 -100 13 -78 Z" fill={dome} stroke={trim} strokeWidth="2" strokeLinejoin="round" />
      <line x1="0" y1="-96" x2="0" y2="-104" stroke={trim} strokeWidth="2.5" strokeLinecap="round" />
      <Crescent cx={3} cy={-109} r={6} />
    </g>
  );
}

/** Sajadah tampak miring dari depan; (x,y) = tengah alas. */
function PrayerMat({ x, y, s = 1, fill = "#2FA8C9" }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-34 0 L-24 -34 H24 L34 0 Z" fill={fill} stroke="#17708C" strokeWidth="2" strokeLinejoin="round" />
      <path d="M-27 -4 L-19 -30 H19 L27 -4 Z" fill="none" stroke="#FFC94D" strokeWidth="2" strokeLinejoin="round" />
      <path d="M-9 -6 V-18 Q-9 -25 0 -25 Q9 -25 9 -18 V-6 Z" fill="#D9F2F7" opacity="0.9" />
      <line x1="-34" y1="3" x2="34" y2="3" stroke="#FFC94D" strokeWidth="2.5" strokeDasharray="3 4" strokeLinecap="round" />
    </g>
  );
}

/** Baskom air; (x,y) = tengah bibir baskom. */
function Basin({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-42 0 H42 L32 26 Q0 34 -32 26 Z" fill="#7DD3FC" stroke="#17708C" strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="0" cy="0" rx="42" ry="7" fill="#E0F2FE" stroke="#17708C" strokeWidth="2" />
      <path d="M-24 0 Q-12 -4 0 0 T24 0" fill="none" stroke="#2FA8C9" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function Drop({ cx, cy, s = 1 }: { cx: number; cy: number; s?: number }) {
  return (
    <path
      d={`M ${cx} ${cy - 16 * s} Q ${cx + 11 * s} ${cy + 2 * s} ${cx + 10 * s} ${cy + 8 * s} A ${10 * s} ${10 * s} 0 1 1 ${cx - 10 * s} ${cy + 8 * s} Q ${cx - 11 * s} ${cy + 2 * s} ${cx} ${cy - 16 * s} Z`}
      fill="#38BDF8"
      stroke="#17708C"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  );
}

function PengantarArt() {
  return (
    <g>
      <Cloud cx={52} cy={34} s={0.85} />
      <Cloud cx={272} cy={28} s={0.7} />
      <Crescent cx={262} cy={58} r={15} />
      <Star cx={52} cy={72} r={9} />
      <Sparkle cx={92} cy={40} r={6} />
      <Sparkle cx={232} cy={96} r={5} fill="#FFC94D" />
      <Ground />
      {/* buku terbuka */}
      <g transform="translate(160 116)">
        <path d="M0 -8 Q-34 -20 -66 -12 V-52 Q-34 -60 0 -48 Z" fill="#FFFFFF" stroke="#17708C" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M0 -8 Q34 -20 66 -12 V-52 Q34 -60 0 -48 Z" fill="#FFF7E0" stroke="#17708C" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M0 -8 V-48" stroke="#17708C" strokeWidth="2.5" />
        <path d="M-54 -42 Q-30 -48 -10 -41 M-54 -31 Q-30 -37 -10 -30 M-54 -20 Q-30 -26 -10 -19" fill="none" stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" />
        <path d="M54 -42 Q30 -48 10 -41 M54 -31 Q30 -37 10 -30 M54 -20 Q30 -26 10 -19" fill="none" stroke="#F5B81E" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
        <path d="M-66 -12 Q-34 -20 0 -8 Q34 -20 66 -12 L62 -2 Q32 -9 0 1 Q-32 -9 -62 -2 Z" fill="#2FA8C9" stroke="#17708C" strokeWidth="2" strokeLinejoin="round" />
      </g>
      <Star cx={160} cy={38} r={13} />
      <Sparkle cx={128} cy={52} r={5} fill="#FFC94D" />
      <Sparkle cx={194} cy={50} r={5} />
    </g>
  );
}

function ThaharahArt() {
  return (
    <g>
      <Cloud cx={56} cy={30} s={0.8} />
      <Cloud cx={268} cy={36} s={0.9} />
      <Ground />
      <Drop cx={160} cy={44} s={1.5} />
      <circle cx="138" cy="38" r="4" fill="#FFFFFF" opacity="0.8" />
      <Drop cx={104} cy={66} s={0.7} />
      <Drop cx={218} cy={62} s={0.85} />
      <Basin x={160} y={98} s={1.25} />
      <Sparkle cx={84} cy={92} r={7} />
      <Sparkle cx={240} cy={88} r={8} fill="#FFC94D" />
      <Sparkle cx={206} cy={34} r={5} />
      <circle cx="70" cy="58" r="6" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2" />
      <circle cx="254" cy="66" r="8" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2" />
      <circle cx="118" cy="30" r="4.5" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2" />
    </g>
  );
}

function WuduArt() {
  return (
    <g>
      <Cloud cx={48} cy={28} s={0.75} />
      <Cloud cx={278} cy={30} s={0.8} />
      <Ground />
      {/* teko / ewer miring menuang */}
      <g transform="translate(108 62) rotate(-24)">
        <path d="M-20 26 Q-26 -6 -8 -20 H12 Q28 -4 22 26 Q0 34 -20 26 Z" fill="#2FA8C9" stroke="#17708C" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M14 -16 L40 -30 L45 -22 L22 -6 Z" fill="#17708C" stroke="#17708C" strokeWidth="2" strokeLinejoin="round" />
        <path d="M-20 -8 Q-38 0 -26 18" fill="none" stroke="#17708C" strokeWidth="5" strokeLinecap="round" />
        <rect x="-10" y="-28" width="24" height="9" rx="4" fill="#FFC94D" stroke="#17708C" strokeWidth="2" />
        <path d="M-14 12 Q0 6 16 12" fill="none" stroke="#D9F2F7" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* aliran air */}
      <path d="M150 44 Q162 66 160 92" fill="none" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 9" />
      <Basin x={160} y={100} s={1.15} />
      {/* handuk di gantungan */}
      <g transform="translate(238 44)">
        <line x1="-26" y1="0" x2="26" y2="0" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
        <path d="M-20 0 H20 V44 Q10 50 0 44 Q-10 50 -20 44 Z" fill="#FFFFFF" stroke="#17708C" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M-20 34 H20 M-20 40 H20" stroke="#FFC94D" strokeWidth="3.5" />
      </g>
      {/* petak pasir tayammum */}
      <g transform="translate(66 112)">
        <ellipse cx="0" cy="8" rx="38" ry="11" fill="#FDE68A" stroke="#F5B81E" strokeWidth="2" />
        <circle cx="-16" cy="5" r="2.2" fill="#F5B81E" />
        <circle cx="2" cy="10" r="2.2" fill="#F5B81E" />
        <circle cx="18" cy="4" r="2.2" fill="#F5B81E" />
        <Sparkle cx={0} cy={-8} r={5} fill="#F5B81E" />
      </g>
      <Sparkle cx={196} cy={70} r={5} />
    </g>
  );
}

function AdzanArt() {
  return (
    <g>
      <Cloud cx={56} cy={30} s={0.8} />
      <Crescent cx={286} cy={34} r={13} />
      <Star cx={250} cy={62} r={7} />
      <Ground />
      <Mosque x={104} y={122} s={0.95} />
      <Minaret x={196} y={124} s={1.02} />
      {/* gelombang suara dari menara */}
      <g fill="none" stroke="#2FA8C9" strokeWidth="4" strokeLinecap="round">
        <path d="M222 34 Q234 50 222 66" />
        <path d="M238 24 Q258 50 238 76" opacity="0.65" />
        <path d="M254 14 Q282 50 254 86" opacity="0.4" />
      </g>
      <g fill="none" stroke="#FFC94D" strokeWidth="4" strokeLinecap="round">
        <path d="M170 34 Q158 50 170 66" />
        <path d="M154 24 Q134 50 154 76" opacity="0.65" />
      </g>
      <Sparkle cx={44} cy={76} r={6} fill="#FFC94D" />
    </g>
  );
}

function FardluArt() {
  return (
    <g>
      {/* lengkung perjalanan matahari */}
      <path d="M36 104 A 132 96 0 0 1 284 104" fill="none" stroke="#F5B81E" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" opacity="0.8" />
      <circle cx="52" cy="66" r="13" fill="#FFD66E" stroke="#F5B81E" strokeWidth="2.5" />
      <circle cx="160" cy="24" r="15" fill="#FFD66E" stroke="#F5B81E" strokeWidth="2.5" />
      <circle cx="160" cy="24" r="23" fill="#FDE68A" opacity="0.4" />
      <circle cx="268" cy="66" r="13" fill="#FFB84D" stroke="#F5B81E" strokeWidth="2.5" />
      <Cloud cx={96} cy={44} s={0.7} />
      <Cloud cx={228} cy={42} s={0.65} />
      <Ground />
      <Minaret x={70} y={124} s={0.72} />
      <Mosque x={168} y={124} s={1.02} />
      <PrayerMat x={262} y={128} s={0.95} />
    </g>
  );
}

function KhususArt() {
  return (
    <g>
      <Cloud cx={54} cy={30} s={0.8} />
      <Cloud cx={250} cy={26} s={0.7} />
      <Crescent cx={292} cy={56} r={11} />
      <Ground />
      {/* jalan perjalanan melengkung */}
      <path d="M-6 140 Q90 104 168 118 T330 108 L330 140 Z" fill="#FDE9C8" />
      <path d="M6 132 Q96 104 170 116 T318 110" fill="none" stroke="#F5B81E" strokeWidth="3.5" strokeDasharray="10 9" strokeLinecap="round" />
      <Mosque x={248} y={112} s={0.82} />
      {/* kompas */}
      <g transform="translate(92 78)">
        <circle r="40" fill="#FFFFFF" stroke="#17708C" strokeWidth="3" />
        <circle r="32" fill="#D9F2F7" />
        <polygon points="0,-28 8,0 0,28 -8,0" fill="#2FA8C9" />
        <polygon points="0,-28 8,0 0,0" fill="#FFC94D" />
        <polygon points="-28,0 0,-8 28,0 0,8" fill="#7DD3FC" opacity="0.8" />
        <circle r="5.5" fill="#17708C" />
        <Star cx={0} cy={-36} r={6} />
      </g>
      {/* penanda arah kiblat */}
      <g transform="translate(168 66)">
        <path d="M0 26 Q-16 6 -16 -6 A16 16 0 1 1 16 -6 Q16 6 0 26 Z" fill="#FFC94D" stroke="#F5B81E" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M-7 2 V-8 Q0 -14 7 -8 V2 Z" fill="#17708C" />
      </g>
      <Sparkle cx={206} cy={44} r={5} />
      <Sparkle cx={40} cy={104} r={5} fill="#FFC94D" />
    </g>
  );
}

function SunnahArt() {
  return (
    <g>
      <Star cx={42} cy={30} r={7} fill="#FDE68A" />
      <Star cx={96} cy={18} r={5} fill="#FFFFFF" />
      <Star cx={150} cy={34} r={6} fill="#FDE68A" />
      <Star cx={226} cy={20} r={5} fill="#FFFFFF" />
      <Star cx={292} cy={66} r={6} fill="#FDE68A" />
      <circle cx="70" cy="58" r="2.4" fill="#FFFFFF" opacity="0.9" />
      <circle cx="196" cy="48" r="2.4" fill="#FFFFFF" opacity="0.9" />
      <circle cx="262" cy="40" r="2" fill="#FFFFFF" opacity="0.8" />
      <circle cx="120" cy="62" r="2" fill="#FFFFFF" opacity="0.8" />
      <Crescent cx={268} cy={34} r={16} fill="#FDE68A" />
      <Cloud cx={64} cy={86} s={0.8} fill="#3E6E8E" />
      <Ground fill="#2C5F7C" />
      <Minaret x={82} y={126} s={0.78} body="#E8F4F8" dome="#FFC94D" trim="#12314A" />
      <Mosque x={172} y={126} s={1.0} body="#E8F4F8" dome="#2FA8C9" trim="#12314A" />
      <PrayerMat x={264} y={130} s={0.9} fill="#17708C" />
      <Sparkle cx={222} cy={76} r={5} fill="#FDE68A" />
    </g>
  );
}
