"use client";

import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { CloudPuppy } from "@/components/CloudPuppy";
import { EarnSheet, TokenBar } from "@/components/EarnSheet";
import { GameGuide } from "@/components/GameGuide";
import { SurahGate } from "@/components/SurahGate";
import { useLocale } from "@/components/LocaleProvider";

const T = {
  id: {
    title: "🏹 Memanah",
    subtitle: "Jawab soal untuk dapat panah, lalu bidik tepat ke tengah sasaran!",
    tokenUnit: "Panah",
    earnLabel: "⭐ Dapat Panah",
    rewardLabel: "+3 Panah",
    shoot: "🏹 TEMBAK!",
    score: (n: number) => `Skor: ${n}`,
    best: (n: number) => `Terbaik: ${n}`,
    reset: "🔄 Ulangi",
    noArrows: "Panahmu habis! Jawab soal untuk dapat +3 panah lagi ya.",
    aimHint: "Tanda bidik bergerak naik-turun. Tekan TEMBAK saat tepat di tengah!",
    bullseye: "🎯 Tepat sasaran! +10",
    inner: "Hebat! Kena lingkaran dalam +5",
    outer: "Kena sasaran! +2",
    miss: "Yah, meleset. Coba lagi ya!",
    sceneLabel: "Lapangan memanah dengan busur dan sasaran lingkaran",
  },
  en: {
    title: "🏹 Archery",
    subtitle: "Answer a question to get arrows, then aim right at the middle of the target!",
    tokenUnit: "Arrows",
    earnLabel: "⭐ Get Arrows",
    rewardLabel: "+3 Arrows",
    shoot: "🏹 SHOOT!",
    score: (n: number) => `Score: ${n}`,
    best: (n: number) => `Best: ${n}`,
    reset: "🔄 Restart",
    noArrows: "You're out of arrows! Answer a question to get +3 more.",
    aimHint: "The aim marker moves up and down. Press SHOOT when it's right in the middle!",
    bullseye: "🎯 Bullseye! +10",
    inner: "Great! Inner ring +5",
    outer: "You hit the target! +2",
    miss: "Oh, a miss. Try again!",
    sceneLabel: "Archery field with a bow and a round target",
  },
  ja: {
    title: "🏹 アーチェリー",
    subtitle: "もんだいに答えて矢をもらって、まとのまんなかをねらおう！",
    tokenUnit: "矢",
    earnLabel: "⭐ 矢をもらう",
    rewardLabel: "+3 矢",
    shoot: "🏹 うて！",
    score: (n: number) => `スコア：${n}`,
    best: (n: number) => `ベスト：${n}`,
    reset: "🔄 やりなおす",
    noArrows: "矢がなくなったよ！もんだいに答えて+3矢もらおう。",
    aimHint: "ねらいのマークが上下にうごくよ。まんなかに来たら「うて！」をおそう！",
    bullseye: "🎯 まんなかに命中！+10",
    inner: "すごい！内側の輪に命中 +5",
    outer: "まに当たった！+2",
    miss: "あれ、外れちゃった。もう一度がんばろう！",
    sceneLabel: "弓と丸いまとのあるアーチェリー場",
  },
} as const;

const KEY = "belajarngaji:archery-best";
const CX = 520; // target centre x
const CY = 150; // target centre y
const R_OUT = 78;
const AIM_RANGE = 98;
const BOW_X = 108;
const BOW_Y = 168;
const BASE_SPEED = 1.7; // rad/s
const MAX_SPEED = 3.4;

interface Stuck {
  y: number;
  score: number;
}

export function ArcheryGame() {
  const { locale } = useLocale();
  const t = T[locale];
  const [arrows, setArrows] = useState(0);
  const [earnOpen, setEarnOpen] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState<number | null>(null);
  const [aimY, setAimY] = useState(CY);
  const [flying, setFlying] = useState<{ y: number; p: number } | null>(null);
  const [stuck, setStuck] = useState<Stuck[]>([]);
  const [popup, setPopup] = useState<string | null>(null);
  const [speed, setSpeed] = useState(BASE_SPEED);
  const phaseRef = useRef(0);
  const lastRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setBest(Number(raw) || null);
    } catch { /* ignore */ }
  }, []);

  const aiming = arrows > 0 && !flying && !earnOpen;

  useEffect(() => {
    if (!aiming) {
      lastRef.current = null;
      return;
    }
    let raf = 0;
    const tick = (now: number) => {
      if (lastRef.current !== null) {
        phaseRef.current += ((now - lastRef.current) / 1000) * speed;
        setAimY(CY + Math.sin(phaseRef.current) * AIM_RANGE);
      }
      lastRef.current = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [aiming, speed]);

  const shoot = () => {
    if (arrows <= 0 || flying) return;
    const y = aimY;
    setArrows((v) => v - 1);
    setPopup(null);
    const start = performance.now();
    const dur = 450;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      setFlying({ y, p });
      if (p < 1) {
        requestAnimationFrame(step);
        return;
      }
      setFlying(null);
      const d = Math.abs(y - CY);
      const pts = d <= 20 ? 10 : d <= 45 ? 5 : d <= R_OUT ? 2 : 0;
      setStuck((v) => [...v.slice(-11), { y, score: pts }]);
      setPopup(pts === 10 ? t.bullseye : pts === 5 ? t.inner : pts === 2 ? t.outer : t.miss);
      if (pts === 10) {
        confetti({ particleCount: 130, spread: 85, origin: { x: 0.8, y: 0.4 }, colors: ["#2FA8C9", "#3EC6A7", "#FFC94D", "#ffffff"] });
        setSpeed((v) => Math.min(MAX_SPEED, v + 0.25));
      }
      setScore((v) => {
        const ns = v + pts;
        setBest((b) => {
          if (b === null || ns > b) {
            try { window.localStorage.setItem(KEY, String(ns)); } catch { /* ignore */ }
            return ns;
          }
          return b;
        });
        return ns;
      });
    };
    requestAnimationFrame(step);
  };

  const earn = () => {
    setArrows((v) => {
      if (v === 0) setStuck([]);
      return v + 3;
    });
    setPopup(null);
  };

  const reset = () => {
    setScore(0);
    setArrows(0);
    setStuck([]);
    setPopup(null);
    setSpeed(BASE_SPEED);
    setFlying(null);
  };

  const angle = Math.atan2(aimY - BOW_Y, CX - BOW_X);
  const flyX = flying ? BOW_X + 34 + (CX - 46 - (BOW_X + 34)) * flying.p : 0;
  const flyY = flying ? BOW_Y + (flying.y - BOW_Y) * flying.p - Math.sin(flying.p * Math.PI) * 16 : 0;
  const flyAngle = flying ? Math.atan2(flying.y - BOW_Y, CX - BOW_X) : 0;

  const arrowShape = (x: number, y: number, a: number, len = 52) => (
    <g transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI})`}>
      <line x1={-len} y1={0} x2={0} y2={0} stroke="#8A5A33" strokeWidth="4" strokeLinecap="round" />
      <path d="M0,0 L-11,-5 L-8,0 L-11,5 Z" fill="#5B6B7A" />
      <path d={`M${-len},0 l-12,-8 l3,8 l-3,8 Z`} fill="#FF7A7A" />
      <path d={`M${-len + 9},0 l-10,-7 l2,7 l-2,7 Z`} fill="#35B8A8" />
    </g>
  );

  return (
    <div className="flex flex-col gap-4">
      <GameGuide
        gameId="memanah"
        title={{ id: "Memanah", en: "Archery", ja: "アーチェリー" }}
        steps={[
          { icon: "⭐", text: { id: "Jawab soal untuk dapat +3 panah", en: "Answer a question to get +3 arrows", ja: "もんだいに答えて+3矢もらおう" } },
          { icon: "🎯", text: { id: "Tanda bidik bergerak naik-turun di sasaran", en: "The aim marker moves up and down on the target", ja: "ねらいのマークがまとの上で上下にうごくよ" } },
          { icon: "🏹", text: { id: "Tekan TEMBAK saat bidik tepat di tengah untuk +10!", en: "Press SHOOT when the aim is right in the middle for +10!", ja: "ねらいがまんなかに来たら「うて！」で+10！" } },
        ]}
      />
      <SurahGate gameId="memanah" />
      <section className="card-cloud flex items-center gap-3 p-4">
        <span className="floaty shrink-0"><CloudPuppy size={64} /></span>
        <div>
          <h1 className="text-2xl font-extrabold text-sky-700">{t.title}</h1>
          <p className="text-base font-semibold text-sky-900/70">{t.subtitle}</p>
        </div>
      </section>

      <TokenBar balance={arrows} unit={t.tokenUnit} earnLabel={t.earnLabel} onEarnClick={() => setEarnOpen(true)} />
      <div className="flex flex-wrap items-center gap-2">
        <span className="chip-token">{t.score(score)}</span>
        {best !== null && <span className="chip-token">🏆 {t.best(best)}</span>}
        <button type="button" onClick={reset} className="btn-candy btn-candy-white ml-auto min-h-12 touch-manipulation px-5 select-none">
          {t.reset}
        </button>
      </div>

      <section className="card-cloud overflow-hidden p-2 sm:p-3">
        <svg viewBox="0 0 640 360" className="block h-auto w-full rounded-3xl" role="img" aria-label={t.sceneLabel}>
          <defs>
            <linearGradient id="arch-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#EFFAF7" />
            </linearGradient>
          </defs>
          <rect width="640" height="360" fill="url(#arch-sky)" />
          <circle cx="70" cy="52" r="26" fill="#FFD66E" stroke="#F5B81E" strokeWidth="3" />
          <g fill="#ffffff" opacity="0.95">
            <ellipse cx="250" cy="48" rx="42" ry="16" />
            <ellipse cx="282" cy="40" rx="30" ry="14" />
            <ellipse cx="470" cy="36" rx="36" ry="13" />
          </g>
          <path d="M0,292 Q160,268 330,288 T640,282 V360 H0 Z" fill="#86EFAC" />
          <path d="M0,322 Q220,304 640,318 V360 H0 Z" fill="#4ADE80" />
          {/* target stand */}
          <path d={`M${CX - 34},${CY + 58} L${CX - 52},306 M${CX + 34},${CY + 58} L${CX + 52},306 M${CX},${CY + 66} L${CX},306`} stroke="#8A5A33" strokeWidth="9" strokeLinecap="round" />
          {/* target rings */}
          <circle cx={CX} cy={CY} r={R_OUT} fill="#ffffff" stroke="#CBD5E1" strokeWidth="3" />
          <circle cx={CX} cy={CY} r="58" fill="#35B8A8" />
          <circle cx={CX} cy={CY} r="40" fill="#FF7A7A" />
          <circle cx={CX} cy={CY} r="20" fill="#FFC94D" stroke="#E9B949" strokeWidth="2" />
          <circle cx={CX} cy={CY} r="5" fill="#E9B949" />
          {/* stuck arrows */}
          {stuck.map((s, i) => (
            <g key={i}>{arrowShape(CX - 2, s.y, 0, 46)}</g>
          ))}
          {/* aim marker */}
          {aiming && (
            <g>
              <line x1={BOW_X + 40} y1={BOW_Y} x2={CX} y2={aimY} stroke="#17708C" strokeWidth="2.5" strokeDasharray="7 8" opacity="0.55" />
              <circle cx={CX} cy={aimY} r="15" fill="none" stroke="#17708C" strokeWidth="4" />
              <circle cx={CX} cy={aimY} r="3.5" fill="#17708C" />
            </g>
          )}
          {/* bow */}
          <g>
            <path d={`M${BOW_X},${BOW_Y - 78} Q${BOW_X + 42},${BOW_Y} ${BOW_X},${BOW_Y + 78}`} fill="none" stroke="#8A5A33" strokeWidth="9" strokeLinecap="round" />
            <path d={`M${BOW_X},${BOW_Y - 78} L${BOW_X - 8},${BOW_Y} L${BOW_X},${BOW_Y + 78}`} fill="none" stroke="#E7D29A" strokeWidth="3" />
            <rect x={BOW_X + 12} y={BOW_Y - 13} width="13" height="26" rx="6" fill="#6E4525" transform={`rotate(8 ${BOW_X + 18} ${BOW_Y})`} />
          </g>
          {aiming && arrowShape(BOW_X + 44, BOW_Y + Math.tan(angle) * 36, angle, 62)}
          {flying && arrowShape(flyX + 40, flyY, flyAngle, 54)}
        </svg>
        <p className="px-2 pt-2 pb-1 text-center text-base font-bold text-sky-800" aria-live="polite">
          {popup ?? (arrows > 0 ? t.aimHint : t.noArrows)}
        </p>
      </section>

      <button
        type="button"
        onClick={shoot}
        disabled={arrows <= 0 || !!flying}
        className="btn-candy min-h-16 touch-manipulation text-2xl select-none disabled:opacity-40"
      >
        {t.shoot}
      </button>

      <EarnSheet open={earnOpen} rewardLabel={t.rewardLabel} onEarn={earn} onClose={() => setEarnOpen(false)} />
    </div>
  );
}
