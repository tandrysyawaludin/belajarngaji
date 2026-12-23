"use client";

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useLocale, useStrings } from "@/components/LocaleProvider";
import type { Locale } from "@/lib/i18n";
import {
  clearHistory,
  deleteEntry,
  readHistory,
  subscribeHistory,
  type HistoryEntry,
} from "@/lib/history";
import { CloudPuppy } from "./CloudPuppy";

function useHistory(): HistoryEntry[] {
  const subscribe = useCallback(
    (cb: () => void) => subscribeHistory(cb),
    [],
  );
  const getSnapshot = useCallback(() => readHistory(), []);
  const getServerSnapshot = useCallback((): HistoryEntry[] => [], []);
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/**
 * Awan's celebration summary: one star per finished game (stars only ever
 * grow, never go down), a gentle encouragement, and a read-aloud summary so
 * younger kids can hear their progress. Nothing new is stored — the stars
 * are counted from the history already on this device.
 */
const T = {
  id: {
    totalTitle: "📊 Total bermain",
    correctSuffix: "benar",
    sessionsSuffix: "sesi permainan",
    noDetails: "Tidak ada detail jawaban.",
    deleteEntry: "Hapus catatan ini",
    cheer: "🌟 Hebat! Setiap permainan membuatmu makin pintar.",
    starsLabel: (n: number) => `${n} bintang dari permainan yang selesai`,
    listen: "🔊 Dengarkan Ringkasanku",
    speaking: "⏸ Sedang dibacakan… ketuk untuk berhenti",
    speechLang: "id-ID",
    summary: (sessions: number, right: number, total: number) =>
      `Hebat! Kamu sudah menyelesaikan ${sessions} permainan dan menjawab ${right} dari ${total} soal dengan benar. Terus semangat belajar ya!`,
  },
  en: {
    totalTitle: "📊 Total Played",
    correctSuffix: "correct",
    sessionsSuffix: "game sessions",
    noDetails: "No answer details.",
    deleteEntry: "Delete this entry",
    cheer: "🌟 Great job! Every game makes you smarter.",
    starsLabel: (n: number) => `${n} stars from finished games`,
    listen: "🔊 Listen to My Summary",
    speaking: "⏸ Reading aloud… tap to stop",
    speechLang: "en-US",
    summary: (sessions: number, right: number, total: number) =>
      `Great job! You have finished ${sessions} games and answered ${right} out of ${total} questions correctly. Keep up the great learning!`,
  },
  ja: {
    totalTitle: "📊 合計プレイ",
    correctSuffix: "正解",
    sessionsSuffix: "ゲームセッション",
    noDetails: "回答の詳細はありません。",
    deleteEntry: "この記録を削除",
    cheer: "🌟 すごい！あそぶたびにかしこくなるよ。",
    starsLabel: (n: number) => `おわったゲームのほし ${n} こ`,
    listen: "🔊 まとめをきく",
    speaking: "⏸ よんでいるよ… とめるにはタップ",
    speechLang: "ja-JP",
    summary: (sessions: number, right: number, total: number) =>
      `すごい！${sessions}このゲームをおわらせて、${total}もんのうち${right}もんせいかいしたよ。これからもがんばってね！`,
  },
} as const;

const DATE_LOCALES: Record<Locale, string> = {
  id: "id-ID",
  en: "en-US",
  ja: "ja-JP",
};

function formatTimestamp(ts: number, locale: Locale): string {
  try {
    return new Intl.DateTimeFormat(DATE_LOCALES[locale], {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(ts));
  } catch {
    return new Date(ts).toLocaleString();
  }
}

export function HistoryList() {
  const strings = useStrings();
  const { locale } = useLocale();
  const t = T[locale];
  const entries = useHistory();
  const [openId, setOpenId] = useState<string | null>(null);
  const [canSpeak, setCanSpeak] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    setCanSpeak(typeof window !== "undefined" && "speechSynthesis" in window);
  }, []);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, []);

  // Never leave the summary being read aloud after leaving or switching language.
  useEffect(() => stopSpeaking, [stopSpeaking]);
  useEffect(() => {
    stopSpeaking();
  }, [locale, stopSpeaking]);

  const totals = useMemo(() => {
    if (entries.length === 0) return null;
    let right = 0;
    let total = 0;
    for (const e of entries) {
      right += e.score;
      total += e.total;
    }
    return { sessions: entries.length, right, total };
  }, [entries]);

  const listen = useCallback(() => {
    if (!canSpeak || !totals) return;
    if (speaking) {
      stopSpeaking();
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(
      t.summary(totals.sessions, totals.right, totals.total),
    );
    u.lang = t.speechLang;
    u.rate = 0.95;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    synth.speak(u);
    setSpeaking(true);
  }, [canSpeak, speaking, stopSpeaking, t, totals]);

  if (entries.length === 0) {
    return (
      <article className="flex flex-col items-center gap-4 rounded-3xl bg-white/90 p-10 text-center shadow ring-2 ring-sky-200">
        <span className="floaty flex h-32 w-32 items-center justify-center rounded-full bg-sky-100 shadow-inner ring-4 ring-white">
          <CloudPuppy size={110} />
        </span>
        <p className="text-lg font-extrabold text-sky-700">
          {strings.historyEmpty}
        </p>
        <p className="text-sm font-semibold text-sky-900/80">
          {strings.historyEmptyHint}
        </p>
        <Link
          href="/games"
          className="mt-2 inline-flex min-h-14 items-center rounded-full bg-sky-100 px-7 text-lg font-extrabold text-sky-700 shadow-sm ring-2 ring-sky-200 transition hover:brightness-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 active:scale-95"
        >
          🎮 {strings.navGames}
        </Link>
      </article>
    );
  }

  const handleClear = () => {
    if (typeof window !== "undefined" && !window.confirm(strings.historyClearConfirm)) {
      return;
    }
    clearHistory();
  };

  return (
    <div className="flex flex-col gap-4">
      {totals && (
        <section className="rounded-[2rem] bg-gradient-to-br from-amber-100 via-white to-sky-100 p-5 text-sky-700 shadow ring-4 ring-white/70">
          <div className="flex items-center gap-4">
            <span className="floaty shrink-0">
              <CloudPuppy size={72} />
            </span>
            <div className="min-w-0">
              <p className="text-base font-extrabold">{t.cheer}</p>
              <p
                className="mt-1 text-2xl leading-snug"
                role="img"
                aria-label={t.starsLabel(totals.sessions)}
              >
                {"⭐".repeat(Math.min(totals.sessions, 10))}
                {totals.sessions > 10 && (
                  <span className="text-base font-extrabold">
                    {" "}+{totals.sessions - 10}
                  </span>
                )}
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-bold opacity-80">{t.totalTitle}</p>
              <p className="mt-1 text-3xl font-extrabold">
                {totals.right}
                <span className="text-base opacity-70">/{totals.total} {t.correctSuffix}</span>
              </p>
              <p className="text-sm font-semibold opacity-70">
                {totals.sessions} {t.sessionsSuffix}
              </p>
            </div>
            {canSpeak && (
              <button
                type="button"
                onClick={listen}
                className="btn-candy btn-candy-white inline-flex min-h-14 items-center rounded-full px-6 text-lg font-extrabold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
              >
                {speaking ? t.speaking : t.listen}
              </button>
            )}
          </div>
        </section>
      )}

      <ul className="flex flex-col gap-3">
        {entries.map((entry) => {
          const open = openId === entry.id;
          const pct = entry.total ? Math.round((entry.score / entry.total) * 100) : 0;
          return (
            <li
              key={entry.id}
              className="rounded-3xl bg-white/95 p-4 shadow ring-2 ring-sky-200"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sky-100 text-2xl shadow-sm ring-2 ring-sky-200"
                    aria-hidden="true"
                  >
                    🎮
                  </span>
                  <div className="min-w-0">
                    <p className="text-base font-extrabold text-sky-700">
                      {entry.gameLabel}
                    </p>
                    <p className="text-xs font-semibold text-sky-900/70">
                      {formatTimestamp(entry.timestamp, locale)}
                      {entry.scopeNumbers && entry.scopeNumbers.length > 0 && (
                        <>
                          {" "}•{" "}
                          {strings.historyScopeNote.replace(
                            "{n}",
                            String(entry.scopeNumbers.length),
                          )}
                        </>
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-sky-100 px-3 py-1.5 text-sm font-extrabold text-sky-700 ring-2 ring-sky-200">
                    {entry.score}/{entry.total}{" "}
                    <span className="text-xs font-bold text-sky-700">
                      ({pct}%)
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : entry.id)}
                    className="inline-flex min-h-12 items-center rounded-full bg-sky-100 px-5 text-sm font-extrabold text-sky-700 shadow-sm transition hover:bg-sky-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 active:scale-95"
                    aria-expanded={open}
                  >
                    {open ? strings.historyDetailHide : strings.historyDetailToggle}
                  </button>
                </div>
              </div>

              {open && (
                <div className="mt-4 border-t border-sky-200 pt-4">
                  {entry.answers.length === 0 ? (
                    <p className="text-sm font-semibold text-sky-900/70">
                      {t.noDetails}
                    </p>
                  ) : (
                    <ol className="flex flex-col gap-2">
                      {entry.answers.map((ans, i) => (
                        <li
                          key={i}
                          className={`rounded-2xl p-3 ring-2 ${
                            ans.correct
                              ? "bg-sky-100 ring-sky-200"
                              : "bg-red-50 ring-red-200"
                          }`}
                        >
                          <p className="flex items-start gap-2 text-sm font-extrabold">
                            <span
                              className={
                                ans.correct ? "text-sky-700" : "text-red-700"
                              }
                              aria-hidden="true"
                            >
                              {ans.correct ? "✅" : "❌"}
                            </span>
                            <span className="text-sky-700">
                              {i + 1}. {ans.prompt}
                            </span>
                          </p>
                          <p className="mt-1 text-sm font-semibold text-sky-900/80">
                            <span className="text-sky-700">
                              {strings.historyYourAnswer}:{" "}
                            </span>
                            <span
                              className={
                                ans.correct
                                  ? "text-sky-700"
                                  : "text-red-800 line-through decoration-2"
                              }
                            >
                              {ans.yourAnswer}
                            </span>
                          </p>
                          {!ans.correct && (
                            <p className="mt-0.5 text-sm font-semibold text-sky-700">
                              <span className="text-sky-700">
                                {strings.historyCorrectAnswer}:{" "}
                              </span>
                              {ans.correctAnswer}
                            </p>
                          )}
                        </li>
                      ))}
                    </ol>
                  )}
                  <div className="mt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={() => deleteEntry(entry.id)}
                      className="inline-flex min-h-12 items-center rounded-full bg-white px-5 text-sm font-bold text-sky-700 ring-2 ring-sky-200 transition hover:bg-sky-100 hover:text-sky-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 active:scale-95"
                    >
                      {t.deleteEntry}
                    </button>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={handleClear}
          className="inline-flex min-h-12 items-center rounded-full bg-white px-6 text-base font-bold text-sky-700 ring-2 ring-sky-200 transition hover:bg-sky-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 active:scale-95"
        >
          🧹 {strings.historyClearAll}
        </button>
      </div>
    </div>
  );
}
