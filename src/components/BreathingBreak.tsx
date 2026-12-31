"use client";

import { useCallback, useEffect, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { CloudPuppy } from "@/components/CloudPuppy";
import { readCalm } from "@/lib/calm";

/**
 * Awan's Breathing Break: a calm, finite pause on home — breathe in slowly
 * as Awan's cloud grows, breathe out as it shrinks, three gentle rounds,
 * then it ends by itself. No score, no streak, nothing stored. Guidance is
 * read aloud in the chosen language; in Calm Mode (or OS reduced-motion)
 * the cloud stays still and only the words and dots change.
 */
const T = {
  id: {
    title: "🍃 Istirahat Napas bersama Awan",
    intro: "Capek belajar? Istirahat sebentar yuk. Ikuti awan Awan: tarik napas saat awan membesar, hembuskan saat awan mengecil. Tiga kali saja.",
    start: "▶ Mulai Bernapas",
    stop: "⏸ Berhenti",
    again: "▶ Bernapas Lagi",
    breatheIn: "Tarik napas…",
    breatheOut: "Hembuskan perlahan…",
    done: "Alhamdulillah, selesai! Badan terasa lebih tenang. Siap belajar lagi?",
    round: (n: number) => `Putaran ${n} dari 3`,
    speechLang: "id-ID",
  },
  en: {
    title: "🍃 Breathing Break with Awan",
    intro: "Tired from learning? Take a little break. Follow Awan's cloud: breathe in as the cloud grows, breathe out as it shrinks. Just three times.",
    start: "▶ Start Breathing",
    stop: "⏸ Stop",
    again: "▶ Breathe Again",
    breatheIn: "Breathe in…",
    breatheOut: "Breathe out slowly…",
    done: "Alhamdulillah, all done! Your body feels calmer. Ready to learn again?",
    round: (n: number) => `Round ${n} of 3`,
    speechLang: "en-US",
  },
  ja: {
    title: "🍃 アワンと いきやすみ",
    intro: "べんきょうで つかれたら、ちょっと やすもう。アワンの くもに あわせて、くもが おおきく なったら いきを すって、ちいさく なったら ゆっくり はいてね。3かいだけだよ。",
    start: "▶ いきやすみを はじめる",
    stop: "⏸ とめる",
    again: "▶ もういちど",
    breatheIn: "いきを すって…",
    breatheOut: "ゆっくり はいて…",
    done: "アルハムドゥリッラー、おわり！ からだが おちついたね。また べんきょう できるかな？",
    round: (n: number) => `3かいのうち ${n}かいめ`,
    speechLang: "ja-JP",
  },
} as const;

type Phase = "idle" | "in" | "out" | "done";
const ROUNDS = 3;
const PHASE_MS = 3000;

export function BreathingBreak() {
  const { locale } = useLocale();
  const t = T[locale];
  const [phase, setPhase] = useState<Phase>("idle");
  const [round, setRound] = useState(1);
  const [still, setStill] = useState(false);

  const speak = useCallback(
    (text: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      const synth = window.speechSynthesis;
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = t.speechLang;
      u.rate = 0.9;
      synth.speak(u);
    },
    [t],
  );

  const stop = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setPhase("idle");
    setRound(1);
  }, []);

  // Never keep breathing (or speaking) after leaving or switching language.
  useEffect(() => stop, [stop]);
  useEffect(() => {
    stop();
  }, [locale, stop]);

  const start = () => {
    setStill(
      readCalm() ||
        (typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches),
    );
    setRound(1);
    setPhase("in");
    speak(t.breatheIn);
  };

  useEffect(() => {
    if (phase !== "in" && phase !== "out") return;
    const timer = window.setTimeout(() => {
      if (phase === "in") {
        setPhase("out");
        speak(t.breatheOut);
      } else if (round < ROUNDS) {
        setRound(round + 1);
        setPhase("in");
        speak(t.breatheIn);
      } else {
        setPhase("done");
        speak(t.done);
      }
    }, PHASE_MS);
    return () => window.clearTimeout(timer);
  }, [phase, round, speak, t]);

  const running = phase === "in" || phase === "out";
  const status =
    phase === "in"
      ? t.breatheIn
      : phase === "out"
        ? t.breatheOut
        : phase === "done"
          ? t.done
          : t.intro;

  return (
    <section className="rounded-3xl bg-white/90 p-5 shadow-md ring-4 ring-emerald-100">
      <div className="flex flex-col items-center gap-4 sm:flex-row">
        <div
          aria-hidden="true"
          className="grid h-32 w-32 shrink-0 place-items-center rounded-full bg-gradient-to-br from-emerald-100 via-sky-100 to-white ring-4 ring-emerald-50"
          style={{
            transform: still || phase !== "in" ? "scale(1)" : "scale(1.18)",
            transition: still ? "none" : `transform ${PHASE_MS}ms ease-in-out`,
          }}
        >
          <CloudPuppy size={84} />
        </div>
        <div className="text-center sm:text-left">
          <h2 className="text-xl font-extrabold text-emerald-700">{t.title}</h2>
          <p aria-live="polite" className="mt-2 text-base font-semibold leading-relaxed text-sky-900/80">
            {status}
          </p>
          {running && (
            <p className="mt-2 flex items-center justify-center gap-2 sm:justify-start">
              <span className="sr-only">{t.round(round)}</span>
              {Array.from({ length: ROUNDS }, (_, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 rounded-full ring-2 ring-emerald-200 ${
                    i < round ? "bg-emerald-400" : "bg-white"
                  }`}
                />
              ))}
            </p>
          )}
          <button
            type="button"
            onClick={running ? stop : start}
            className="mt-3 min-h-12 rounded-full bg-emerald-500 px-5 py-2 text-base font-extrabold text-white shadow-[0_3px_0_#059669] ring-2 ring-emerald-200 transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400 active:scale-95"
          >
            {running ? t.stop : phase === "done" ? t.again : t.start}
          </button>
        </div>
      </div>
    </section>
  );
}
