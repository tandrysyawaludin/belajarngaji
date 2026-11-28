"use client";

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

export function SurahListContent({ surahs }: { surahs: Surah[] }) {
  const strings = useStrings();
  const { locale } = useLocale();

  return (
    <div className="flex flex-col gap-5">
      <section className="rounded-3xl bg-white/90 p-5 shadow-md ring-2 ring-sky-200">
        <h1 className="text-2xl font-extrabold text-sky-700 sm:text-3xl">{strings.navSurah}</h1>
        <p className="mt-1 text-base font-semibold text-sky-900/70">{strings.seoSurahListBlurb}</p>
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
