"use client";

import { useEffect, useMemo, useState } from "react";
import { fireConfetti } from "@/lib/confetti";
import { SURAHS, type Surah } from "@/data/surahs";
import { useLocale } from "@/components/LocaleProvider";
import type { Locale } from "@/lib/i18n";
import { getScopedSurahs } from "@/lib/surahScope";

export type { Locale };

const T = {
  id: {
    kicker: "⭐ Soal Bintang ⭐",
    hijaiyahPrompt: "Huruf hijaiyah apa ini?",
    versesPrompt: (name: string) => `Berapa jumlah ayat surah ${name}?`,
    meaningPrompt: (name: string) => `Apa arti surah ${name}?`,
    wrong: "Hampir! Kamu pasti bisa, coba lagi ya sayang 💪☁️",
    right: "Masya Allah, benar! 🎉",
    defaultCta: "Kumpulkan hadiahku ✨",
  },
  en: {
    kicker: "⭐ Star Question ⭐",
    hijaiyahPrompt: "What hijaiyah letter is this?",
    versesPrompt: (name: string) => `How many verses does surah ${name} have?`,
    meaningPrompt: (name: string) => `What does surah ${name} mean?`,
    wrong: "Almost! You can do it, try again, sweetie 💪☁️",
    right: "Masha Allah, that's right! 🎉",
    defaultCta: "Collect my prize ✨",
  },
  ja: {
    kicker: "⭐ ほしのもんだい ⭐",
    hijaiyahPrompt: "このヒジャイヤ文字はなに？",
    versesPrompt: (name: string) => `スーラ${name}は何節ある？`,
    meaningPrompt: (name: string) => `スーラ${name}の意味は？`,
    wrong: "おしい！ きっとできるよ、もう一度がんばろう 💪☁️",
    right: "マシャーアッラー、せいかい！ 🎉",
    defaultCta: "ごほうびをもらう ✨",
  },
} as const;

function meaningOf(surah: Surah, locale: Locale): string {
  return locale === "en" ? surah.meaningEn : locale === "ja" ? surah.meaningJa : surah.meaning;
}

export const HIJAIYAH: { arabic: string; name: string }[] = [
  { arabic: "ا", name: "Alif" },
  { arabic: "ب", name: "Ba" },
  { arabic: "ت", name: "Ta" },
  { arabic: "ث", name: "Tsa" },
  { arabic: "ج", name: "Jim" },
  { arabic: "ح", name: "Ha" },
  { arabic: "خ", name: "Kha" },
  { arabic: "د", name: "Dal" },
];

export interface KidQ {
  prompt: string;
  arabic?: string;
  choices: string[];
  answer: string;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function makeQuestion(locale: Locale = "id"): KidQ {
  const t = T[locale];
  const kind = Math.floor(Math.random() * 3);
  if (kind === 2) {
    // Hijaiyah-letter questions are never scoped.
    const letter = HIJAIYAH[Math.floor(Math.random() * HIJAIYAH.length)];
    const wrong = shuffle(HIJAIYAH.filter((h) => h.name !== letter.name)).slice(0, 2).map((h) => h.name);
    return {
      prompt: t.hijaiyahPrompt,
      arabic: letter.arabic,
      choices: shuffle([letter.name, ...wrong]),
      answer: letter.name,
    };
  }
  // Surah-based questions only ever ask about surahs inside the child's
  // chosen scope (intersected with the SHORT pool; see lib/surahScope).
  const pool = getScopedSurahs();
  const surah = pool[Math.floor(Math.random() * pool.length)];
  if (kind === 1) {
    const opts = new Set<number>([surah.verses]);
    while (opts.size < 3) opts.add(Math.max(1, surah.verses + Math.floor(Math.random() * 9) - 4));
    return {
      prompt: t.versesPrompt(surah.name),
      choices: shuffle([...opts].map(String)),
      answer: String(surah.verses),
    };
  }
  // Meaning distractors prefer other in-scope surahs when there are enough
  // of them; otherwise fall back to the general pool. The answer itself is
  // always the in-scope surah's meaning — in the active locale's language.
  const answer = meaningOf(surah, locale);
  const distractorPool = pool.length >= 3 ? pool : SURAHS;
  const wrong = shuffle(
    Array.from(new Set(distractorPool.map((s) => meaningOf(s, locale)).filter((m) => m !== answer))),
  ).slice(0, 2);
  return {
    prompt: t.meaningPrompt(surah.name),
    choices: shuffle([answer, ...wrong]),
    answer,
  };
}

/** Gentle 3-choice question: wrong answers only encourage a retry, never punish. */
export function KidQuestion({ onCorrect, cta }: { onCorrect: () => void; cta?: string }) {
  const { locale } = useLocale();
  const t = T[locale];
  const [q, setQ] = useState<KidQ>(() => makeQuestion(locale));
  const [state, setState] = useState<"ask" | "wrong" | "right">("ask");
  const choices = useMemo(() => q.choices, [q]);

  // A language switch mid-question: deal a fresh question in the new locale.
  useEffect(() => {
    setQ(makeQuestion(locale));
    setState("ask");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  const pick = (c: string) => {
    if (state === "right") return;
    if (c === q.answer) {
      setState("right");
      fireConfetti({ particleCount: 90, spread: 75, origin: { y: 0.65 }, colors: ["#2FA8C9", "#3EC6A7", "#FFC94D", "#ffffff"] });
    } else {
      setState("wrong");
    }
  };

  return (
    <div className="rounded-[2rem] bg-white/95 p-5 shadow-lg ring-4 ring-sky-100">
      <p className="text-center text-sm font-extrabold uppercase tracking-wide text-sky-500">{t.kicker}</p>
      <p className="mt-2 text-center text-xl font-extrabold text-sky-900">{q.prompt}</p>
      {q.arabic && <p className="arabic mt-1 text-center text-sky-900">{q.arabic}</p>}
      <div className="mt-4 grid gap-3">
        {choices.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => pick(c)}
            className={`min-h-14 rounded-full px-5 py-3 text-lg font-extrabold shadow transition active:scale-95 ${
              state === "right" && c === q.answer
                ? "bg-emerald-400 text-white"
                : "bg-sky-100 text-sky-900 hover:bg-sky-200"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      {state === "wrong" && (
        <p className="mt-3 text-center text-base font-bold text-teal-600">{t.wrong}</p>
      )}
      {state === "right" && (
        <div className="mt-4 text-center">
          <p className="text-lg font-extrabold text-emerald-600">{t.right}</p>
          <button
            type="button"
            onClick={() => { onCorrect(); setQ(makeQuestion(locale)); setState("ask"); }}
            className="mt-3 min-h-14 rounded-full bg-gradient-to-r from-sky-400 to-teal-400 px-6 py-3 text-lg font-extrabold text-white shadow-lg transition active:scale-95"
          >
            {cta ?? t.defaultCta}
          </button>
        </div>
      )}
    </div>
  );
}
