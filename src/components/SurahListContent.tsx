"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ContinueReading } from "@/components/ContinueReading";
import { useLocale, useStrings } from "@/components/LocaleProvider";
import type { Surah } from "@/data/surahs";

const PALETTES = [
  "from-sky-100 to-blue-100 text-sky-700 ring-sky-200",
  "from-sky-200 to-blue-200 text-blue-900 ring-blue-200",
  "from-sky-100 to-blue-100 text-sky-700 ring-sky-200",
  "from-sky-100 to-blue-100 text-sky-700 ring-sky-200",
  "from-sky-100 to-blue-100 text-sky-700 ring-sky-200",
  "from-sky-50 to-sky-100 text-sky-800 ring-sky-100",
];

/**
 * Awan's gentle 3-step guide for the Surah list, mirroring the Iqra guide:
 * big icons, short steps, read-aloud. Calm, finite, no pressure.
 */
const T = {
  id: {
    guideTitle: "Cara Membaca Bareng Awan",
    steps: [
      { icon: "🌙", text: "Pilih satu kartu surah yang mau kamu baca." },
      { icon: "🎧", text: "Dengarkan bacaannya, satu ayat demi satu ayat." },
      { icon: "👄", text: "Ikuti pelan-pelan dengan suara keras. Tidak perlu buru-buru!" },
    ],
    listen: "🔊 Dengarkan",
    speaking: "⏸ Sedang dibacakan… ketuk untuk berhenti",
    speechLang: "id-ID",
  },
  en: {
    guideTitle: "How to Read with Awan",
    steps: [
      { icon: "🌙", text: "Pick one surah card you want to read." },
      { icon: "🎧", text: "Listen to the recitation, one verse at a time." },
      { icon: "👄", text: "Follow along slowly out loud. No need to hurry!" },
    ],
    listen: "🔊 Listen",
    speaking: "⏸ Reading aloud… tap to stop",
    speechLang: "en-US",
  },
  ja: {
    guideTitle: "あわんといっしょに読もう",
    steps: [
      { icon: "🌙", text: "読みたいスーラのカードをひとつ選ぼう。" },
      { icon: "🎧", text: "朗読をひとつの節ずつ聞いてみよう。" },
      { icon: "👄", text: "ゆっくり声に出してついて読もう。急がなくて大丈夫！" },
    ],
    listen: "🔊 きいてみる",
    speaking: "⏸ よんでいるよ… とめるにはタップ",
    speechLang: "ja-JP",
  },
} as const;

export function SurahListContent({ surahs }: { surahs: Surah[] }) {
  const strings = useStrings();
  const { locale } = useLocale();
  const t = T[locale];
  const [canSpeak, setCanSpeak] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    setCanSpeak(typeof window !== "undefined" && "speechSynthesis" in window);
  }, []);

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, []);

  useEffect(() => stopSpeech, [stopSpeech]);
  useEffect(() => {
    stopSpeech();
  }, [locale, stopSpeech]);

  const listen = useCallback(() => {
    if (!canSpeak) return;
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    synth.cancel();
    const parts = [t.guideTitle, ...t.steps.map((step) => step.text)];
    parts.forEach((part, i) => {
      const u = new SpeechSynthesisUtterance(part);
      u.lang = t.speechLang;
      u.rate = 0.95;
      if (i === parts.length - 1) {
        u.onend = () => setSpeaking(false);
        u.onerror = () => setSpeaking(false);
      }
      synth.speak(u);
    });
    setSpeaking(true);
  }, [canSpeak, speaking, t]);

  return (
    <div className="flex flex-col gap-5">
      <section className="rounded-3xl bg-white/90 p-5 shadow-md ring-2 ring-sky-200">
        <h1 className="text-2xl font-extrabold text-sky-700 sm:text-3xl">{strings.navSurah}</h1>
        <p className="mt-1 text-base font-semibold text-sky-900/70">{strings.seoSurahListBlurb}</p>
      </section>

      <section
        aria-label={t.guideTitle}
        className="rounded-[2rem] bg-white/80 p-5 shadow-lg ring-4 ring-white/60 sm:p-6"
      >
        <h2 className="text-center text-2xl font-extrabold text-sky-700 sm:text-left">
          {t.guideTitle}
        </h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-3">
          {t.steps.map((step, i) => (
            <li
              key={i}
              className="flex items-center gap-3 rounded-3xl bg-sky-50 p-3 sm:flex-col sm:p-4 sm:text-center"
            >
              <span
                aria-hidden="true"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sky-100 text-3xl shadow-inner"
              >
                {step.icon}
              </span>
              <span className="text-base leading-snug font-bold text-sky-900 sm:text-lg">
                {step.text}
              </span>
            </li>
          ))}
        </ol>
        {canSpeak && (
          <button
            type="button"
            onClick={listen}
            aria-live="polite"
            className="btn-candy btn-candy-pink mt-4 min-h-14 w-full px-6 text-xl sm:w-auto"
          >
            {speaking ? t.speaking : t.listen}
          </button>
        )}
      </section>
      <ContinueReading />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {surahs.map((s) => {
          const palette = PALETTES[(s.number - 1) % PALETTES.length];
          return (
            <Link
              key={s.number}
              href={`/surah/${s.number}`}
              className={`group relative flex flex-col gap-1 overflow-hidden rounded-2xl bg-gradient-to-br p-3 shadow-sm ring-2 transition hover:scale-[1.02] active:scale-95 ${palette}`}
            >
              <div className="flex items-center justify-between">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/80 text-sm font-extrabold">
                  {s.number}
                </span>
                <span className="arabic text-lg" style={{ direction: "rtl" }}>
                  {s.arabic}
                </span>
              </div>
              <h2 className="mt-1 text-base font-extrabold">{s.name}</h2>
              <p className="text-xs font-semibold opacity-80">
                {locale === "en" ? s.meaningEn : locale === "ja" ? s.meaningJa : s.meaning} • {s.verses} {strings.versesLabel}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
