"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocale, useStrings } from "@/components/LocaleProvider";
import { CloudPuppy } from "@/components/CloudPuppy";
import { DailyMission } from "@/components/DailyMission";
import { BreathingBreak } from "@/components/BreathingBreak";

/**
 * Awan's winter scarf: tap Awan to dress up — each tap cycles the scarf
 * color (last stop: no scarf). Pure SVG, one tiny localStorage value, no
 * animation added, so it stays light on a phone. Winter-sky only.
 */
const SCARF_COLORS = ["#2FA8C9", "#3EC6A7", "#FFC94D", "#5EB2F2", "#A78BFA", "#FF8FBF", null] as const;
const SCARF_KEY = "belajarngaji:awan-scarf:v2";

const SCARF_T = {
  id: {
    hint: "🧣 Ketuk Awan untuk ganti warna syal!",
    tap: "Ketuk Awan untuk mengganti warna syal musim dingin Awan",
    colors: ["syal toska", "syal hijau mint", "syal kuning cerah", "syal biru langit", "syal ungu lembut", "syal merah muda", "tanpa syal"],
  },
  en: {
    hint: "🧣 Tap Awan to change the scarf color!",
    tap: "Tap Awan to change Awan's winter scarf color",
    colors: ["teal scarf", "mint-green scarf", "sunny yellow scarf", "sky-blue scarf", "soft purple scarf", "pink scarf", "no scarf"],
  },
  ja: {
    hint: "🧣 アワンをタップしてマフラーの色を変えよう！",
    tap: "アワンをタップして冬のマフラーの色を変える",
    colors: ["あおみどりのマフラー", "ミントグリーンのマフラー", "きいろのマフラー", "そらいろのマフラー", "うすむらさきのマフラー", "ピンクのマフラー", "マフラーなし"],
  },
} as const;

const cards = [
  { href: "/surah", titleKey: "cardSurahTitle" as const, descKey: "cardSurahDesc" as const, bg: "from-sky-300 to-blue-400", emoji: "📖" },
  { href: "/iqra", titleKey: "cardIqraTitle" as const, descKey: "cardIqraDesc" as const, bg: "from-teal-300 to-sky-400", emoji: "🕌" },
  { href: "/games", titleKey: "cardGamesTitle" as const, descKey: "cardGamesDesc" as const, bg: "from-amber-300 to-orange-300", emoji: "🎮" },
  { href: "/riwayat", titleKey: "cardHistoryTitle" as const, descKey: "cardHistoryDesc" as const, bg: "from-violet-300 to-sky-300", emoji: "📊" },
  { href: "/kisah-nabi", titleKey: "cardProphetsTitle" as const, descKey: "cardProphetsDesc" as const, bg: "from-amber-300 to-orange-300", emoji: "📖" },
  { href: "/tuntunan-sholat", titleKey: "cardPrayerTitle" as const, descKey: "cardPrayerDesc" as const, bg: "from-emerald-300 to-teal-400", emoji: "🕌" },
] as const;

export function HomeContent() {
  const strings = useStrings();
  const { locale } = useLocale();
  const scarfT = SCARF_T[locale];
  // Starts on the teal scarf for server + first paint, then restores the
  // child's last pick after mount (no hydration mismatch).
  const [scarf, setScarf] = useState(0);

  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem(SCARF_KEY));
      if (Number.isInteger(saved) && saved >= 0 && saved < SCARF_COLORS.length) {
        setScarf(saved);
      }
    } catch {
      /* private mode — the scarf simply starts teal each visit */
    }
  }, []);

  const cycleScarf = () => {
    setScarf((prev) => {
      const next = (prev + 1) % SCARF_COLORS.length;
      try {
        window.localStorage.setItem(SCARF_KEY, String(next));
      } catch {
        /* ignore — dress-up still works for this visit */
      }
      return next;
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-sky-200 via-white to-emerald-50 p-6 shadow-lg ring-4 ring-white/70 sm:p-8">
        <div className="dotted absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative flex flex-col items-center gap-4 sm:flex-row">
          <div className="flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={cycleScarf}
              aria-label={scarfT.tap}
              className="floaty rounded-full transition active:scale-95"
            >
              <CloudPuppy size={170} scarfColor={SCARF_COLORS[scarf]} />
            </button>
            <p className="rounded-full bg-white/80 px-3 py-1 text-sm font-bold text-sky-600 shadow-sm">
              {scarfT.hint}
            </p>
            <span aria-live="polite" className="sr-only">
              {scarfT.colors[scarf]}
            </span>
          </div>
          <div className="text-center sm:text-left">
            <p className="text-base font-bold text-sky-500">{strings.homeHello}</p>
            <h1 className="mt-1 text-3xl font-extrabold text-sky-700 sm:text-4xl">
              {strings.siteTitle} <span className="text-2xl sm:text-3xl">✨</span>
            </h1>
            <p className="mt-2 text-lg font-semibold text-sky-900/80">{strings.homeIntro}</p>
          </div>
        </div>
      </section>

      <DailyMission />

      <BreathingBreak />

      <section className="rounded-3xl bg-white/90 p-5 shadow-md ring-4 ring-sky-100">
        <h2 className="text-xl font-extrabold text-sky-700">{strings.homeSectionTitle}</h2>
        <p className="mt-2 text-base font-semibold leading-relaxed text-sky-900/80">
          {strings.seoHomeBlurb}
        </p>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className={`group relative overflow-hidden rounded-[2rem] bg-gradient-to-br p-6 text-white shadow-xl ring-4 ring-white/50 transition hover:scale-[1.02] active:scale-95 ${c.bg}`}
          >
            <div className="dotted absolute inset-0 opacity-30" aria-hidden="true" />
            <div className="relative flex items-start gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white/35 text-3xl shadow-inner ring-2 ring-white/70 transition group-hover:scale-110">{c.emoji}</span>
              <div>
                <h2 className="text-2xl font-extrabold drop-shadow-sm">{strings[c.titleKey]}</h2>
                <p className="mt-2 text-base font-semibold leading-snug text-white/95">{strings[c.descKey]}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
