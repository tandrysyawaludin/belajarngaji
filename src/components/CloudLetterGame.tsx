"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { fireConfetti } from "@/lib/confetti";
import { CloudPuppy } from "@/components/CloudPuppy";
import { GameGuide } from "@/components/GameGuide";
import { SurahGate } from "@/components/SurahGate";
import { EarnSheet } from "@/components/EarnSheet";
import { HIJAIYAH } from "@/components/KidQuestion";
import { useLocale } from "@/components/LocaleProvider";

const LETTERS = [
  ...HIJAIYAH,
  { arabic: "ذ", name: "Dzal" }, { arabic: "ر", name: "Ra" }, { arabic: "ز", name: "Za" },
  { arabic: "س", name: "Sin" }, { arabic: "ش", name: "Syin" }, { arabic: "ص", name: "Shad" },
  { arabic: "ض", name: "Dhad" }, { arabic: "ط", name: "Tha" }, { arabic: "ظ", name: "Zha" },
  { arabic: "ع", name: "Ain" },
];
const KEY = "belajarngaji:v2:huruf-awan";

interface Cloud { id: number; letter: number; x: number; y: number; vx: number; vy: number; wrong: boolean }

/* Clouds live in % coordinates of the sky box. The cloud button is 128x100,
   so these bounds keep every cloud FULLY inside the sky at phone size:
   x: 0..64 (128px ≈ 33% of a 390px sky), y: 2..52 (100px ≈ 44% of the
   shortest sky height). They bounce inside these bounds — never off-screen. */
const MIN_X = 0, MAX_X = 64, MIN_Y = 2, MAX_Y = 52;

function shuffleIdx(except: number): number[] {
  const pool = LETTERS.map((_, i) => i).filter((i) => i !== except);
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  return pool;
}

const speedFor = (lvl: number) => 0.16 + Math.random() * 0.12 + (lvl - 1) * 0.045;

/** Build a fresh set of clouds, all fully inside the sky, exactly one
    carrying the target letter. */
function makeClouds(tgt: number, lvl: number, nextId: () => number): Cloud[] {
  const distract = shuffleIdx(tgt).slice(0, 3);
  const letters = [tgt, ...distract];
  for (let i = letters.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [letters[i], letters[j]] = [letters[j], letters[i]]; }
  const spots: [number, number][] = [
    [4 + Math.random() * 6, 4 + Math.random() * 8],
    [36 + Math.random() * 8, 26 + Math.random() * 10],
    [16 + Math.random() * 8, 38 + Math.random() * 8],
    [46 + Math.random() * 8, 6 + Math.random() * 8],
  ];
  return letters.map((letter, i) => {
    const sp = speedFor(lvl);
    return {
      id: nextId(), letter,
      x: spots[i][0], y: spots[i][1],
      vx: (i % 2 === 0 ? 1 : -1) * sp,
      vy: (i % 3 === 0 ? -1 : 1) * sp * 0.35,
      wrong: false,
    };
  });
}

/** Guarantee the target letter is on exactly ONE currently-visible cloud:
    assign it to a random cloud and scrub it from all the others. */
function assignTarget(cs: Cloud[], tgt: number): Cloud[] {
  if (cs.length === 0) return cs;
  const pick = Math.floor(Math.random() * cs.length);
  return cs.map((c, i) => {
    if (i === pick) return { ...c, letter: tgt };
    if (c.letter === tgt) return { ...c, letter: (tgt + 5 + i) % LETTERS.length };
    return c;
  });
}

type Msg =
  | { kind: "start" }
  | { kind: "streak5" }
  | { kind: "correct"; name: string }
  | { kind: "wrong"; tapped: string; target: string }
  | { kind: "levelUp"; level: number; name: string };

const T = {
  id: {
    title: "Tangkap Awan Hijaiyah",
    subtitle: "Awan huruf beterbangan di langit. Tangkap yang benar ya!",
    score: (n: number) => `Skor ${n}`,
    best: (n: number) => `Terbaik ${n}`,
    level: (n: number) => `Level ${n}`,
    stars: (n: number) => `Bintang ${n}`,
    streak: (n: number) => `Benar beruntun ${n}/5`,
    targetLabel: "Tangkap huruf…",
    skyAria: "Langit dengan awan huruf hijaiyah",
    cloudAria: (name: string) => `Awan huruf ${name}`,
    footerNote: "Setiap 5 tangkapan benar, jawab 1 soal surah untuk dapat bintang dan naik level — awannya makin cepat!",
    rewardLabel: "Bintang + Naik Level",
    msgs: {
      start: "Ketuk awan yang membawa huruf yang dicari!",
      streak5: "Hebat! 5 tangkapan benar — jawab 1 soal surah untuk dapat bintang dan naik level!",
    },
    correct: (name: string) => `Betul! Sekarang tangkap huruf ${name}!`,
    wrong: (tapped: string, target: string) => `Itu huruf ${tapped}. Cari huruf ${target} ya, awan yang lain!`,
    levelUp: (level: number, name: string) => `Level ${level}! Awan bergerak lebih cepat. Tangkap huruf ${name}!`,
  },
  en: {
    title: "Catch the Hijaiyah Clouds",
    subtitle: "Letter clouds are flying in the sky. Catch the right one!",
    score: (n: number) => `Score ${n}`,
    best: (n: number) => `Best ${n}`,
    level: (n: number) => `Level ${n}`,
    stars: (n: number) => `Stars ${n}`,
    streak: (n: number) => `Streak ${n}/5`,
    targetLabel: "Catch the letter…",
    skyAria: "Sky with hijaiyah letter clouds",
    cloudAria: (name: string) => `Letter cloud ${name}`,
    footerNote: "Every 5 correct catches, answer 1 surah question to get a star and level up — the clouds get faster!",
    rewardLabel: "Stars + Level Up",
    msgs: {
      start: "Tap the cloud carrying the letter we're looking for!",
      streak5: "Great! 5 correct catches — answer 1 surah question to get a star and level up!",
    },
    correct: (name: string) => `Correct! Now catch the letter ${name}!`,
    wrong: (tapped: string, target: string) => `That's the letter ${tapped}. Look for the letter ${target} on another cloud!`,
    levelUp: (level: number, name: string) => `Level ${level}! The clouds move faster. Catch the letter ${name}!`,
  },
  ja: {
    title: "ヒジャイヤ雲キャッチ",
    subtitle: "文字の雲が空を飛んでいるよ。正しいのをつかまえてね！",
    score: (n: number) => `スコア ${n}`,
    best: (n: number) => `ベスト ${n}`,
    level: (n: number) => `レベル ${n}`,
    stars: (n: number) => `星 ${n}`,
    streak: (n: number) => `連続せいかい ${n}/5`,
    targetLabel: "つかまえる文字は…",
    skyAria: "ヒジャイヤ文字の雲の空",
    cloudAria: (name: string) => `文字 ${name} の雲`,
    footerNote: "5回せいかいごとに、スーラのもんだい1問で星とレベルアップ — 雲はどんどん速くなるよ！",
    rewardLabel: "星＋レベルアップ",
    msgs: {
      start: "探している文字の雲をタップしてね！",
      streak5: "すごい！5回せいかい — スーラのもんだい1問に答えて星をもらい、レベルアップしよう！",
    },
    correct: (name: string) => `せいかい！次は文字 ${name} をつかまえて！`,
    wrong: (tapped: string, target: string) => `それは文字 ${tapped}。文字 ${target} をほかの雲でさがしてね！`,
    levelUp: (level: number, name: string) => `レベル${level}！雲が速くなったよ。文字 ${name} をつかまえて！`,
  },
} as const;

interface MsgDict {
  msgs: { start: string; streak5: string };
  correct: (name: string) => string;
  wrong: (tapped: string, target: string) => string;
  levelUp: (level: number, name: string) => string;
}

function msgText(m: Msg, t: MsgDict): string {
  switch (m.kind) {
    case "start": return t.msgs.start;
    case "streak5": return t.msgs.streak5;
    case "correct": return t.correct(m.name);
    case "wrong": return t.wrong(m.tapped, m.target);
    case "levelUp": return t.levelUp(m.level, m.name);
  }
}

export function CloudLetterGame() {
  const { locale } = useLocale();
  const t = T[locale];
  const [target, setTarget] = useState(() => Math.floor(Math.random() * LETTERS.length));
  const [clouds, setClouds] = useState<Cloud[]>([]);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [streak, setStreak] = useState(0);
  const [stars, setStars] = useState(0);
  const [level, setLevel] = useState(1);
  const [earnOpen, setEarnOpen] = useState(false);
  const [popId, setPopId] = useState<number | null>(null);
  const [msg, setMsg] = useState<Msg>({ kind: "start" });
  const idRef = useRef(1);

  const spawn = useCallback((tgt: number, lvl: number) => {
    setClouds(makeClouds(tgt, lvl, () => idRef.current++));
  }, []);

  useEffect(() => { spawn(target, 1); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { try { setBest(Number(localStorage.getItem(KEY) ?? 0) || 0); } catch { /* ignore */ } }, []);

  // drift loop — clouds BOUNCE inside the sky bounds, so every cloud (and
  // therefore the target letter) is always fully visible. Nothing ever
  // crosses off-screen or needs recycling.
  useEffect(() => {
    const iv = window.setInterval(() => {
      setClouds((cs) => cs.map((c) => {
        let { x, y, vx, vy } = c;
        x += vx;
        y += vy;
        if (x < MIN_X) { x = MIN_X; vx = Math.abs(vx); }
        if (x > MAX_X) { x = MAX_X; vx = -Math.abs(vx); }
        if (y < MIN_Y) { y = MIN_Y; vy = Math.abs(vy); }
        if (y > MAX_Y) { y = MAX_Y; vy = -Math.abs(vy); }
        return { ...c, x, y, vx, vy };
      }));
    }, 50);
    return () => window.clearInterval(iv);
  }, []);

  const tapCloud = (c: Cloud) => {
    if (c.letter === target) {
      setPopId(c.id);
      fireConfetti({ particleCount: 45, spread: 55, startVelocity: 22, origin: { y: 0.4 }, colors: ["#7EC8F7", "#FFB7D5", "#FFD66E", "#ffffff"] });
      const ns = score + 10; setScore(ns);
      if (ns > best) { setBest(ns); try { localStorage.setItem(KEY, String(ns)); } catch { /* ignore */ } }
      const nstreak = streak + 1; setStreak(nstreak);
      window.setTimeout(() => setPopId(null), 350);
      if (nstreak >= 5) {
        setMsg({ kind: "streak5" });
        setEarnOpen(true);
      } else {
        // New target: assign it to one of the clouds that is on screen
        // RIGHT NOW (they all are — they bounce inside), so there is
        // never a wait for the target to drift in.
        const nt = Math.floor(Math.random() * LETTERS.length);
        setTarget(nt); setMsg({ kind: "correct", name: LETTERS[nt].name });
        setClouds((cs) => assignTarget(cs, nt));
      }
    } else {
      setClouds((cs) => cs.map((o) => (o.id === c.id ? { ...o, wrong: true } : o)));
      setMsg({ kind: "wrong", tapped: LETTERS[c.letter].name, target: LETTERS[target].name });
      window.setTimeout(() => setClouds((cs) => cs.map((o) => (o.id === c.id ? { ...o, wrong: false } : o))), 600);
    }
  };

  const onBonusEarned = () => {
    setStars((s) => s + 1);
    const nl = level + 1; setLevel(nl);
    setStreak(0);
    const nt = Math.floor(Math.random() * LETTERS.length);
    setTarget(nt);
    setMsg({ kind: "levelUp", level: nl, name: LETTERS[nt].name });
    // Speed the existing clouds up and put the new target on a visible one.
    setClouds((cs) => assignTarget(cs.map((c) => {
      const sp = speedFor(nl);
      return { ...c, vx: Math.sign(c.vx || 1) * sp, vy: Math.sign(c.vy || 1) * sp * 0.35 };
    }), nt));
  };

  return (
    <div className="flex flex-col gap-4">
      <GameGuide gameId="huruf-awan" title={{ id: "Tangkap Awan Hijaiyah", en: "Catch the Hijaiyah Clouds", ja: "ヒジャイヤ雲キャッチ" }} steps={[{ icon: "🎯", text: { id: "Baca huruf yang dicari di atas", en: "Read the letter to find at the top", ja: "上の探す文字を読もう" } }, { icon: "☁️", text: { id: "Ketuk awan dengan huruf yang sama", en: "Tap the cloud with the same letter", ja: "同じ文字の雲をタップ" } }, { icon: "🔥", text: { id: "5 kali benar berturut-turut ada soal bonus!", en: "Get 5 right in a row for a bonus question!", ja: "5回連続せいかいでボーナスもんだい！" } }]} />
      <SurahGate gameId="huruf-awan" />
      <section className="card-cloud flex items-center gap-3 p-4">
        <span className="floaty shrink-0"><CloudPuppy size={64} /></span>
        <div>
          <h1 className="text-2xl font-extrabold text-sky-700">{t.title}</h1>
          <p className="text-base font-semibold text-sky-900/70">{t.subtitle}</p>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-2">
        <span className="chip-token">{t.score(score)}</span>
        <span className="chip-token">{t.best(best)}</span>
        <span className="chip-token">{t.level(level)}</span>
        <span className="chip-token">{t.stars(stars)}</span>
        <span className="chip-token">{t.streak(streak)}</span>
      </div>

      <div className="card-cloud p-4 text-center">
        <p className="text-base font-bold text-sky-500">{t.targetLabel}</p>
        <p className="arabic mt-1 text-sky-800" style={{ fontSize: "3rem", lineHeight: 1.3 }}>{LETTERS[target].arabic}</p>
        <p className="text-xl font-extrabold text-sky-700">{LETTERS[target].name}</p>
      </div>

      <div className="card-cloud relative overflow-hidden" style={{ height: "min(58vw, 340px)", background: "linear-gradient(180deg,#BFE6FF 0%,#EFF9FF 70%,#E3F6FF 100%)" }} role="application" aria-label={t.skyAria}>
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
          <circle cx="348" cy="42" r="24" fill="#FFD66E" opacity="0.9" />
          <ellipse cx="70" cy="268" rx="130" ry="34" fill="#CDEBC0" />
          <ellipse cx="330" cy="276" rx="140" ry="36" fill="#B7E3AC" />
        </svg>
        {clouds.map((c) => (
          <button key={c.id} type="button" onClick={() => tapCloud(c)} aria-label={t.cloudAria(LETTERS[c.letter].name)}
            className={`absolute grid place-items-center transition-transform ${c.wrong ? "shake-x opacity-60" : ""} ${popId === c.id ? "scale-150 opacity-0" : ""}`}
            style={{ left: `${c.x}%`, top: `${c.y}%`, width: 128, height: 100, minHeight: 48, transform: popId === c.id ? "scale(1.5)" : undefined }}>
            {/* hit-area is the full 128x100 button; the drawn cloud sits
                centred inside it with padding on every side */}
            <svg viewBox="0 0 120 84" className="absolute inset-0 m-auto h-[76px] w-[104px] drop-shadow-[0_6px_8px_rgba(47,127,196,0.25)]" aria-hidden="true">
              <path d="M26,66 a15,15 0 1 1 3,-29 a20,20 0 0 1 38,-8 a17,17 0 0 1 27,10 a14,14 0 1 1 0,27 Z" fill={c.letter === target ? "#FFFFFF" : "#F4FAFF"} stroke="#7EC8F7" strokeWidth="3" />
            </svg>
            <span className="arabic relative font-bold text-sky-800" style={{ fontSize: "2rem", lineHeight: 1 }}>{LETTERS[c.letter].arabic}</span>
          </button>
        ))}
      </div>

      <p className="text-center text-base font-bold text-sky-700" aria-live="polite">{msgText(msg, t)}</p>
      <p className="text-center text-sm font-semibold text-sky-900/60">{t.footerNote}</p>

      <EarnSheet open={earnOpen} rewardLabel={t.rewardLabel} onEarn={onBonusEarned} onClose={() => setEarnOpen(false)} />
    </div>
  );
}
