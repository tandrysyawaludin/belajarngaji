"use client";

import Link from "next/link";
import type { IqraPage } from "@/lib/iqra";
import { useLocale, useStrings } from "@/components/LocaleProvider";
import { iqraPageL10n } from "@/lib/iqra-l10n";

const T = {
  id: {
    pickPage: "Pilih halaman untuk mulai latihan membaca.",
    defaultPageTitle: "Latihan membaca huruf hijaiyah.",
  },
  en: {
    pickPage: "Pick a page to start reading practice.",
    defaultPageTitle: "Hijaiyah letter reading practice.",
  },
  ja: {
    pickPage: "読む練習をはじめるページを選んでね。",
    defaultPageTitle: "ヒジャイヤ文字を読む練習。",
  },
} as const;

interface IqraJilidMenuProps {
  jilid: number;
  pages: readonly IqraPage[];
}

export function IqraJilidMenu({ jilid, pages }: IqraJilidMenuProps) {
  const strings = useStrings();
  const { locale } = useLocale();
  const t = T[locale];
  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-[2rem] bg-white/85 p-6 shadow-lg ring-4 ring-sky-200">
        <Link
          href="/iqra"
          className="inline-flex rounded-full bg-sky-100 px-4 py-2 text-sm font-extrabold text-sky-700 transition hover:bg-sky-100 active:scale-95"
        >
          ← {strings.iqraBackToIqra}
        </Link>
        <h1 className="mt-4 text-3xl font-extrabold text-sky-700 sm:text-4xl">
          {strings.iqraJilid} {jilid}
        </h1>
        <p className="mt-2 text-base font-semibold text-slate-700">
          {t.pickPage}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pages.map((page) => (
          <Link
            key={page.page}
            href={`/iqra/jilid-${jilid}/halaman-${page.page}`}
            className="group rounded-3xl bg-gradient-to-br from-white via-sky-50 to-blue-100 p-6 shadow-xl ring-4 ring-white/70 transition hover:scale-[1.02] active:scale-95"
          >
            <p className="text-sm font-extrabold uppercase tracking-wide text-sky-700">
              {strings.iqraJilid} {jilid}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-sky-700">
              {strings.iqraPage} {page.page}
            </h2>
            <p className="mt-3 text-base font-semibold text-slate-700">
              {iqraPageL10n(jilid, page.page, locale)?.title || page.title || t.defaultPageTitle}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
