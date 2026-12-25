"use client";

import { useEffect, useRef, useState } from "react";
import { fireConfetti } from "@/lib/confetti";
import { CloudPuppy } from "@/components/CloudPuppy";
import { EarnSheet } from "@/components/EarnSheet";
import { GameGuide } from "@/components/GameGuide";
import { SpinWheel } from "@/components/SpinWheel";
import { SurahGate } from "@/components/SurahGate";
import { useLocale } from "@/components/LocaleProvider";
import type { LocalizedText } from "@/data/prophets";

/* Balap Kuda — turn-based board race (answer-first):
   jawab soal -> putar roda -> kuda lari sejauh meter dari roda.
   First horse to 100 meters wins. Pseudo-3D SVG scene: perspective
   sand track, shaded gradient horses, shadows, hills and fence. */

interface HorseColor {
  id: string;
  name: LocalizedText;
  body: string;
  light: string;
  dark: string;
  mane: string;
  saddle: string;
}

const HORSES: HorseColor[] = [
  { id: "brown", name: { id: "Cokelat", en: "Brown", ja: "茶色" }, body: "#C98A5A", light: "#E8B183", dark: "#9A6238", mane: "#7A4A21", saddle: "#2FA8C9" },
  { id: "white", name: { id: "Putih", en: "White", ja: "白" }, body: "#FFFFFF", light: "#FFFFFF", dark: "#CBD8E2", mane: "#F5B81E", saddle: "#35B8A8" },
  { id: "grey", name: { id: "Abu-abu", en: "Grey", ja: "灰色" }, body: "#B8C4CE", light: "#DCE7EF", dark: "#8496A5", mane: "#5B6B78", saddle: "#FFC94D" },
  { id: "gold", name: { id: "Emas", en: "Golden", ja: "金色" }, body: "#F2C14E", light: "#FFDF8E", dark: "#C99327", mane: "#B8860B", saddle: "#17708C" },
];

const DISTANCE = 100;
const WHEEL_METERS = [5, 10, 15, 20, 25, 30];
const WHEEL_COLORS = ["#35B8A8", "#2FA8C9", "#FFC94D", "#FF8A65", "#9B7EDE", "#3EC6A7"];
const LETTERS = ["ا", "ب", "ت", "ث", "ج", "ح", "خ", "د"];

type Phase = "pick" | "playing" | "finished";
type Turn = "needAnswer" | "canSpin" | "moving";

const T = {
  id: {
    title: "Balap Kuda",
    subtitle: "Jawab soal, putar roda, dan kudamu lari sejauh meter dari roda. Pertama sampai 100 meter menang!",
    pick: "Pilih warna kudamu:",
    you: "Kamu",
    start: "🏁 Mulai Balapan!",
    answer: "❓ Jawab Soal Dulu",
    reward: "+1 Putaran Roda 🎡",
    spin: "🎡 Putar Roda!",
    spinning: "🎡 Rodanya berputar…",
    hintAnswer: "Giliranmu! Jawab soal untuk dapat putaran roda.",
    hintSpin: "Hebat! Sekarang putar rodanya!",
    hintMoving: "Kuda-kudanya sedang berlari…",
    playerRun: (m: number) => `🐎 Kudamu lari ${m} meter!`,
    rivalRun: (name: string, m: number) => `🐴 Kuda ${name} lari ${m} meter.`,
    meters: (m: number) => `${m} m`,
    playAgain: "🔁 Balapan Lagi",
    placement: (n: number) =>
      n === 1 ? "🏆 Juara 1! Kudamu sampai 100 meter paling dulu!" : n === 2 ? "🥈 Juara 2! Sedikit lagi!" : n === 3 ? "🥉 Juara 3! Kerja bagus!" : "🌟 Juara 4! Ayo balapan lagi, kamu pasti bisa!",
  },
  en: {
    title: "Horse Race",
    subtitle: "Answer a question, spin the wheel, and your horse runs that many meters. First to 100 meters wins!",
    pick: "Pick your horse colour:",
    you: "You",
    start: "🏁 Start the Race!",
    answer: "❓ Answer a Question First",
    reward: "+1 Wheel Spin 🎡",
    spin: "🎡 Spin the Wheel!",
    spinning: "🎡 The wheel is spinning…",
    hintAnswer: "Your turn! Answer a question to earn a wheel spin.",
    hintSpin: "Great! Now spin the wheel!",
    hintMoving: "The horses are running…",
    playerRun: (m: number) => `🐎 Your horse runs ${m} meters!`,
    rivalRun: (name: string, m: number) => `🐴 The ${name} horse runs ${m} meters.`,
    meters: (m: number) => `${m} m`,
    playAgain: "🔁 Race Again",
    placement: (n: number) =>
      n === 1 ? "🏆 1st place! Your horse reached 100 meters first!" : n === 2 ? "🥈 2nd place! So close!" : n === 3 ? "🥉 3rd place! Great job!" : "🌟 4th place! Race again, you can do it!",
  },
  ja: {
    title: "馬レース",
    subtitle: "問題に答えて、ルーレットを回すと、そのメートルだけ馬が走るよ。100メートルに一番先についたら勝ち！",
    pick: "馬の色を選んでね：",
    you: "あなた",
    start: "🏁 レーススタート！",
    answer: "❓ まず問題に答えよう",
    reward: "+1 ルーレット 🎡",
    spin: "🎡 ルーレットを回そう！",
    spinning: "🎡 ルーレットが回っているよ…",
    hintAnswer: "あなたの番！問題に答えてルーレットをもらおう。",
    hintSpin: "すごい！ルーレットを回そう！",
    hintMoving: "馬たちが走っているよ…",
    playerRun: (m: number) => `🐎 あなたの馬が ${m} メートル走ったよ！`,
    rivalRun: (name: string, m: number) => `🐴 ${name}の馬が ${m} メートル走ったよ。`,
    meters: (m: number) => `${m} m`,
    playAgain: "🔁 もう一度レース",
    placement: (n: number) =>
      n === 1 ? "🏆 1位！あなたの馬が一番先に100メートルについたよ！" : n === 2 ? "🥈 2位！あと少しだったね！" : n === 3 ? "🥉 3位！よくがんばったね！" : "🌟 4位！もう一度レースしよう、きっとできるよ！",
  },
} as const;

/* Cute shaded horse: gradient body, darker far legs, lighter near legs,
   layered mane/tail, saddle blanket + bridle. Original SVG art. */
function HorseArt({ horse, uid, running }: { horse: HorseColor; uid: string; running: boolean }) {
  const gid = `hg-${uid}`;
  return (
    <svg viewBox="0 0 96 72" className={`h-auto w-full ${running ? "horse-bob" : ""}`} aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={horse.light} />
          <stop offset="55%" stopColor={horse.body} />
          <stop offset="100%" stopColor={horse.dark} />
        </linearGradient>
      </defs>
      {/* tail */}
      <path d="M16 24 Q2 30 5 52 Q10 58 13 50 Q15 38 18 32 Z" fill={horse.mane} />
      <path d="M15 28 Q8 36 10 48" stroke="rgba(255,255,255,0.35)" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* far legs (darker) */}
      <g stroke={horse.dark} strokeWidth="6" strokeLinecap="round">
        <line x1="30" y1="46" x2="24" y2="64" className={running ? "horse-leg-b" : ""} />
        <line x1="66" y1="46" x2="72" y2="64" className={running ? "horse-leg-a" : ""} />
      </g>
      {/* body */}
      <ellipse cx="46" cy="36" rx="30" ry="15.5" fill={`url(#${gid})`} stroke="rgba(0,0,0,0.16)" strokeWidth="1.6" />
      <ellipse cx="40" cy="28" rx="18" ry="6" fill="#ffffff" opacity="0.28" />
      {/* near legs (lighter) */}
      <g stroke={horse.body} strokeWidth="6.5" strokeLinecap="round">
        <line x1="24" y1="47" x2="18" y2="65" className={running ? "horse-leg-a" : ""} />
        <line x1="60" y1="47" x2="54" y2="65" className={running ? "horse-leg-b" : ""} />
      </g>
      <g fill="#4A3524">
        <circle cx="18" cy="66" r="3.6" /><circle cx="24" cy="65" r="3.2" />
        <circle cx="54" cy="66" r="3.6" /><circle cx="72" cy="65" r="3.2" />
      </g>
      {/* neck + head */}
      <path d="M64 32 L79 11 L90 15 L78 38 Z" fill={`url(#${gid})`} stroke="rgba(0,0,0,0.16)" strokeWidth="1.6" strokeLinejoin="round" />
      <ellipse cx="86" cy="15" rx="10.5" ry="7" transform="rotate(24 86 15)" fill={`url(#${gid})`} stroke="rgba(0,0,0,0.16)" strokeWidth="1.6" />
      <path d="M75 7 L79 0 L83 7 Z" fill={horse.body} stroke="rgba(0,0,0,0.16)" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M77 6 L79 2.5 L81 6 Z" fill="#FFC9A3" />
      {/* mane */}
      <path d="M62 30 L77 7 Q70 4 65 12 Q57 22 58 32 Z" fill={horse.mane} />
      <path d="M66 24 L74 11" stroke="rgba(255,255,255,0.35)" strokeWidth="2.2" strokeLinecap="round" />
      {/* bridle */}
      <path d="M80 10 L88 24 M76 20 L90 19" stroke="#8A5A33" strokeWidth="2" strokeLinecap="round" />
      <circle cx="84" cy="17" r="2" fill="#FFD66E" stroke="#B8860B" strokeWidth="0.8" />
      {/* eye + nostril + smile + blush */}
      <circle cx="83" cy="12.5" r="2" fill="#24313B" />
      <circle cx="83.7" cy="11.8" r="0.7" fill="#ffffff" />
      <circle cx="92.5" cy="19" r="1.4" fill="#24313B" opacity="0.7" />
      <path d="M88 23.5 Q91 24.5 93.5 22.5" stroke="#24313B" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <circle cx="79" cy="19" r="3" fill="#FFC9A3" opacity="0.85" />
      {/* saddle blanket + saddle */}
      <path d="M33 25 Q46 19 59 25 L57 38 Q46 33 35 38 Z" fill={horse.saddle} stroke="rgba(0,0,0,0.18)" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M35 35 Q46 30.5 57 35" stroke="#FFD66E" strokeWidth="2.4" fill="none" />
      <path d="M39 23 Q46 19 53 23 L52 28 Q46 25.5 40 28 Z" fill="#8A5A33" stroke="#6E4525" strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="46" cy="30" r="2.6" fill="#FFD66E" stroke="#B8860B" strokeWidth="1" />
    </svg>
  );
}

/* Lane geometry for the pseudo-3D track (SVG viewBox 640x360).
   Lane 0 = back (smallest), lane 3 = front (biggest, player's lane).
   Lanes slant up toward the finish on the right for perspective. */
const laneOff = (lane: number) => lane * 13;
const laneY = (lane: number) => 176 + lane * 42; // feet line at start
const laneScale = (lane: number) => 0.7 + lane * 0.12;
const horseX = (lane: number, meters: number) => 26 + laneOff(lane) + (meters / DISTANCE) * 452;
const horseFeetY = (lane: number, meters: number) => laneY(lane) - (meters / DISTANCE) * 20;

function TrackScene({
  player,
  meters,
  movingId,
  youLabel,
  metersLabel,
}: {
  player: number;
  meters: number[];
  movingId: number | null;
  youLabel: string;
  metersLabel: (m: number) => string;
}) {
  // Player always runs in the front lane; rivals fill the back lanes.
  const laneOf = (horseIdx: number) =>
    horseIdx === player ? 3 : HORSES.map((_, i) => i).filter((i) => i !== player).indexOf(horseIdx);
  const order = HORSES.map((_, i) => i).sort((a, b) => laneOf(a) - laneOf(b));

  return (
    <svg viewBox="0 0 640 360" className="block h-auto w-full" role="img" aria-label="Horse race track">
      <defs>
        <linearGradient id="hr-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7ED0F7" />
          <stop offset="70%" stopColor="#CDEFFF" />
          <stop offset="100%" stopColor="#FEF9EC" />
        </linearGradient>
        <linearGradient id="hr-grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8FE07A" />
          <stop offset="100%" stopColor="#4CA53B" />
        </linearGradient>
        <pattern id="hr-checker" width="14" height="14" patternUnits="userSpaceOnUse">
          <rect width="14" height="14" fill="#ffffff" />
          <rect width="7" height="7" fill="#24313B" />
          <rect x="7" y="7" width="7" height="7" fill="#24313B" />
        </pattern>
      </defs>

      <rect width="640" height="360" fill="url(#hr-sky)" />
      <circle cx="574" cy="42" r="24" fill="#FFD66E" stroke="#F5B81E" strokeWidth="3" />
      <circle cx="574" cy="42" r="34" fill="#FDE68A" opacity="0.4" />
      <g fill="#ffffff" opacity="0.95">
        <ellipse cx="90" cy="38" rx="42" ry="15" /><ellipse cx="122" cy="30" rx="30" ry="13" />
        <ellipse cx="330" cy="26" rx="36" ry="12" /><ellipse cx="356" cy="20" rx="24" ry="10" />
      </g>
      {/* distant hills */}
      <path d="M0,132 Q110,74 230,116 T470,104 T640,120 V170 H0 Z" fill="#A7E8B0" />
      <path d="M0,148 Q150,102 300,134 T640,132 V180 H0 Z" fill="#7ED492" />
      {/* trees */}
      {[52, 168, 452, 596].map((x, i) => (
        <g key={x}>
          <rect x={x - 3} y={118 - (i % 2) * 8} width="6" height="20" rx="2" fill="#8A5A33" />
          <circle cx={x} cy={106 - (i % 2) * 8} r="17" fill="#3E9B4F" />
          <circle cx={x - 12} cy={116 - (i % 2) * 8} r="12" fill="#57B96A" />
          <circle cx={x + 12} cy={116 - (i % 2) * 8} r="12" fill="#2F8A44" />
        </g>
      ))}
      {/* grass base with front thickness */}
      <path d="M0,150 L640,132 V360 H0 Z" fill="url(#hr-grass)" />

      {/* back fence with hijaiyah banners */}
      <g stroke="#B07B4F" strokeWidth="3" strokeLinecap="round">
        <line x1="18" y1="140" x2="548" y2="118" />
        <line x1="18" y1="152" x2="548" y2="130" />
      </g>
      {Array.from({ length: 13 }, (_, i) => {
        const x = 24 + i * 43;
        const y = 152 - i * 1.8;
        return <line key={i} x1={x} y1={y - 18} x2={x} y2={y + 4} stroke="#8A5A33" strokeWidth="4" strokeLinecap="round" />;
      })}
      {LETTERS.map((l, i) => (
        <text
          key={l}
          x={52 + i * 62}
          y={136 - i * 2.6}
          fontSize="19"
          fontWeight="700"
          fill="#17708C"
          opacity="0.75"
          style={{ fontFamily: "var(--font-amiri), serif" }}
        >
          {l}
        </text>
      ))}

      {/* sand lanes */}
      {[0, 1, 2, 3].map((lane) => {
        const off = laneOff(lane);
        const y = laneY(lane);
        return (
          <g key={lane}>
            <polygon
              points={`${14 + off},${y - 30} ${540 + off},${y - 50} ${540 + off},${y - 6} ${14 + off},${y + 14}`}
              fill={lane % 2 === 0 ? "#F2D492" : "#E9C37C"}
              stroke="#C99B5F"
              strokeWidth="1.6"
            />
            {/* lane front edge (thickness) */}
            <polygon
              points={`${14 + off},${y + 14} ${540 + off},${y - 6} ${540 + off},${y + 3} ${14 + off},${y + 23}`}
              fill="#B98A52"
            />
          </g>
        );
      })}

      {/* meter markers every 10m */}
      {Array.from({ length: 11 }, (_, k) => k * 10).map((m) => {
        const xTop = 26 + (m / DISTANCE) * 452;
        return (
          <g key={m}>
            <line
              x1={xTop}
              y1={138}
              x2={xTop + 39}
              y2={322}
              stroke="#ffffff"
              strokeWidth={m === 0 || m === 100 ? 3.4 : 2}
              strokeDasharray="6 5"
              opacity="0.85"
            />
            <text
              x={xTop + 42}
              y={342}
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="800"
              fill="#14532D"
            >
              {m}m
            </text>
          </g>
        );
      })}

      {/* checkered finish strip + gate */}
      <polygon points="512,128 540,124 579,318 551,322" fill="url(#hr-checker)" opacity="0.92" />
      <line x1="548" y1="66" x2="548" y2="150" stroke="#8A5A33" strokeWidth="6" strokeLinecap="round" />
      <line x1="596" y1="196" x2="596" y2="330" stroke="#8A5A33" strokeWidth="7" strokeLinecap="round" />
      <polygon points="548,62 596,192 596,220 548,92" fill="url(#hr-checker)" stroke="#24313B" strokeWidth="2" />
      <text x="562" y="58" fontSize="24" aria-hidden="true">🏁</text>

      {/* horses back-to-front */}
      {order.map((horseIdx) => {
        const lane = laneOf(horseIdx);
        const scale = laneScale(lane);
        const m = Math.min(DISTANCE, meters[horseIdx]);
        const x = horseX(lane, m);
        const feetY = horseFeetY(lane, m);
        const moving = movingId === horseIdx;
        const label = horseIdx === player ? `⭐ ${youLabel} · ${metersLabel(Math.round(m))}` : metersLabel(Math.round(m));
        return (
          <g key={HORSES[horseIdx].id}>
            {/* shadow */}
            <ellipse
              cx={x + 46 * scale}
              cy={feetY + 5}
              rx={40 * scale}
              ry={7 * scale}
              fill="#7A5A33"
              opacity="0.35"
              style={{ transition: "cx 1.05s cubic-bezier(0.3,0.7,0.3,1), cy 1.05s cubic-bezier(0.3,0.7,0.3,1)" }}
            />
            {/* dust puffs while galloping */}
            {moving &&
              [0, 1, 2].map((d) => (
                <circle
                  key={d}
                  cx={x + 6 - d * 12}
                  cy={feetY - 4 - d * 3}
                  r={5 + d * 2.5}
                  fill="#EAD9B8"
                  className="horse-dust"
                  style={{ animationDelay: `${d * 0.14}s` }}
                />
              ))}
            <g
              style={{
                transform: `translate(${x}px, ${feetY - 72 * scale}px) scale(${scale})`,
                transition: "transform 1.05s cubic-bezier(0.3,0.7,0.3,1)",
              }}
            >
              <foreignObject x="0" y="0" width="96" height="72">
                <HorseArt horse={HORSES[horseIdx]} uid={`track-${HORSES[horseIdx].id}`} running={moving} />
              </foreignObject>
            </g>
            {/* name + meters pill */}
            <g
              style={{
                transform: `translate(${x + 46 * scale}px, ${feetY - 78 * scale}px)`,
                transition: "transform 1.05s cubic-bezier(0.3,0.7,0.3,1)",
              }}
            >
              <rect
                x={horseIdx === player ? -52 : -30}
                y="-13"
                width={horseIdx === player ? 104 : 60}
                height="24"
                rx="12"
                fill={horseIdx === player ? "#FFC94D" : "#ffffff"}
                stroke="#ffffff"
                strokeWidth="2.4"
              />
              <text
                x="0"
                y="4"
                textAnchor="middle"
                fontSize="13"
                fontWeight="800"
                fill={horseIdx === player ? "#7C4A03" : "#17708C"}
              >
                {label}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

export function HorseRaceGame() {
  const { locale } = useLocale();
  const t = T[locale];
  const [player, setPlayer] = useState(0);
  const [phase, setPhase] = useState<Phase>("pick");
  const [turn, setTurn] = useState<Turn>("needAnswer");
  const [meters, setMeters] = useState<number[]>([0, 0, 0, 0]);
  const [movingId, setMovingId] = useState<number | null>(null);
  const [banner, setBanner] = useState<string | null>(null);
  const [earnOpen, setEarnOpen] = useState(false);
  const [placement, setPlacement] = useState<number | null>(null);

  const metersRef = useRef<number[]>([0, 0, 0, 0]);
  const timers = useRef<number[]>([]);
  const genRef = useRef(0);

  const clearTimers = () => {
    timers.current.forEach((x) => window.clearTimeout(x));
    timers.current = [];
  };
  useEffect(
    () => () => {
      genRef.current += 1;
      clearTimers();
    },
    [],
  );

  const later = (fn: () => void, ms: number) => {
    const gen = genRef.current;
    timers.current.push(
      window.setTimeout(() => {
        if (genRef.current === gen) fn();
      }, ms),
    );
  };

  const finishRace = (place: number) => {
    setMovingId(null);
    setPlacement(place);
    setPhase("finished");
    if (place === 1) {
      fireConfetti({
        particleCount: 120,
        spread: 85,
        origin: { y: 0.55 },
        colors: ["#2FA8C9", "#35B8A8", "#FFC94D", "#FFD66E", "#ffffff"],
      });
    }
  };

  const rankOfPlayer = (ms: number[]) =>
    1 + ms.filter((m, i) => i !== player && m > ms[player]).length;

  /* Move one horse, then call done after the gallop animation. */
  const moveHorse = (horseIdx: number, dist: number, done: () => void) => {
    const next = [...metersRef.current];
    next[horseIdx] = Math.min(DISTANCE, next[horseIdx] + dist);
    metersRef.current = next;
    setMeters(next);
    setMovingId(horseIdx);
    later(() => {
      setMovingId(null);
      done();
    }, 1150);
  };

  const rivalsTurn = (rivalIdxs: number[]) => {
    if (rivalIdxs.length === 0) {
      setBanner(null);
      setTurn("needAnswer");
      return;
    }
    const [rival, ...rest] = rivalIdxs;
    const dist = 8 + Math.floor(Math.random() * 15); // 8..22 m
    setBanner(t.rivalRun(HORSES[rival].name[locale], dist));
    moveHorse(rival, dist, () => {
      if (metersRef.current[rival] >= DISTANCE) {
        finishRace(rankOfPlayer(metersRef.current));
      } else {
        later(() => rivalsTurn(rest), 250);
      }
    });
  };

  const onWheelResult = (index: number) => {
    const dist = WHEEL_METERS[index];
    setTurn("moving");
    setBanner(t.playerRun(dist));
    moveHorse(player, dist, () => {
      if (metersRef.current[player] >= DISTANCE) {
        finishRace(1);
      } else {
        later(
          () => rivalsTurn(HORSES.map((_, i) => i).filter((i) => i !== player)),
          300,
        );
      }
    });
  };

  const startRace = () => {
    genRef.current += 1;
    clearTimers();
    metersRef.current = [0, 0, 0, 0];
    setMeters([0, 0, 0, 0]);
    setPlacement(null);
    setBanner(null);
    setMovingId(null);
    setTurn("needAnswer");
    setPhase("playing");
  };

  const reset = () => {
    genRef.current += 1;
    clearTimers();
    metersRef.current = [0, 0, 0, 0];
    setMeters([0, 0, 0, 0]);
    setPlacement(null);
    setBanner(null);
    setMovingId(null);
    setEarnOpen(false);
    setPhase("pick");
  };

  return (
    <div className="flex flex-col gap-4">
      <style>{`
        @keyframes horse-bob { 0%,100%{transform:translateY(0) rotate(-1.5deg)} 50%{transform:translateY(-5px) rotate(1.5deg)} }
        .horse-bob { animation: horse-bob .34s ease-in-out infinite; }
        @keyframes horse-leg-a { 0%,100%{transform:rotate(10deg)} 50%{transform:rotate(-12deg)} }
        @keyframes horse-leg-b { 0%,100%{transform:rotate(-12deg)} 50%{transform:rotate(10deg)} }
        .horse-leg-a { transform-origin: 26px 46px; animation: horse-leg-a .34s ease-in-out infinite; }
        .horse-leg-b { transform-origin: 62px 46px; animation: horse-leg-b .34s ease-in-out infinite; }
        @keyframes horse-dust { 0%{opacity:.85; transform:translate(0,0) scale(.7)} 100%{opacity:0; transform:translate(-16px,-8px) scale(1.5)} }
        .horse-dust { animation: horse-dust .55s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .horse-bob, .horse-leg-a, .horse-leg-b, .horse-dust { animation: none; }
        }
      `}</style>
      <GameGuide
        gameId="balap-kuda"
        title={{ id: "Balap Kuda", en: "Horse Race", ja: "馬レース" }}
        steps={[
          { icon: "❓", text: { id: "Jawab soal untuk dapat putaran roda", en: "Answer a question to earn a wheel spin", ja: "問題に答えてルーレットをもらおう" } },
          { icon: "🎡", text: { id: "Putar roda untuk tahu berapa meter kudamu lari", en: "Spin the wheel to see how many meters your horse runs", ja: "ルーレットを回して、馬が何メートル走るか見よう" } },
          { icon: "🏁", text: { id: "Kuda pertama sampai 100 meter menang!", en: "First horse to 100 meters wins!", ja: "100メートルに一番先についた馬の勝ち！" } },
        ]}
      />
      <SurahGate gameId="balap-kuda" />
      <section className="card-cloud flex items-center gap-3 p-4">
        <span className="floaty shrink-0">
          <CloudPuppy size={64} />
        </span>
        <div>
          <h1 className="text-2xl font-extrabold text-sky-700">{t.title}</h1>
          <p className="text-base font-semibold text-sky-900/70">{t.subtitle}</p>
        </div>
      </section>

      {/* 3D-look track */}
      <section className="card-cloud overflow-hidden p-0">
        <TrackScene
          player={player}
          meters={meters}
          movingId={movingId}
          youLabel={t.you}
          metersLabel={t.meters}
        />
      </section>

      {banner && phase === "playing" && (
        <p className="rounded-3xl bg-teal-50 px-5 py-3 text-center text-lg font-extrabold text-teal-700 ring-2 ring-teal-100" aria-live="polite">
          {banner}
        </p>
      )}
      {phase === "finished" && placement !== null && (
        <p className="rounded-3xl bg-amber-100 px-5 py-4 text-center text-xl font-extrabold text-amber-800 ring-2 ring-amber-200" aria-live="polite">
          {t.placement(placement)}
        </p>
      )}

      {(phase === "pick" || phase === "finished") && (
        <section className="card-cloud p-4">
          <h2 className="mb-3 text-lg font-extrabold text-sky-700">{t.pick}</h2>
          <div className="grid grid-cols-4 gap-2">
            {HORSES.map((horse, i) => (
              <button
                key={horse.id}
                type="button"
                onClick={() => setPlayer(i)}
                aria-pressed={player === i}
                className={`flex min-h-20 touch-manipulation select-none flex-col items-center justify-center gap-1 rounded-3xl p-2 shadow ring-4 transition active:scale-95 ${
                  player === i ? "bg-amber-100 ring-amber-400" : "bg-white/90 ring-white"
                }`}
              >
                <span className="w-14">
                  <HorseArt horse={horse} uid={`pick-${horse.id}`} running={false} />
                </span>
                <span className="text-sm font-extrabold text-sky-800">{horse.name[locale]}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {phase === "pick" && (
        <button type="button" className="btn-candy btn-candy-pink mx-auto min-h-14 touch-manipulation select-none px-10 text-lg" onClick={startRace}>
          {t.start}
        </button>
      )}

      {phase === "playing" && (
        <section className="card-cloud grid items-center gap-4 p-4 sm:grid-cols-[1fr_auto]">
          <div className="flex flex-col items-center gap-3 text-center sm:items-start sm:text-left">
            <p className="text-lg font-extrabold text-sky-700" aria-live="polite">
              {turn === "needAnswer" ? t.hintAnswer : turn === "canSpin" ? t.hintSpin : t.hintMoving}
            </p>
            <button
              type="button"
              disabled={turn !== "needAnswer"}
              onClick={() => setEarnOpen(true)}
              className="btn-candy btn-candy-pink min-h-16 w-full touch-manipulation select-none px-8 text-xl disabled:opacity-50 sm:w-auto"
            >
              {t.answer}
            </button>
            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
              {HORSES.map((horse, i) => (
                <span
                  key={horse.id}
                  className={`rounded-full px-3 py-1 text-sm font-extrabold ring-2 ${
                    i === player ? "bg-amber-100 text-amber-800 ring-amber-300" : "bg-sky-50 text-sky-700 ring-sky-100"
                  }`}
                >
                  {i === player ? `⭐ ${t.you}` : horse.name[locale]}: {t.meters(Math.round(meters[i]))}
                </span>
              ))}
            </div>
          </div>
          <SpinWheel
            segments={WHEEL_METERS.map((m, i) => ({ label: `${m}m`, color: WHEEL_COLORS[i] }))}
            buttonLabel={t.spin}
            spinningLabel={t.spinning}
            disabled={turn !== "canSpin"}
            onResult={onWheelResult}
          />
        </section>
      )}

      {phase === "finished" && (
        <button type="button" className="btn-candy btn-candy-pink mx-auto min-h-14 touch-manipulation select-none px-10 text-lg" onClick={reset}>
          {t.playAgain}
        </button>
      )}

      <EarnSheet
        open={earnOpen}
        rewardLabel={t.reward}
        onEarn={() => setTurn("canSpin")}
        onClose={() => setEarnOpen(false)}
      />
    </div>
  );
}
