"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useLocale, useStrings } from "@/components/LocaleProvider";
import { GAME_CARD_DEFS } from "@/lib/games";

/**
 * Awan's Daily Mission: one small, finite mission per day (a rotating game),
 * with a collectible star sticker for finishing it. Inspired by the daily
 * challenge + collectible mechanics kids love, but gentle: a missed day is
 * just an empty cloud — no streak to lose, no guilt, nothing to buy.
 * State is a tiny localStorage record (pending day + up to 30 sticker days).
 */

const STORAGE_KEY = "belajarngaji:daily-mission:v1";

// Each day earns a different collectible sticker (deterministic by date, so
// the album always shows the same sticker for the same day).
const STICKERS = ["⭐", "🌙", "☁️", "🌈", "🎀", "🍓", "🧁"] as const;

function stickerFor(day: string): string {
  const n = Math.floor(
    Date.UTC(Number(day.slice(0, 4)), Number(day.slice(5, 7)) - 1, Number(day.slice(8, 10))) /
      86_400_000,
  );
  return STICKERS[((n % STICKERS.length) + STICKERS.length) % STICKERS.length];
}

const T = {
  id: {
    title: "Misi Hari Ini dari Awan",
    intro: (game: string) => `Hari ini Awan memilih: ${game}. Main sebentar, lalu kumpulkan stiker barumu!`,
    play: "▶ Mulai Misi",
    playAgain: "▶ Main Lagi",
    collect: "⭐ Aku Sudah Selesai! Ambil Stiker",
    collected: "Hebat! Stiker hari ini sudah terkumpul. Sampai jumpa di misi besok!",
    listen: "🔊 Dengarkan",
    speaking: "⏸ Sedang dibacakan… ketuk untuk berhenti",
    weekLabel: "Stiker 7 hari terakhir",
    album: "📖 Album Stikerku",
    albumCount: (n: number) => `Kamu sudah mengumpulkan ${n} stiker. Terus semangat!`,
    albumEmpty: "Belum ada stiker. Selesaikan misi hari ini untuk stiker pertamamu!",
    stickerOn: (d: string) => `Stiker tanggal ${d}`,
    speechLang: "id-ID",
  },
  en: {
    title: "Today's Mission from Awan",
    intro: (game: string) => `Today Awan picked: ${game}. Play for a little while, then collect your new sticker!`,
    play: "▶ Start Mission",
    playAgain: "▶ Play Again",
    collect: "⭐ I Finished! Collect My Sticker",
    collected: "Great job! Today's sticker is collected. See you at tomorrow's mission!",
    listen: "🔊 Listen",
    speaking: "⏸ Reading aloud… tap to stop",
    weekLabel: "Stickers from the last 7 days",
    album: "📖 My Sticker Album",
    albumCount: (n: number) => `You have collected ${n} sticker${n === 1 ? "" : "s"}. Keep going!`,
    albumEmpty: "No stickers yet. Finish today's mission for your first sticker!",
    stickerOn: (d: string) => `Sticker from ${d}`,
    speechLang: "en-US",
  },
  ja: {
    title: "今日のあわんミッション",
    intro: (game: string) => `今日あわんが選んだのは「${game}」。少し遊んで、新しいシールをもらおう！`,
    play: "▶ ミッション開始",
    playAgain: "▶ もう一度あそぶ",
    collect: "⭐ おわったよ！シールをもらう",
    collected: "すごい！今日のシールをゲット。明日のミッションで会おうね！",
    listen: "🔊 きいてみる",
    speaking: "⏸ よんでいるよ… とめるにはタップ",
    weekLabel: "この7日間のシール",
    album: "📖 わたしのシール帳",
    albumCount: (n: number) => `シールを${n}まい集めたよ。その調子！`,
    albumEmpty: "まだシールがないよ。今日のミッションで最初のシールをもらおう！",
    stickerOn: (d: string) => `${d}のシール`,
    speechLang: "ja-JP",
  },
} as const;

interface MissionState {
  pending: string | null;
  stickers: string[];
}

function dayKey(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${m}-${d}`;
}

function readState(): MissionState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { pending: null, stickers: [] };
    const parsed = JSON.parse(raw) as Partial<MissionState>;
    return {
      pending: typeof parsed.pending === "string" ? parsed.pending : null,
      stickers: Array.isArray(parsed.stickers)
        ? parsed.stickers.filter((s): s is string => typeof s === "string").slice(-30)
        : [],
    };
  } catch {
    return { pending: null, stickers: [] };
  }
}

function writeState(state: MissionState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* private mode — the mission simply won't remember today */
  }
}

export function DailyMission() {
  const { locale } = useLocale();
  const strings = useStrings();
  const t = T[locale];
  // Date-dependent bits resolve after mount so server and phone timezones
  // can never disagree during hydration.
  const [today, setToday] = useState<string | null>(null);
  const [state, setState] = useState<MissionState>({ pending: null, stickers: [] });
  const [speaking, setSpeaking] = useState(false);
  const [albumOpen, setAlbumOpen] = useState(false);

  useEffect(() => {
    setToday(dayKey(new Date()));
    setState(readState());
  }, []);

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  const game =
    today === null
      ? null
      : GAME_CARD_DEFS[
          Math.floor(
            Date.UTC(
              Number(today.slice(0, 4)),
              Number(today.slice(5, 7)) - 1,
              Number(today.slice(8, 10)),
            ) / 86_400_000,
          ) % GAME_CARD_DEFS.length
        ];
  const gameTitle = game ? strings[game.titleKey] : "";
  const collectedToday = today !== null && state.stickers.includes(today);
  const startedToday = today !== null && state.pending === today;

  const start = useCallback(() => {
    if (!today) return;
    setState((prev) => {
      const next = { ...prev, pending: today };
      writeState(next);
      return next;
    });
  }, [today]);

  const collect = useCallback(() => {
    if (!today) return;
    setState((prev) => {
      const next: MissionState = {
        pending: null,
        stickers: prev.stickers.includes(today)
          ? prev.stickers
          : [...prev.stickers, today].slice(-30),
      };
      writeState(next);
      return next;
    });
  }, [today]);

  const listen = useCallback(() => {
    if (!("speechSynthesis" in window) || !gameTitle) return;
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    synth.cancel();
    const u = new SpeechSynthesisUtterance(
      `${t.title}. ${t.intro(gameTitle)} ${t.albumCount(state.stickers.length)}`,
    );
    u.lang = t.speechLang;
    u.rate = 0.95;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    synth.speak(u);
    setSpeaking(true);
  }, [gameTitle, speaking, state.stickers.length, t]);

  const last7 =
    today === null
      ? []
      : Array.from({ length: 7 }, (_, i) => {
          const d = new Date(`${today}T12:00:00`);
          d.setDate(d.getDate() - (6 - i));
          return dayKey(d);
        });

  return (
    <section className="rounded-[2rem] bg-gradient-to-br from-amber-100 via-white to-sky-100 p-5 shadow-lg ring-4 ring-white/70 sm:p-6">
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white/70 text-3xl shadow-inner ring-2 ring-amber-200"
        >
          {game ? game.emoji : "⭐"}
        </span>
        <div className="min-w-0">
          <h2 className="text-xl font-extrabold text-sky-700 sm:text-2xl">{t.title}</h2>
          {game && (
            <p className="mt-1 text-base font-semibold leading-snug text-sky-900/80">
              {collectedToday ? t.collected : t.intro(gameTitle)}
            </p>
          )}
        </div>
      </div>

      {game && (
        <>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href={game.href}
              onClick={start}
              className="inline-flex min-h-12 items-center rounded-full bg-sky-500 px-6 py-3 text-lg font-extrabold text-white shadow-md transition hover:bg-sky-600 active:scale-95"
            >
              {collectedToday || startedToday ? t.playAgain : t.play}
            </Link>
            {startedToday && !collectedToday && (
              <button
                type="button"
                onClick={collect}
                className="inline-flex min-h-12 items-center rounded-full bg-amber-400 px-6 py-3 text-lg font-extrabold text-amber-950 shadow-md transition hover:bg-amber-300 active:scale-95"
              >
                {t.collect}
              </button>
            )}
            <button
              type="button"
              onClick={listen}
              className="inline-flex min-h-12 items-center rounded-full bg-white/80 px-5 py-3 text-base font-extrabold text-sky-700 shadow ring-2 ring-sky-100 transition active:scale-95"
            >
              {speaking ? t.speaking : t.listen}
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2" aria-label={t.weekLabel}>
            {last7.map((day) => (
              <span
                key={day}
                aria-hidden="true"
                className={`grid h-9 w-9 place-items-center rounded-full text-lg ring-2 ${
                  state.stickers.includes(day)
                    ? "bg-amber-200 ring-amber-300"
                    : "bg-white/60 ring-sky-100"
                }`}
              >
                {state.stickers.includes(day) ? stickerFor(day) : "☁️"}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setAlbumOpen((v) => !v)}
            aria-expanded={albumOpen}
            className="mt-4 inline-flex min-h-12 items-center rounded-full bg-white/80 px-5 py-3 text-base font-extrabold text-sky-700 shadow ring-2 ring-sky-100 transition active:scale-95"
          >
            {t.album} ({state.stickers.length})
          </button>

          {albumOpen && (
            <div className="mt-3 rounded-3xl bg-white/70 p-4 ring-2 ring-sky-100">
              <p className="text-base font-bold text-sky-900/80">
                {state.stickers.length === 0
                  ? t.albumEmpty
                  : t.albumCount(state.stickers.length)}
              </p>
              {state.stickers.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {[...state.stickers].reverse().map((day) => (
                    <span
                      key={day}
                      role="img"
                      aria-label={t.stickerOn(day)}
                      title={day}
                      className="grid h-12 w-12 place-items-center rounded-2xl bg-amber-100 text-2xl ring-2 ring-amber-200"
                    >
                      {stickerFor(day)}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
}
