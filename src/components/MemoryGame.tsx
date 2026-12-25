"use client";

import { useEffect, useRef, useState } from "react";
import { fireConfetti } from "@/lib/confetti";
import { CloudPuppy } from "@/components/CloudPuppy";
import { GameGuide } from "@/components/GameGuide";
import { useLocale } from "@/components/LocaleProvider";
import { HIJAIYAH } from "@/components/KidQuestion";

/* Kartu Pasangan Hijaiyah — a memory-pairs clone (cf. "Pasangan Lucu
   Anak-Anak" on games.co.id): one simple action, tap a cloud card to flip
   it. The letters themselves are the learning — no token gate. */

const T = {
  id: {
    title: "Kartu Pasangan Hijaiyah",
    subtitle: "Ketuk kartu awan untuk membaliknya — temukan dua huruf yang sama!",
    pairs: (f: number, p: number) => `Pasangan: ${f}/${p}`,
    tries: (n: number) => `Percobaan: ${n}`,
    best: (n: number) => `Terbaik: ${n} percobaan`,
    shuffle: "Acak Ulang",
    closedCard: "Kartu tertutup",
    letterAria: (name: string) => `Huruf ${name}`,
    winTitle: "Masya Allah, semua pasangan ketemu!",
    winDetail: (n: number) => `Selesai dalam ${n} percobaan.`,
    nextLevel: (n: number) => `Naik Level: ${n} Pasangan`,
    playAgain: "Main Lagi",
    statusOne: "Satu terbuka! Cari pasangannya…",
    statusStart: "Ketuk satu kartu untuk mulai.",
  },
  en: {
    title: "Hijaiyah Pair Cards",
    subtitle: "Tap a cloud card to flip it — find two letters that are the same!",
    pairs: (f: number, p: number) => `Pairs: ${f}/${p}`,
    tries: (n: number) => `Tries: ${n}`,
    best: (n: number) => `Best: ${n} tries`,
    shuffle: "Shuffle Again",
    closedCard: "Closed card",
    letterAria: (name: string) => `Letter ${name}`,
    winTitle: "Masha Allah, you found all the pairs!",
    winDetail: (n: number) => `Finished in ${n} tries.`,
    nextLevel: (n: number) => `Level Up: ${n} Pairs`,
    playAgain: "Play Again",
    statusOne: "One is open! Find its pair…",
    statusStart: "Tap a card to start.",
  },
  ja: {
    title: "ヒジャイヤ ペアカード",
    subtitle: "雲のカードをタップしてめくろう — 同じ文字を2枚見つけてね！",
    pairs: (f: number, p: number) => `ペア: ${f}/${p}`,
    tries: (n: number) => `チャレンジ: ${n}回`,
    best: (n: number) => `ベスト: ${n}回`,
    shuffle: "シャッフル",
    closedCard: "閉じたカード",
    letterAria: (name: string) => `文字 ${name}`,
    winTitle: "マシャアッラー、ペアが全部そろった！",
    winDetail: (n: number) => `${n}回でできたよ。`,
    nextLevel: (n: number) => `レベルアップ: ${n}ペア`,
    playAgain: "もう一度あそぶ",
    statusOne: "1枚開いたよ！ペアをさがして…",
    statusStart: "カードをタップしてはじめよう。",
  },
} as const;

const LETTERS = [
  ...HIJAIYAH,
  { arabic: "ر", name: "Ra" },
  { arabic: "س", name: "Sin" },
];

const BEST_KEY = "belajarngaji:v2:memori-best";

interface Card {
  uid: number;
  letter: number; // index into LETTERS
  matched: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function makeDeck(pairs: number): Card[] {
  const picks = shuffle(LETTERS.map((_, i) => i)).slice(0, pairs);
  return shuffle(
    picks.flatMap((letter, k) => [
      { uid: k * 2, letter, matched: false },
      { uid: k * 2 + 1, letter, matched: false },
    ]),
  );
}

function loadBest(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY) ?? "{}") as Record<string, number>;
  } catch {
    return {};
  }
}

export function MemoryGame() {
  const { locale } = useLocale();
  const t = T[locale];
  const [pairs, setPairs] = useState(6);
  const [deck, setDeck] = useState<Card[]>([]);
  const [open, setOpen] = useState<number[]>([]); // uids currently face-up, unmatched
  const [tries, setTries] = useState(0);
  const [found, setFound] = useState(0);
  const [won, setWon] = useState(false);
  const [justMatched, setJustMatched] = useState<number[]>([]);
  const [best, setBest] = useState<Record<string, number>>({});
  const lock = useRef(false);

  const start = (n: number) => {
    setPairs(n);
    setDeck(makeDeck(n));
    setOpen([]);
    setTries(0);
    setFound(0);
    setWon(false);
    setJustMatched([]);
    lock.current = false;
  };

  useEffect(() => {
    setDeck(makeDeck(6));
    setBest(loadBest());
  }, []);

  const tap = (card: Card) => {
    if (lock.current || won || card.matched || open.includes(card.uid)) return;
    if (open.length === 0) {
      setOpen([card.uid]);
      return;
    }
    const firstUid = open[0];
    const first = deck.find((c) => c.uid === firstUid);
    setTries((t) => t + 1);
    if (first && first.letter === card.letter) {
      const next = deck.map((c) =>
        c.letter === card.letter ? { ...c, matched: true } : c,
      );
      setDeck(next);
      setOpen([]);
      setJustMatched([firstUid, card.uid]);
      window.setTimeout(() => setJustMatched([]), 700);
      const nf = found + 1;
      setFound(nf);
      if (nf === pairs) {
        setWon(true);
        fireConfetti({
          particleCount: 200,
          spread: 120,
          origin: { y: 0.4 },
          colors: ["#7EC8F7", "#FFB7D5", "#FFD66E", "#3FBFB2", "#ffffff"],
        });
        setBest((prev) => {
          const key = String(pairs);
          if (prev[key] !== undefined && prev[key] <= tries + 1) return prev;
          const updated = { ...prev, [key]: tries + 1 };
          try {
            localStorage.setItem(BEST_KEY, JSON.stringify(updated));
          } catch {
            /* ignore */
          }
          return updated;
        });
      }
    } else {
      setOpen([firstUid, card.uid]);
      lock.current = true;
      window.setTimeout(() => {
        setOpen([]);
        lock.current = false;
      }, 950);
    }
  };

  const stars = tries <= pairs + 3 ? 3 : tries <= pairs * 2 ? 2 : 1;
  const bestThis = best[String(pairs)];

  return (
    <div className="flex flex-col gap-4">
      <GameGuide gameId="memori" title={{ id: "Kartu Pasangan Hijaiyah", en: "Hijaiyah Pair Cards", ja: "ヒジャイヤ ペアカード" }} steps={[{ icon: "👆", text: { id: "Ketuk kartu untuk membukanya", en: "Tap a card to open it", ja: "カードをタップして開こう" } }, { icon: "🔍", text: { id: "Cari dua kartu huruf yang sama", en: "Find two cards with the same letter", ja: "同じ文字のカードを2枚さがそう" } }, { icon: "🎉", text: { id: "Kumpulkan semua pasangan!", en: "Collect all the pairs!", ja: "ペアを全部集めよう！" } }]} />
      <section className="card-cloud flex items-center gap-3 p-4">
        <span className="floaty shrink-0">
          <CloudPuppy size={64} />
        </span>
        <div>
          <h1 className="text-2xl font-extrabold text-sky-700">{t.title}</h1>
          <p className="text-base font-semibold text-sky-900/70">
            {t.subtitle}
          </p>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-2">
        <span className="chip-token">{t.pairs(found, pairs)}</span>
        <span className="chip-token">{t.tries(tries)}</span>
        {bestThis !== undefined && <span className="chip-token">{t.best(bestThis)}</span>}
        <button
          type="button"
          className="btn-candy btn-candy-white ml-auto min-h-12 px-5"
          onClick={() => start(pairs)}
        >
          {t.shuffle}
        </button>
      </div>

      <div className="card-cloud mx-auto w-full max-w-[430px] p-3">
        <div className="grid grid-cols-4 gap-2">
          {deck.map((card) => {
            const faceUp = card.matched || open.includes(card.uid);
            const L = LETTERS[card.letter];
            return (
              <button
                key={card.uid}
                type="button"
                onClick={() => tap(card)}
                aria-label={faceUp ? t.letterAria(L.name) : t.closedCard}
                className="flip-scene aspect-[3/4] min-h-14 w-full"
              >
                <span className={`flip-inner block ${faceUp ? "is-flipped" : ""}`}>
                  {/* face-down: cloud card */}
                  <span className="flip-face grid place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-sky-300 to-blue-400 shadow ring-2 ring-white/70">
                    <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
                      <path
                        d="M14 36 a8 8 0 1 1 2-15.8 A10 10 0 0 1 35 18 a7.5 7.5 0 1 1 1 18 Z"
                        fill="#ffffff"
                        opacity="0.95"
                      />
                      <path
                        d="M24 8 l1.4 3 3 1.4 -3 1.4 -1.4 3 -1.4 -3 -3 -1.4 3 -1.4Z"
                        fill="#FFD66E"
                      />
                    </svg>
                  </span>
                  {/* face-up: the letter */}
                  <span
                    className={`flip-face flip-face--back grid place-items-center rounded-2xl shadow ring-2 ${
                      card.matched
                        ? "bg-gradient-to-br from-emerald-100 to-teal-100 ring-teal-300"
                        : "bg-white ring-sky-200"
                    } ${justMatched.includes(card.uid) ? "pop-place" : ""}`}
                  >
                    <span
                      className="text-4xl leading-none text-sky-800"
                      style={{ fontFamily: "var(--font-amiri), serif" }}
                    >
                      {L.arabic}
                    </span>
                    <span className="mt-1 text-[11px] font-extrabold uppercase tracking-wide text-sky-500">
                      {L.name}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {won ? (
        <div className="card-cloud pop-place p-5 text-center">
          <p className="text-4xl tracking-[0.3em]" aria-hidden="true">
            <span className="text-amber-400">★</span>
            <span className={stars >= 2 ? "text-amber-400" : "text-sky-200"}>★</span>
            <span className={stars >= 3 ? "text-amber-400" : "text-sky-200"}>★</span>
          </p>
          <p className="mt-1 text-2xl font-extrabold text-sky-700">{t.winTitle}</p>
          <p className="mt-1 text-base font-semibold text-sky-900/70">
            {t.winDetail(tries)}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {pairs < 8 && (
              <button
                type="button"
                className="btn-candy btn-candy-pink min-h-12 px-6"
                onClick={() => start(8)}
              >
                {t.nextLevel(8)}
              </button>
            )}
            <button
              type="button"
              className="btn-candy min-h-12 px-6"
              onClick={() => start(pairs)}
            >
              {t.playAgain}
            </button>
          </div>
        </div>
      ) : (
        <p className="text-center text-base font-bold text-sky-700" aria-live="polite">
          {open.length === 1 ? t.statusOne : t.statusStart}
        </p>
      )}
    </div>
  );
}
