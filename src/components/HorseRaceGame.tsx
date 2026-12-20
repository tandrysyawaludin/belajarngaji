"use client";

import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { CloudPuppy } from "@/components/CloudPuppy";
import { GameGuide } from "@/components/GameGuide";
import { useLocale } from "@/components/LocaleProvider";
import type { LocalizedText } from "@/data/prophets";

/* Balap Kuda — pick a horse, then tap the big gallop button as fast as you
   can to race 3 rival horses. Rivals rubber-band gently so races stay close:
   steady tapping can win, but it is never guaranteed. Original SVG horses. */

interface HorseColor {
  id: string;
  name: LocalizedText;
  body: string;
  mane: string;
  saddle: string;
}

const HORSES: HorseColor[] = [
  { id: "brown", name: { id: "Cokelat", en: "Brown", ja: "茶色" }, body: "#C98A5A", mane: "#7A4A21", saddle: "#2FA8C9" },
  { id: "white", name: { id: "Putih", en: "White", ja: "白" }, body: "#FFFFFF", mane: "#F5B81E", saddle: "#35B8A8" },
  { id: "grey", name: { id: "Abu-abu", en: "Grey", ja: "灰色" }, body: "#B8C4CE", mane: "#5B6B78", saddle: "#FFC94D" },
  { id: "gold", name: { id: "Emas", en: "Golden", ja: "金色" }, body: "#F2C14E", mane: "#B8860B", saddle: "#17708C" },
];

const LETTERS = ["ا", "ب", "ت", "ث", "ج", "ح", "خ", "د"];

type Phase = "pick" | "countdown" | "racing" | "finished";

const T = {
  id: {
    title: "Balap Kuda",
    subtitle: "Pilih kudamu, lalu ketuk tombol lari secepat-cepatnya!",
    pick: "Pilih warna kudamu:",
    you: "Kamu",
    start: "🏁 Mulai Balapan!",
    go: "GO!",
    gallop: "🐎 LARI! Ketuk terus!",
    tapHint: "Ketuk tombol besar itu berulang-ulang supaya kudamu berlari!",
    playAgain: "🔁 Balapan Lagi",
    placement: (n: number) =>
      n === 1 ? "🏆 Juara 1! Kudamu paling cepat!" : n === 2 ? "🥈 Juara 2! Hebat sekali!" : n === 3 ? "🥉 Juara 3! Kerja bagus!" : "🌟 Juara 4! Ayo coba lagi, kamu pasti bisa!",
    ready: "Siap-siap…",
  },
  en: {
    title: "Horse Race",
    subtitle: "Pick your horse, then tap the gallop button as fast as you can!",
    pick: "Pick your horse colour:",
    you: "You",
    start: "🏁 Start the Race!",
    go: "GO!",
    gallop: "🐎 GALLOP! Keep tapping!",
    tapHint: "Tap the big button again and again to make your horse run!",
    playAgain: "🔁 Race Again",
    placement: (n: number) =>
      n === 1 ? "🏆 1st place! Your horse is the fastest!" : n === 2 ? "🥈 2nd place! Amazing!" : n === 3 ? "🥉 3rd place! Great job!" : "🌟 4th place! Try again, you can do it!",
    ready: "Get ready…",
  },
  ja: {
    title: "馬レース",
    subtitle: "馬を選んで、ボタンをできるだけ速くタップしよう！",
    pick: "馬の色を選んでね：",
    you: "あなた",
    start: "🏁 レーススタート！",
    go: "ゴー！",
    gallop: "🐎 走れ！タップしつづけて！",
    tapHint: "大きなボタンを何度もタップして、馬を走らせよう！",
    playAgain: "🔁 もう一度レース",
    placement: (n: number) =>
      n === 1 ? "🏆 1位！あなたの馬がいちばん速い！" : n === 2 ? "🥈 2位！すごいね！" : n === 3 ? "🥉 3位！よくがんばったね！" : "🌟 4位！もう一度やってみよう、きっとできるよ！",
    ready: "じゅんび…",
  },
} as const;

function HorseArt({ horse, running }: { horse: HorseColor; running: boolean }) {
  return (
    <svg viewBox="0 0 96 72" className={`h-auto w-full ${running ? "horse-bob" : ""}`} aria-hidden="true">
      {/* tail */}
      <path d="M14 26 Q4 34 8 50 Q14 44 16 36 Z" fill={horse.mane} />
      {/* legs */}
      <g stroke={horse.body} strokeWidth="6" strokeLinecap="round">
        <line x1="26" y1="46" x2="20" y2="64" className={running ? "horse-leg-a" : ""} />
        <line x1="34" y1="47" x2="38" y2="64" className={running ? "horse-leg-b" : ""} />
        <line x1="62" y1="47" x2="56" y2="64" className={running ? "horse-leg-b" : ""} />
        <line x1="70" y1="46" x2="76" y2="64" className={running ? "horse-leg-a" : ""} />
      </g>
      <g fill="#5B4632">
        <circle cx="20" cy="65" r="3.4" /><circle cx="38" cy="65" r="3.4" />
        <circle cx="56" cy="65" r="3.4" /><circle cx="76" cy="65" r="3.4" />
      </g>
      {/* body */}
      <ellipse cx="46" cy="36" rx="30" ry="15" fill={horse.body} stroke="rgba(0,0,0,0.14)" strokeWidth="1.6" />
      {/* neck + head */}
      <path d="M66 30 L80 12 L90 16 L78 36 Z" fill={horse.body} stroke="rgba(0,0,0,0.14)" strokeWidth="1.6" strokeLinejoin="round" />
      <ellipse cx="86" cy="15" rx="10" ry="7" transform="rotate(24 86 15)" fill={horse.body} stroke="rgba(0,0,0,0.14)" strokeWidth="1.6" />
      <path d="M76 6 L80 0 L83 7 Z" fill={horse.body} stroke="rgba(0,0,0,0.14)" strokeWidth="1.4" strokeLinejoin="round" />
      {/* mane */}
      <path d="M64 28 L78 8 Q72 6 68 12 Q60 22 60 30 Z" fill={horse.mane} />
      {/* eye + nostril + smile */}
      <circle cx="84" cy="13" r="1.9" fill="#24313B" />
      <circle cx="92" cy="19" r="1.4" fill="#24313B" opacity="0.7" />
      <path d="M88 23 Q91 24 93 22" stroke="#24313B" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <circle cx="80" cy="19" r="3" fill="#FFC9A3" opacity="0.85" />
      {/* saddle */}
      <path d="M36 24 Q46 19 56 24 L54 34 Q46 30 38 34 Z" fill={horse.saddle} stroke="rgba(0,0,0,0.16)" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="46" cy="27" r="3" fill="#FFD66E" stroke="#E9B949" strokeWidth="1.2" />
    </svg>
  );
}

export function HorseRaceGame() {
  const { locale } = useLocale();
  const t = T[locale];
  const [player, setPlayer] = useState(0);
  const [phase, setPhase] = useState<Phase>("pick");
  const [count, setCount] = useState(3);
  const [pos, setPos] = useState<number[]>([0, 0, 0, 0]);
  const [placement, setPlacement] = useState<number | null>(null);

  const posRef = useRef<number[]>([0, 0, 0, 0]);
  const finishRef = useRef<number[]>([]);
  const speedsRef = useRef<number[]>([8, 8, 8, 8]);
  const playerRef = useRef(0);
  playerRef.current = player;
  const timers = useRef<number[]>([]);
  const interval = useRef<number | null>(null);

  const clearAll = () => {
    timers.current.forEach((x) => window.clearTimeout(x));
    timers.current = [];
    if (interval.current !== null) {
      window.clearInterval(interval.current);
      interval.current = null;
    }
  };
  useEffect(() => clearAll, []);

  const endRace = (place: number) => {
    clearAll();
    setPlacement(place);
    setPhase("finished");
    if (place === 1) {
      confetti({
        particleCount: 110,
        spread: 80,
        origin: { y: 0.55 },
        colors: ["#2FA8C9", "#35B8A8", "#FFC94D", "#FFD66E", "#ffffff"],
      });
    }
  };

  const checkFinish = () => {
    const p = playerRef.current;
    const order = finishRef.current;
    if (order.includes(p)) {
      endRace(order.indexOf(p) + 1);
    } else if (order.length >= 3) {
      endRace(4);
    }
  };

  const startRace = () => {
    clearAll();
    posRef.current = [0, 0, 0, 0];
    finishRef.current = [];
    speedsRef.current = HORSES.map(() => 7.4 + Math.random() * 1.5);
    setPos([0, 0, 0, 0]);
    setPlacement(null);
    setPhase("countdown");
    setCount(3);
    [2, 1, 0].forEach((n, i) => {
      timers.current.push(window.setTimeout(() => setCount(n), 700 * (i + 1)));
    });
    timers.current.push(
      window.setTimeout(() => {
        setPhase("racing");
        let tick = 0;
        interval.current = window.setInterval(() => {
          tick += 1;
          const p = playerRef.current;
          const next = [...posRef.current];
          HORSES.forEach((_, i) => {
            if (i === p || next[i] >= 100) return;
            let v = speedsRef.current[i] * (1 + 0.14 * Math.sin(tick / 6 + i * 2.1));
            const gap = next[i] - next[p];
            if (gap > 16) v *= 0.8;
            else if (gap < -16) v *= 1.2;
            next[i] = Math.min(100, next[i] + v / 10);
            if (next[i] >= 100 && !finishRef.current.includes(i)) finishRef.current.push(i);
          });
          posRef.current = next;
          setPos(next);
          checkFinish();
        }, 100);
      }, 700 * 4),
    );
  };

  const gallop = () => {
    if (phase !== "racing") return;
    const p = playerRef.current;
    if (posRef.current[p] >= 100) return;
    const next = [...posRef.current];
    next[p] = Math.min(100, next[p] + 1.7);
    if (next[p] >= 100 && !finishRef.current.includes(p)) finishRef.current.push(p);
    posRef.current = next;
    setPos(next);
    checkFinish();
  };

  const reset = () => {
    clearAll();
    posRef.current = [0, 0, 0, 0];
    finishRef.current = [];
    setPos([0, 0, 0, 0]);
    setPlacement(null);
    setPhase("pick");
  };

  return (
    <div className="flex flex-col gap-4">
      <style>{`
        @keyframes horse-bob { 0%,100%{transform:translateY(0) rotate(-1.5deg)} 50%{transform:translateY(-5px) rotate(1.5deg)} }
        .horse-bob { animation: horse-bob .34s ease-in-out infinite; }
        @keyframes horse-leg-a { 0%,100%{transform:rotate(9deg)} 50%{transform:rotate(-11deg)} }
        @keyframes horse-leg-b { 0%,100%{transform:rotate(-11deg)} 50%{transform:rotate(9deg)} }
        .horse-leg-a { transform-origin: 28px 46px; animation: horse-leg-a .34s ease-in-out infinite; }
        .horse-leg-b { transform-origin: 64px 46px; animation: horse-leg-b .34s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .horse-bob, .horse-leg-a, .horse-leg-b { animation: none; }
        }
      `}</style>
      <GameGuide
        gameId="balap-kuda"
        title={{ id: "Balap Kuda", en: "Horse Race", ja: "馬レース" }}
        steps={[
          { icon: "🐴", text: { id: "Pilih warna kudamu", en: "Pick your horse colour", ja: "馬の色を選ぼう" } },
          { icon: "👆", text: { id: "Ketuk tombol LARI berulang-ulang", en: "Tap the GALLOP button again and again", ja: "ボタンを何度もタップしよう" } },
          { icon: "🏁", text: { id: "Capai garis finis paling dulu!", en: "Reach the finish line first!", ja: "いちばん先にゴールしよう！" } },
        ]}
      />
      <section className="card-cloud flex items-center gap-3 p-4">
        <span className="floaty shrink-0">
          <CloudPuppy size={64} />
        </span>
        <div>
          <h1 className="text-2xl font-extrabold text-sky-700">{t.title}</h1>
          <p className="text-base font-semibold text-sky-900/70">{t.subtitle}</p>
        </div>
      </section>

      {/* Track */}
      <section className="card-cloud overflow-hidden p-0">
        <div className="relative bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-100 px-2 pb-2 pt-3">
          <div className="pointer-events-none absolute right-4 top-2 text-3xl" aria-hidden="true">☀️</div>
          <div className="pointer-events-none absolute left-5 top-2 text-2xl opacity-90" aria-hidden="true">☁️</div>
          {/* hijaiyah fence banners */}
          <div className="mb-1 flex justify-between px-3 text-xl font-bold text-teal-700/70" aria-hidden="true">
            {LETTERS.map((l) => (
              <span key={l} style={{ fontFamily: "var(--font-amiri), serif" }}>{l}</span>
            ))}
          </div>
          <div className="relative">
            {/* finish line */}
            <div
              className="absolute bottom-0 top-0 w-4 rounded"
              style={{
                right: "4%",
                backgroundImage:
                  "repeating-conic-gradient(#24313B 0% 25%, #ffffff 0% 50%)",
                backgroundSize: "12px 12px",
                opacity: 0.9,
              }}
              aria-hidden="true"
            />
            <div className="absolute -top-1 text-2xl" style={{ right: "2%" }} aria-hidden="true">🏁</div>
            {HORSES.map((horse, i) => (
              <div
                key={horse.id}
                className={`relative h-[74px] border-b-2 border-dashed border-white/80 ${i % 2 === 0 ? "bg-emerald-300/45" : "bg-emerald-400/35"} ${i === 0 ? "rounded-t-2xl" : ""} ${i === 3 ? "rounded-b-2xl border-b-0" : ""}`}
              >
                <div
                  className="absolute bottom-0 w-[76px] transition-[left] duration-100 ease-linear"
                  style={{ left: `calc(${pos[i] * 0.84}% + 2px)` }}
                >
                  {i === player && (
                    <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-amber-400 px-2 py-0.5 text-xs font-extrabold text-amber-900 shadow ring-2 ring-white">
                      ⭐ {t.you}
                    </span>
                  )}
                  <HorseArt horse={horse} running={phase === "racing" && pos[i] < 100} />
                </div>
              </div>
            ))}
          </div>
          {phase === "countdown" && (
            <div className="absolute inset-0 grid place-items-center bg-sky-900/25" aria-live="polite">
              <span className="rounded-full bg-white px-8 py-4 text-5xl font-extrabold text-sky-700 shadow-lg ring-4 ring-amber-300">
                {count > 0 ? count : t.go}
              </span>
            </div>
          )}
        </div>
      </section>

      {phase === "finished" && placement !== null && (
        <p className="rounded-3xl bg-amber-100 px-5 py-4 text-center text-xl font-extrabold text-amber-800 ring-2 ring-amber-200" aria-live="polite">
          {t.placement(placement)}
        </p>
      )}

      {/* Pick horse */}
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
                  <HorseArt horse={horse} running={false} />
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
      {phase === "countdown" && (
        <p className="text-center text-lg font-extrabold text-sky-700" aria-live="polite">{t.ready}</p>
      )}
      {phase === "racing" && (
        <>
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              gallop();
            }}
            className="btn-candy btn-candy-pink min-h-24 w-full touch-manipulation select-none text-2xl"
          >
            {t.gallop}
          </button>
          <p className="text-center text-base font-bold text-sky-700">{t.tapHint}</p>
        </>
      )}
      {phase === "finished" && (
        <button type="button" className="btn-candy btn-candy-pink mx-auto min-h-14 touch-manipulation select-none px-10 text-lg" onClick={reset}>
          {t.playAgain}
        </button>
      )}
    </div>
  );
}
