"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { IQRA_JILIDS } from "@/lib/iqra";
import { useLocale, useStrings } from "@/components/LocaleProvider";
import { CloudPuppy } from "@/components/CloudPuppy";

/**
 * Awan's gentle 3-step reading guide for the Iqra landing page: big icons,
 * short steps, and a read-aloud button so the youngest readers (5-7) know
 * what to do before they pick a volume. Calm, finite, no pressure - in the
 * spirit of the slower, gentler kids' play trending right now.
 */
const T = {
  id: {
    guideTitle: "Cara Belajar Bareng Awan",
    steps: [
      { icon: "📚", text: "Pilih satu jilid yang mau kamu baca." },
      { icon: "👀", text: "Lihat setiap hurufnya baik-baik." },
      { icon: "👄", text: "Ucapkan pelan-pelan dengan suara keras. Tidak perlu buru-buru!" },
    ],
    listen: "🔊 Dengarkan",
    speaking: "⏸ Sedang dibacakan… ketuk untuk berhenti",
    speechLang: "id-ID",
  },
  en: {
    guideTitle: "How to Learn with Awan",
    steps: [
      { icon: "📚", text: "Pick one volume you want to read." },
      { icon: "👀", text: "Look at each letter carefully." },
      { icon: "👄", text: "Say it slowly out loud. No need to hurry!" },
    ],
    listen: "🔊 Listen",
    speaking: "⏸ Reading aloud… tap to stop",
    speechLang: "en-US",
  },
  ja: {
    guideTitle: "あわんといっしょに学ぼう",
    steps: [
      { icon: "📚", text: "読みたい巻をひとつ選ぼう。" },
      { icon: "👀", text: "文字をひとつずつよく見よう。" },
      { icon: "👄", text: "ゆっくり声に出して読もう。急がなくて大丈夫！" },
    ],
    listen: "🔊 きいてみる",
    speaking: "⏸ よんでいるよ… とめるにはタップ",
    speechLang: "ja-JP",
  },
} as const;

export function IqraPageContent() {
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
    <div className="flex flex-col gap-6">
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-sky-100 via-sky-50 to-sky-100 p-6 shadow-lg ring-4 ring-white/60 sm:p-8">
        <div className="dotted absolute inset-0 opacity-45" aria-hidden="true" />
        <div className="relative flex flex-col items-center gap-4 sm:flex-row">
          <div className="wobble">
            <CloudPuppy size={120} />
          </div>
          <div className="text-center sm:text-left">
            <p className="text-base font-bold text-sky-700">{strings.cardIqraDesc}</p>
            <h1 className="mt-1 text-3xl font-extrabold text-sky-700 sm:text-4xl">{strings.iqraTitle}</h1>
            <p className="mt-2 text-lg font-semibold text-sky-900/80">{strings.iqraSubtitle}</p>
          </div>
        </div>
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

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {IQRA_JILIDS.map((jilid) => (
          <Link
            key={jilid.id}
            href={jilid.available ? jilid.href : "#"}
            aria-disabled={!jilid.available}
            className={`relative overflow-hidden rounded-3xl p-5 shadow-lg ring-4 ring-white/60 transition ${
              jilid.available
                ? "bg-gradient-to-br from-sky-100 to-blue-100 hover:scale-[1.02] active:scale-95"
                : "cursor-not-allowed bg-slate-200 opacity-70"
            }`}
          >
            <h2 className="text-2xl font-extrabold text-sky-800">
              {strings.iqraJilid} {jilid.id}
            </h2>
            <p className="mt-1 font-semibold text-sky-900/75">{jilid.title}</p>
            {!jilid.available && (
              <span className="mt-2 inline-block rounded-full bg-white/80 px-3 py-1 text-xs font-extrabold text-slate-600">
                {strings.iqraComingSoon}
              </span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
