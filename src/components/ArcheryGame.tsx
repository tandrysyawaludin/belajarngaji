"use client";

import { useEffect, useRef, useState } from "react";
import { fireConfetti } from "@/lib/confetti";
import { CloudPuppy } from "@/components/CloudPuppy";
import { EarnSheet, TokenBar } from "@/components/EarnSheet";
import { GameGuide } from "@/components/GameGuide";
import { SpinWheel } from "@/components/SpinWheel";
import { SurahGate } from "@/components/SurahGate";
import { useLocale } from "@/components/LocaleProvider";
import type { Locale } from "@/data/prophets";

type TargetId = "near" | "far" | "gold" | "balloon" | "apple" | "moving";
type Phase = "needArrows" | "needSpin" | "aiming" | "flying";

interface TargetDef {
  id: TargetId;
  icon: string;
  color: string;
  /** short label that fits on the wheel */
  wheel: Record<Locale, string>;
  name: Record<Locale, string>;
  announce: Record<Locale, string>;
  scale: number;
  mult: number;
  flat: number; // >0 = flat points for a hit (balloon/apple)
}

const TARGETS: TargetDef[] = [
  {
    id: "near", icon: "🎯", color: "#35B8A8", scale: 1.15, mult: 1, flat: 0,
    wheel: { id: "Dekat", en: "Near", ja: "近い的" },
    name: { id: "Target Dekat", en: "Near Target", ja: "近い的" },
    announce: { id: "🎯 Target Dekat! Sasaran besar, skor biasa.", en: "🎯 Near Target! Big target, normal score.", ja: "🎯 近い的！大きい的、ふつうのスコア。" },
  },
  {
    id: "far", icon: "🏹", color: "#2FA8C9", scale: 0.62, mult: 2, flat: 0,
    wheel: { id: "Jauh", en: "Far", ja: "遠い的" },
    name: { id: "Target Jauh", en: "Far Target", ja: "遠い的" },
    announce: { id: "🏹 Target Jauh! Sasaran kecil, skor ×2!", en: "🏹 Far Target! Small target, score ×2!", ja: "🏹 遠い的！小さい的、スコア×2！" },
  },
  {
    id: "gold", icon: "⭐", color: "#FFC94D", scale: 1, mult: 3, flat: 0,
    wheel: { id: "Emas", en: "Golden", ja: "金の的" },
    name: { id: "Target Emas", en: "Golden Target", ja: "金の的" },
    announce: { id: "⭐ Target Emas! Skor ×3, ayo bidik tengahnya!", en: "⭐ Golden Target! Score ×3, aim for the middle!", ja: "⭐ 金の的！スコア×3、まんなかをねらおう！" },
  },
  {
    id: "balloon", icon: "🎈", color: "#FF7A7A", scale: 1, mult: 1, flat: 15,
    wheel: { id: "Balon", en: "Balloon", ja: "風船" },
    name: { id: "Balon", en: "Balloon", ja: "風船" },
    announce: { id: "🎈 Balon! Pecahkan balonnya untuk +15!", en: "🎈 Balloon! Pop it for +15!", ja: "🎈 風船！割ったら+15！" },
  },
  {
    id: "apple", icon: "🍎", color: "#E7548F", scale: 1, mult: 1, flat: 20,
    wheel: { id: "Apel", en: "Apple", ja: "りんご" },
    name: { id: "Apel", en: "Apple", ja: "りんご" },
    announce: { id: "🍎 Apel! Kena apelnya untuk +20!", en: "🍎 Apple! Hit the apple for +20!", ja: "🍎 りんご！当てたら+20！" },
  },
  {
    id: "moving", icon: "🌀", color: "#7C6BD9", scale: 1, mult: 2, flat: 0,
    wheel: { id: "Bergerak", en: "Moving", ja: "動く的" },
    name: { id: "Target Bergerak", en: "Moving Target", ja: "動く的" },
    announce: { id: "🌀 Target Bergerak! Sasarannya naik-turun, skor ×2!", en: "🌀 Moving Target! It bobs up and down, score ×2!", ja: "🌀 動く的！的が上下にうごくよ、スコア×2！" },
  },
];

const T = {
  id: {
    title: "🏹 Memanah",
    subtitle: "Jawab soal untuk dapat panah, putar roda untuk dapat sasaran, lalu tembak!",
    tokenUnit: "Panah",
    earnLabel: "⭐ Dapat Panah",
    rewardLabel: "+3 Panah",
    shoot: "🏹 TEMBAK!",
    score: (n: number) => `Skor: ${n}`,
    best: (n: number) => `Terbaik: ${n}`,
    reset: "🔄 Ulangi",
    noArrows: "Panahmu habis! Jawab soal untuk dapat +3 panah lagi ya.",
    spinHint: "Putar rodanya untuk menentukan sasaranmu!",
    spinButton: "🎡 Putar Roda!",
    spinning: "🎡 Rodanya berputar…",
    aimHint: "Tanda bidik bergerak naik-turun. Tekan TEMBAK saat tepat di tengah!",
    bullseye: (n: number) => `🎯 Tepat sasaran! +${n}`,
    inner: (n: number) => `Hebat! Kena lingkaran dalam +${n}`,
    outer: (n: number) => `Kena sasaran! +${n}`,
    balloonPop: "🎈 Balonnya pecah! +15",
    appleHit: "🍎 Kena apelnya! +20",
    miss: "Yah, meleset. Coba lagi ya!",
    sceneLabel: "Lapangan memanah dengan busur dan sasaran",
  },
  en: {
    title: "🏹 Archery",
    subtitle: "Answer a question to get arrows, spin the wheel for your target, then shoot!",
    tokenUnit: "Arrows",
    earnLabel: "⭐ Get Arrows",
    rewardLabel: "+3 Arrows",
    shoot: "🏹 SHOOT!",
    score: (n: number) => `Score: ${n}`,
    best: (n: number) => `Best: ${n}`,
    reset: "🔄 Restart",
    noArrows: "You're out of arrows! Answer a question to get +3 more.",
    spinHint: "Spin the wheel to decide your target!",
    spinButton: "🎡 Spin the Wheel!",
    spinning: "🎡 The wheel is spinning…",
    aimHint: "The aim marker moves up and down. Press SHOOT when it's right in the middle!",
    bullseye: (n: number) => `🎯 Bullseye! +${n}`,
    inner: (n: number) => `Great! Inner ring +${n}`,
    outer: (n: number) => `You hit the target! +${n}`,
    balloonPop: "🎈 You popped the balloon! +15",
    appleHit: "🍎 You hit the apple! +20",
    miss: "Oh, a miss. Try again!",
    sceneLabel: "Archery field with a bow and a target",
  },
  ja: {
    title: "🏹 アーチェリー",
    subtitle: "もんだいに答えて矢をもらって、ルーレットを回して的を決めて、うとう！",
    tokenUnit: "矢",
    earnLabel: "⭐ 矢をもらう",
    rewardLabel: "+3 矢",
    shoot: "🏹 うて！",
    score: (n: number) => `スコア：${n}`,
    best: (n: number) => `ベスト：${n}`,
    reset: "🔄 やりなおす",
    noArrows: "矢がなくなったよ！もんだいに答えて+3矢もらおう。",
    spinHint: "ルーレットを回して的を決めよう！",
    spinButton: "🎡 ルーレットを回す！",
    spinning: "🎡 ルーレットが回っているよ…",
    aimHint: "ねらいのマークが上下にうごくよ。まんなかに来たら「うて！」をおそう！",
    bullseye: (n: number) => `🎯 まんなかに命中！+${n}`,
    inner: (n: number) => `すごい！内側の輪に命中 +${n}`,
    outer: (n: number) => `まに当たった！+${n}`,
    balloonPop: "🎈 風船が割れた！+15",
    appleHit: "🍎 りんごに命中！+20",
    miss: "あれ、外れちゃった。もう一度がんばろう！",
    sceneLabel: "弓と的のあるアーチェリー場",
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
const CONFETTI_COLORS = ["#2FA8C9", "#3EC6A7", "#FFC94D", "#ffffff"];

export function ArcheryGame() {
  const { locale } = useLocale();
  const loc = locale as Locale;
  const t = T[loc];
  const [phase, setPhase] = useState<Phase>("needArrows");
  const [target, setTarget] = useState<TargetDef | null>(null);
  const [arrows, setArrows] = useState(0);
  const [earnOpen, setEarnOpen] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState<number | null>(null);
  const [aimY, setAimY] = useState(CY);
  const [targetDy, setTargetDy] = useState(0);
  const [flying, setFlying] = useState<{ y: number; p: number } | null>(null);
  const [stuckY, setStuckY] = useState<number | null>(null);
  const [popped, setPopped] = useState(false);
  const [popup, setPopup] = useState<string | null>(null);
  const [speed, setSpeed] = useState(BASE_SPEED);
  const phaseRef = useRef(0);
  const moveRef = useRef(0);
  const lastRef = useRef<number | null>(null);
  const flyRafRef = useRef(0);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setBest(Number(raw) || null);
    } catch { /* ignore */ }
  }, []);

  useEffect(() => () => cancelAnimationFrame(flyRafRef.current), []);

  const aiming = phase === "aiming" && !earnOpen;

  useEffect(() => {
    if (!aiming) {
      lastRef.current = null;
      return;
    }
    let raf = 0;
    const tick = (now: number) => {
      if (lastRef.current !== null) {
        const dt = (now - lastRef.current) / 1000;
        phaseRef.current += dt * speed;
        setAimY(CY + Math.sin(phaseRef.current) * AIM_RANGE);
        if (target?.id === "moving") {
          moveRef.current += dt * 1.5;
          setTargetDy(Math.sin(moveRef.current) * 46);
        }
      }
      lastRef.current = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [aiming, speed, target]);

  const addScore = (pts: number) => {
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

  const shoot = () => {
    if (phase !== "aiming" || !target || arrows <= 0) return;
    const y = aimY;
    const centreY = CY + (target.id === "moving" ? targetDy : 0);
    const remaining = arrows - 1;
    setArrows(remaining);
    setPhase("flying");
    setPopup(null);
    const start = performance.now();
    const dur = 450;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      setFlying({ y, p });
      if (p < 1) {
        flyRafRef.current = requestAnimationFrame(step);
        return;
      }
      setFlying(null);
      const d = Math.abs(y - centreY);
      let pts = 0;
      let message: string;
      if (target.flat > 0) {
        const radius = target.id === "balloon" ? 38 : 27;
        const hit = d <= radius;
        pts = hit ? target.flat : 0;
        message = hit ? (target.id === "balloon" ? t.balloonPop : t.appleHit) : t.miss;
        if (hit && target.id === "balloon") setPopped(true);
        if (hit) fireConfetti({ particleCount: 120, spread: 85, origin: { x: 0.8, y: 0.4 }, colors: CONFETTI_COLORS });
      } else {
        const s = target.scale;
        const base = d <= 20 * s ? 10 : d <= 45 * s ? 5 : d <= R_OUT * s ? 2 : 0;
        pts = base * target.mult;
        message = base === 10 ? t.bullseye(pts) : base === 5 ? t.inner(pts) : base === 2 ? t.outer(pts) : t.miss;
        if (base === 10) setSpeed((v) => Math.min(MAX_SPEED, v + 0.25));
        if (base === 10 || (target.id === "gold" && base > 0)) {
          fireConfetti({ particleCount: 130, spread: 85, origin: { x: 0.8, y: 0.4 }, colors: CONFETTI_COLORS });
        }
      }
      if (pts > 0) setStuckY(y);
      setPopup(message);
      if (pts > 0) addScore(pts);
      setPhase(remaining > 0 ? "needSpin" : "needArrows");
    };
    flyRafRef.current = requestAnimationFrame(step);
  };

  const earn = () => {
    setArrows((v) => v + 3);
    setPopup(null);
    if (phase === "needArrows") setPhase("needSpin");
  };

  const onSpinResult = (index: number) => {
    const def = TARGETS[index];
    setTarget(def);
    setStuckY(null);
    setPopped(false);
    setTargetDy(0);
    moveRef.current = 0;
    setPopup(def.announce[loc]);
    setPhase("aiming");
  };

  const reset = () => {
    cancelAnimationFrame(flyRafRef.current);
    setPhase("needArrows");
    setTarget(null);
    setScore(0);
    setArrows(0);
    setStuckY(null);
    setPopped(false);
    setTargetDy(0);
    setPopup(null);
    setSpeed(BASE_SPEED);
    setFlying(null);
  };

  const angle = Math.atan2(aimY - BOW_Y, CX - BOW_X);
  const flyX = flying ? BOW_X + 34 + (CX - 46 - (BOW_X + 34)) * flying.p : 0;
  const flyY = flying ? BOW_Y + (flying.y - BOW_Y) * flying.p - Math.sin(flying.p * Math.PI) * 16 : 0;
  const flyAngle = flying ? Math.atan2(flying.y - BOW_Y, CX - BOW_X) : 0;
  const dy = target?.id === "moving" ? targetDy : 0;
  const s = target?.scale ?? 1;

  const arrowShape = (x: number, y: number, a: number, len = 52) => (
    <g transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI})`}>
      <line x1={-len} y1={0} x2={0} y2={0} stroke="#8A5A33" strokeWidth="4" strokeLinecap="round" />
      <path d="M0,0 L-11,-5 L-8,0 L-11,5 Z" fill="#5B6B7A" />
      <path d={`M${-len},0 l-12,-8 l3,8 l-3,8 Z`} fill="#FF7A7A" />
      <path d={`M${-len + 9},0 l-10,-7 l2,7 l-2,7 Z`} fill="#35B8A8" />
    </g>
  );

  const ringTarget = (gold: boolean) => (
    <g transform={`translate(${CX} ${CY + dy}) scale(${s}) translate(${-CX} ${-CY})`}>
      <circle cx={CX} cy={CY} r={R_OUT} fill={gold ? "#FFF3C4" : "#ffffff"} stroke={gold ? "#E9B949" : "#CBD5E1"} strokeWidth="3" />
      <circle cx={CX} cy={CY} r="58" fill={gold ? "#FFC94D" : "#35B8A8"} />
      <circle cx={CX} cy={CY} r="40" fill={gold ? "#F5B81E" : "#FF7A7A"} />
      <circle cx={CX} cy={CY} r="20" fill={gold ? "#FFE082" : "#FFC94D"} stroke="#E9B949" strokeWidth="2" />
      <circle cx={CX} cy={CY} r="5" fill={gold ? "#B8860B" : "#E9B949"} />
    </g>
  );

  const targetArt = () => {
    if (!target) return ringTarget(false);
    switch (target.id) {
      case "balloon":
        return popped ? (
          <g stroke="#FF7A7A" strokeWidth="5" strokeLinecap="round">
            {[-50, -25, 0, 25, 50].map((a) => (
              <line key={a} x1={CX} y1={CY} x2={CX + 46 * Math.sin((a * Math.PI) / 180)} y2={CY - 46 * Math.cos((a * Math.PI) / 180)} />
            ))}
            <path d={`M${CX},${CY + 10} q10,60 -6,120`} fill="none" stroke="#94A3B8" strokeWidth="3" />
          </g>
        ) : (
          <g>
            <path d={`M${CX},${CY + 46} q12,70 -4,128`} fill="none" stroke="#94A3B8" strokeWidth="3" />
            <ellipse cx={CX} cy={CY} rx="36" ry="44" fill="#FF7A7A" stroke="#E7548F" strokeWidth="3" />
            <ellipse cx={CX - 13} cy={CY - 16} rx="10" ry="16" fill="#ffffff" opacity="0.55" />
            <path d={`M${CX - 6},${CY + 43} h12 l-6,10 Z`} fill="#E7548F" />
          </g>
        );
      case "apple":
        return (
          <g>
            <rect x={CX - 30} y={CY + 30} width="60" height="12" rx="5" fill="#8A5A33" />
            <path d={`M${CX - 22},${CY + 42} L${CX - 34},306 M${CX + 22},${CY + 42} L${CX + 34},306`} stroke="#8A5A33" strokeWidth="8" strokeLinecap="round" />
            <path d={`M${CX},${CY - 24} c-8,-10 -34,-8 -34,14 c0,24 18,40 34,40 c16,0 34,-16 34,-40 c0,-22 -26,-24 -34,-14 Z`} fill="#E63946" stroke="#B91C1C" strokeWidth="3" />
            <path d={`M${CX},${CY - 24} q2,-16 12,-22`} fill="none" stroke="#6E4525" strokeWidth="5" strokeLinecap="round" />
            <path d={`M${CX + 8},${CY - 38} q22,-12 30,2 q-16,12 -30,-2 Z`} fill="#4CA53B" />
            <ellipse cx={CX - 15} cy={CY - 2} rx="7" ry="13" fill="#ffffff" opacity="0.5" />
          </g>
        );
      case "gold":
        return ringTarget(true);
      default:
        return ringTarget(false);
    }
  };

  const showStand = !target || target.flat === 0;

  return (
    <div className="flex flex-col gap-4">
      <GameGuide
        gameId="memanah"
        title={{ id: "Memanah", en: "Archery", ja: "アーチェリー" }}
        steps={[
          { icon: "⭐", text: { id: "Jawab soal untuk dapat +3 panah", en: "Answer a question to get +3 arrows", ja: "もんだいに答えて+3矢もらおう" } },
          { icon: "🎡", text: { id: "Putar roda untuk dapat sasaran: dekat, jauh, emas, balon, apel, atau bergerak!", en: "Spin the wheel to get your target: near, far, golden, balloon, apple, or moving!", ja: "ルーレットを回して的を決めよう：近い、遠い、金、風船、りんご、動く的！" } },
          { icon: "🏹", text: { id: "Tekan TEMBAK saat bidik tepat di tengah sasaran!", en: "Press SHOOT when the aim is right in the middle of the target!", ja: "ねらいが的のまんなかに来たら「うて！」をおそう！" } },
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
        {target && phase !== "needSpin" && (
          <span className="chip-token">{target.icon} {target.name[loc]}</span>
        )}
        <button type="button" onClick={reset} className="btn-candy btn-candy-white ml-auto min-h-12 touch-manipulation px-5 select-none">
          {t.reset}
        </button>
      </div>

      {phase === "needSpin" && (
        <section className="card-cloud flex flex-col items-center gap-2 p-4">
          <p className="text-center text-lg font-extrabold text-sky-800">{t.spinHint}</p>
          <SpinWheel
            segments={TARGETS.map((d) => ({ label: d.wheel[loc], color: d.color, icon: d.icon }))}
            buttonLabel={t.spinButton}
            spinningLabel={t.spinning}
            disabled={earnOpen}
            onResult={onSpinResult}
          />
        </section>
      )}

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
          {showStand && (
            <path
              d={`M${CX - 34 * s},${CY + dy + 58 * s} L${CX - 52},306 M${CX + 34 * s},${CY + dy + 58 * s} L${CX + 52},306 M${CX},${CY + dy + 66 * s} L${CX},306`}
              stroke="#8A5A33" strokeWidth="9" strokeLinecap="round" fill="none"
            />
          )}
          {targetArt()}
          {stuckY !== null && arrowShape(CX - 2, stuckY, 0, 46)}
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
          {popup ?? (phase === "needArrows" ? t.noArrows : phase === "needSpin" ? t.spinHint : t.aimHint)}
        </p>
      </section>

      <button
        type="button"
        onClick={shoot}
        disabled={phase !== "aiming"}
        className="btn-candy min-h-16 touch-manipulation text-2xl select-none disabled:opacity-40"
      >
        {t.shoot}
      </button>

      <EarnSheet open={earnOpen} rewardLabel={t.rewardLabel} onEarn={earn} onClose={() => setEarnOpen(false)} />
    </div>
  );
}
