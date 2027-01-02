"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useLocale, useStrings } from "@/components/LocaleProvider";
import { GAME_CARD_DEFS } from "@/lib/games";
import { CloudPuppy } from "@/components/CloudPuppy";
import { EarnSheet } from "@/components/EarnSheet";

/**
 * "Pick for me": twelve games is a lot to choose from at age five, so Awan
 * can surprise-pick one. Calm, open-ended choice help — no timer, no score,
 * nothing stored; tap again any time for a different surprise.
 */
const T = {
  id: {
    pick: "🎲 Awan, Pilihkan untukku!",
    pickAgain: "🎲 Pilihkan yang Lain",
    picked: (game: string) => `Awan memilih: ${game}!`,
    play: "▶ Main Sekarang",
    listen: "🔊 Dengarkan",
    speaking: "⏸ Sedang dibacakan… ketuk untuk berhenti",
    speechLang: "id-ID",
    shelfTitle: "🌈 Rak Langitku",
    shelfEmpty: "Belum ada karya tersimpan. Buat ruangan, kue, gaya, masjid, atau warna, lalu simpan ke albumnya!",
    shelfCount: (n: number) => n === 1 ? "Kamu sudah menyimpan 1 karya. Hebat!" : `Kamu sudah menyimpan ${n} karya. Hebat!`,
    shelfHint: "Ketuk satu rak untuk melihat albumnya.",
    saved: (n: number) => `${n} tersimpan`,
    gardenTitle: "🌸 Taman Langit Awan",
    gardenGuide: "1️⃣ Jawab pertanyaan  2️⃣ Tanam bunga  3️⃣ Teman langit datang berkunjung!",
    gardenCount: (n: number) => n === 0 ? "Tamannya masih kosong. Tanam bunga pertamamu!" : `Tamannya punya ${n} dari 12 bunga.`,
    gardenFull: "Tamannya penuh dan indah! Masya Allah! 🌈",
    plant: "🌱 Tanam Bunga",
    seedReward: "+1 Benih Bintang",
    newGarden: "🌱 Mulai Taman Baru",
    visitorButterfly: "🦋 Kupu-kupu datang berkunjung!",
    visitorBird: "🐦 Burung kecil ikut berkunjung!",
    visitorRainbow: "🌈 Pelangi muncul di atas taman!",
    emptyPlot: "Petak kosong",
    flowers: ["Bunga merah muda", "Bunga kuning", "Bunga matahari", "Bunga tulip", "Bunga ungu", "Bunga sepatu"],
  },
  en: {
    pick: "🎲 Awan, Pick for Me!",
    pickAgain: "🎲 Pick a Different One",
    picked: (game: string) => `Awan picked: ${game}!`,
    play: "▶ Play Now",
    listen: "🔊 Listen",
    speaking: "⏸ Reading aloud… tap to stop",
    speechLang: "en-US",
    shelfTitle: "🌈 My Sky Shelf",
    shelfEmpty: "No saved creations yet. Make a room, cake, look, mosque, or coloring, then save it to its album!",
    shelfCount: (n: number) => n === 1 ? "You have saved 1 creation. Great job!" : `You have saved ${n} creations. Great job!`,
    shelfHint: "Tap a shelf to see its album.",
    saved: (n: number) => `${n} saved`,
    gardenTitle: "🌸 Awan's Sky Garden",
    gardenGuide: "1️⃣ Answer a question  2️⃣ Plant a flower  3️⃣ Sky friends come to visit!",
    gardenCount: (n: number) => n === 0 ? "The garden is still empty. Plant your first flower!" : `The garden has ${n} of 12 flowers.`,
    gardenFull: "The garden is full and beautiful! Masha Allah! 🌈",
    plant: "🌱 Plant a Flower",
    seedReward: "+1 Star Seed",
    newGarden: "🌱 Start a New Garden",
    visitorButterfly: "🦋 A butterfly came to visit!",
    visitorBird: "🐦 A little bird came to visit too!",
    visitorRainbow: "🌈 A rainbow appeared over the garden!",
    emptyPlot: "Empty plot",
    flowers: ["Pink flower", "Yellow flower", "Sunflower", "Tulip", "Purple flower", "Hibiscus"],
  },
  ja: {
    pick: "🎲 あわん、選んで！",
    pickAgain: "🎲 べつのを選んで",
    picked: (game: string) => `あわんが選んだのは「${game}」！`,
    play: "▶ いま遊ぶ",
    listen: "🔊 きいてみる",
    speaking: "⏸ よんでいるよ… とめるにはタップ",
    speechLang: "ja-JP",
    shelfTitle: "🌈 わたしの そらの たな",
    shelfEmpty: "まだ ほぞんした さくひんは ないよ。へや、ケーキ、スタイル、モスク、ぬりえを つくって、アルバムに ほぞんしよう！",
    shelfCount: (n: number) => `さくひんを ${n}こ ほぞんしたよ。すごい！`,
    shelfHint: "たなを タップすると アルバムが みられるよ。",
    saved: (n: number) => `${n}こ ほぞん`,
    gardenTitle: "🌸 あわんの そらの はなばたけ",
    gardenGuide: "1️⃣ しつもんに こたえる  2️⃣ はなを うえる  3️⃣ そらの ともだちが あそびに くるよ！",
    gardenCount: (n: number) => n === 0 ? "はなばたけは まだ からっぽ。さいしょの はなを うえよう！" : `はなが 12こ中 ${n}こ さいているよ。`,
    gardenFull: "はなばたけが いっぱいで きれい！マシャーアッラー！🌈",
    plant: "🌱 はなを うえる",
    seedReward: "+1 ほしの たね",
    newGarden: "🌱 あたらしい はなばたけ",
    visitorButterfly: "🦋 ちょうちょが あそびに きたよ！",
    visitorBird: "🐦 ことりも あそびに きたよ！",
    visitorRainbow: "🌈 はなばたけの うえに にじが でたよ！",
    emptyPlot: "からっぽの ばしょ",
    flowers: ["ピンクの はな", "きいろい はな", "ひまわり", "チューリップ", "むらさきの はな", "ハイビスカス"],
  },
} as const;

/**
 * "Awan's Sky Garden": answer-first planting — each correct answer earns a
 * star seed that grows one flower in a 12-plot garden kept in one tiny
 * localStorage array. As the garden grows, sky friends come to visit
 * (butterfly, little bird, rainbow): gentle "who turns up" collecting with
 * no timer, no score, and nothing to lose. A full garden can be replanted.
 */
const GARDEN_KEY = "belajarngaji:v2:sky-garden";
const GARDEN_PLOTS = 12;
const FLOWER_EMOJI = ["🌸", "🌼", "🌻", "🌷", "🪻", "🌺"] as const;

function loadGarden(): number[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(GARDEN_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((n): n is number => typeof n === "number" && n >= 0 && n < FLOWER_EMOJI.length)
      .slice(0, GARDEN_PLOTS);
  } catch {
    return [];
  }
}

/**
 * "My Sky Shelf": the five creative games each keep an album of up to 3
 * saved creations. This shelf simply counts what is already saved (nothing
 * new is stored) so a child can see and revisit her creations in one calm
 * place — collectible creations, no score, no streak, nothing to lose.
 */
const SHELF = [
  { href: "/dekorasi", emoji: "🏠", titleKey: "cardDecorateTitle", albumKey: "belajarngaji:v2:room-album" },
  { href: "/bangun-masjid", emoji: "🕌", titleKey: "cardBuildTitle", albumKey: "belajarngaji:v2:mosque-album" },
  { href: "/kue", emoji: "🎂", titleKey: "cardCakeTitle", albumKey: "belajarngaji:v2:cake-album" },
  { href: "/salon", emoji: "🧕", titleKey: "cardSalonTitle", albumKey: "belajarngaji:v2:salon-album" },
  { href: "/mewarnai", emoji: "🖍️", titleKey: "cardColorTitle", albumKey: "belajarngaji:v2:mewarnai-album" },
] as const;

function albumCount(key: string): number {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(key) ?? "[]");
    return Array.isArray(parsed) ? Math.min(parsed.length, 3) : 0;
  } catch {
    return 0;
  }
}

export function GamesContent() {
  const strings = useStrings();
  const { locale } = useLocale();
  const t = T[locale];
  const [pickIndex, setPickIndex] = useState<number | null>(null);
  const [canSpeak, setCanSpeak] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [shelfSpeaking, setShelfSpeaking] = useState(false);
  const [shelfCounts, setShelfCounts] = useState<number[] | null>(null);
  const [garden, setGarden] = useState<number[]>([]);
  const [gardenLoaded, setGardenLoaded] = useState(false);
  const [gardenSpeaking, setGardenSpeaking] = useState(false);
  const [earnOpen, setEarnOpen] = useState(false);

  useEffect(() => {
    setShelfCounts(SHELF.map((item) => albumCount(item.albumKey)));
    setGarden(loadGarden());
    setGardenLoaded(true);
  }, []);

  useEffect(() => {
    setCanSpeak(typeof window !== "undefined" && "speechSynthesis" in window);
  }, []);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    setShelfSpeaking(false);
    setGardenSpeaking(false);
  }, []);

  // Never leave a pick being read aloud after leaving or switching language.
  useEffect(() => stopSpeaking, [stopSpeaking]);
  useEffect(() => {
    stopSpeaking();
  }, [locale, stopSpeaking]);

  const pick = useCallback(() => {
    stopSpeaking();
    setPickIndex((prev) => {
      // Surprise every time: never repeat the game just picked.
      let next = Math.floor(Math.random() * GAME_CARD_DEFS.length);
      if (prev !== null && GAME_CARD_DEFS.length > 1) {
        while (next === prev) {
          next = Math.floor(Math.random() * GAME_CARD_DEFS.length);
        }
      }
      return next;
    });
  }, [stopSpeaking]);

  const pickedGame = pickIndex === null ? null : GAME_CARD_DEFS[pickIndex];

  const listen = useCallback(() => {
    if (!canSpeak || !pickedGame) return;
    if (speaking) {
      stopSpeaking();
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(
      `${t.picked(strings[pickedGame.titleKey])} ${strings[pickedGame.descKey]}`,
    );
    u.lang = t.speechLang;
    u.rate = 0.95;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    synth.speak(u);
    setSpeaking(true);
  }, [canSpeak, pickedGame, speaking, stopSpeaking, strings, t]);

  const shelfTotal = shelfCounts?.reduce((sum, n) => sum + n, 0) ?? 0;
  const shelfSummary =
    shelfTotal > 0 ? `${t.shelfCount(shelfTotal)} ${t.shelfHint}` : t.shelfEmpty;

  const listenShelf = useCallback(() => {
    if (!canSpeak) return;
    if (shelfSpeaking) {
      stopSpeaking();
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    setSpeaking(false);
    const u = new SpeechSynthesisUtterance(`${t.shelfTitle.replace("🌈 ", "")}. ${shelfSummary}`);
    u.lang = t.speechLang;
    u.rate = 0.95;
    u.onend = () => setShelfSpeaking(false);
    u.onerror = () => setShelfSpeaking(false);
    synth.speak(u);
    setShelfSpeaking(true);
  }, [canSpeak, shelfSpeaking, shelfSummary, stopSpeaking, t]);

  const gardenFull = garden.length >= GARDEN_PLOTS;
  const visitors: string[] = [
    garden.length >= 4 ? t.visitorButterfly : null,
    garden.length >= 8 ? t.visitorBird : null,
    gardenFull ? t.visitorRainbow : null,
  ].filter((v): v is NonNullable<typeof v> => v !== null);
  const gardenSummary = gardenFull
    ? `${t.gardenFull} ${visitors.join(" ")}`
    : `${t.gardenCount(garden.length)} ${visitors.join(" ")}`.trim();

  const saveGarden = useCallback((next: number[]) => {
    setGarden(next);
    try {
      window.localStorage.setItem(GARDEN_KEY, JSON.stringify(next));
    } catch {
      // Storage unavailable (private mode): the garden still shows this visit.
    }
  }, []);

  const plantFlower = useCallback(() => {
    setGarden((prev) => {
      if (prev.length >= GARDEN_PLOTS) return prev;
      // A surprise flower each time, never the same as the last one planted.
      let next = Math.floor(Math.random() * FLOWER_EMOJI.length);
      if (prev.length > 0) {
        while (next === prev[prev.length - 1]) {
          next = Math.floor(Math.random() * FLOWER_EMOJI.length);
        }
      }
      const updated = [...prev, next];
      try {
        window.localStorage.setItem(GARDEN_KEY, JSON.stringify(updated));
      } catch {
        // See saveGarden.
      }
      return updated;
    });
  }, []);

  const listenGarden = useCallback(() => {
    if (!canSpeak) return;
    if (gardenSpeaking) {
      stopSpeaking();
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    setSpeaking(false);
    setShelfSpeaking(false);
    const u = new SpeechSynthesisUtterance(
      `${t.gardenTitle.replace("🌸 ", "")}. ${t.gardenGuide} ${gardenSummary}`,
    );
    u.lang = t.speechLang;
    u.rate = 0.95;
    u.onend = () => setGardenSpeaking(false);
    u.onerror = () => setGardenSpeaking(false);
    synth.speak(u);
    setGardenSpeaking(true);
  }, [canSpeak, gardenSpeaking, gardenSummary, stopSpeaking, t]);

  return (
    <div className="flex flex-col gap-5">
      <section className="flex items-center gap-4 rounded-[2rem] bg-white/90 p-5 shadow-md ring-4 ring-sky-100">
        <span className="floaty shrink-0"><CloudPuppy size={76} /></span>
        <div>
          <h1 className="text-2xl font-extrabold text-sky-600 sm:text-3xl">{strings.navGames}</h1>
          <p className="mt-1 text-base font-semibold text-sky-900/70">{strings.gamesIntro}</p>
        </div>
      </section>

      <section
        aria-live="polite"
        className="rounded-[2rem] bg-gradient-to-br from-amber-100 via-white to-sky-100 p-5 text-center shadow-lg ring-4 ring-white/70"
      >
        {pickedGame ? (
          <>
            <p className="text-4xl" aria-hidden="true">{pickedGame.emoji}</p>
            <p className="mt-1 text-2xl font-extrabold text-sky-700">
              {t.picked(strings[pickedGame.titleKey])}
            </p>
            <p className="mt-1 text-base font-semibold text-sky-900/75">
              {strings[pickedGame.descKey]}
            </p>
          </>
        ) : null}
        <div className="mt-3 flex flex-wrap justify-center gap-3">
          {pickedGame && (
            <Link
              href={pickedGame.href}
              className="btn-candy inline-flex min-h-14 items-center rounded-full bg-sky-500 px-7 text-xl font-extrabold text-white"
            >
              {t.play}
            </Link>
          )}
          <button
            type="button"
            onClick={pick}
            className="btn-candy btn-candy-pink inline-flex min-h-14 items-center rounded-full px-7 text-xl font-extrabold text-white"
          >
            {pickedGame ? t.pickAgain : t.pick}
          </button>
          {pickedGame && canSpeak && (
            <button
              type="button"
              onClick={listen}
              className="btn-candy btn-candy-white inline-flex min-h-14 items-center rounded-full px-6 text-lg font-extrabold"
            >
              {speaking ? t.speaking : t.listen}
            </button>
          )}
        </div>
      </section>

      <section
        aria-label={t.shelfTitle}
        className="rounded-[2rem] bg-white/90 p-5 shadow-md ring-4 ring-amber-100"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-extrabold text-sky-700">{t.shelfTitle}</h2>
          {canSpeak && (
            <button
              type="button"
              onClick={listenShelf}
              className="btn-candy btn-candy-white inline-flex min-h-12 items-center rounded-full px-5 text-base font-extrabold"
            >
              {shelfSpeaking ? t.speaking : t.listen}
            </button>
          )}
        </div>
        <p className="mt-1 text-base font-semibold text-sky-900/75" aria-live="polite">
          {shelfCounts === null ? t.shelfHint : shelfSummary}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {SHELF.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-h-24 flex-col items-center justify-center gap-1 rounded-3xl bg-gradient-to-b from-sky-50 to-amber-50 px-2 py-3 text-center shadow-inner ring-2 ring-sky-100 transition hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-8 focus-visible:ring-amber-300 active:scale-95"
            >
              <span className="text-3xl" aria-hidden="true">{item.emoji}</span>
              <span className="text-sm font-extrabold leading-tight text-sky-800">
                {strings[item.titleKey]}
              </span>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-sm font-extrabold text-amber-600 ring-1 ring-amber-200">
                {"⭐".repeat(shelfCounts?.[i] ?? 0) || "☆"} {t.saved(shelfCounts?.[i] ?? 0)}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section
        aria-label={t.gardenTitle}
        className="rounded-[2rem] bg-gradient-to-b from-sky-100 via-white to-emerald-50 p-5 shadow-md ring-4 ring-emerald-100"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-extrabold text-sky-700">{t.gardenTitle}</h2>
          {canSpeak && (
            <button
              type="button"
              onClick={listenGarden}
              className="btn-candy btn-candy-white inline-flex min-h-12 items-center rounded-full px-5 text-base font-extrabold"
            >
              {gardenSpeaking ? t.speaking : t.listen}
            </button>
          )}
        </div>
        <p className="mt-1 text-base font-semibold text-sky-900/75">{t.gardenGuide}</p>
        <div className="mt-3 min-h-10 text-center text-3xl" aria-hidden="true">
          {garden.length >= 4 && <span className="floaty inline-block">🦋</span>}
          {garden.length >= 8 && <span className="floaty inline-block">🐦</span>}
          {gardenFull && <span className="inline-block">🌈</span>}
        </div>
        <div className="grid grid-cols-6 gap-2" role="list" aria-label={t.gardenTitle}>
          {Array.from({ length: GARDEN_PLOTS }, (_, i) => {
            const flower = garden[i];
            return (
              <div
                key={i}
                role="listitem"
                aria-label={flower === undefined ? t.emptyPlot : t.flowers[flower]}
                className="grid min-h-14 place-items-center rounded-2xl bg-emerald-100/70 text-3xl shadow-inner ring-2 ring-emerald-200/70"
              >
                <span aria-hidden="true">{flower === undefined ? "🟤" : FLOWER_EMOJI[flower]}</span>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-center text-base font-bold text-sky-900/80" aria-live="polite">
          {gardenLoaded ? gardenSummary : t.gardenGuide}
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-3">
          {!gardenFull && (
            <button
              type="button"
              onClick={() => { stopSpeaking(); setEarnOpen(true); }}
              className="btn-candy inline-flex min-h-14 items-center rounded-full bg-emerald-500 px-7 text-xl font-extrabold text-white"
            >
              {t.plant}
            </button>
          )}
          {gardenFull && (
            <button
              type="button"
              onClick={() => saveGarden([])}
              className="btn-candy btn-candy-pink inline-flex min-h-14 items-center rounded-full px-7 text-xl font-extrabold text-white"
            >
              {t.newGarden}
            </button>
          )}
        </div>
      </section>

      <EarnSheet
        open={earnOpen}
        rewardLabel={t.seedReward}
        onEarn={plantFlower}
        onClose={() => setEarnOpen(false)}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {GAME_CARD_DEFS.map((c, i) => (
          <Link
            key={c.href}
            href={c.href}
            className={`group relative overflow-hidden rounded-[2rem] bg-gradient-to-br p-6 text-white shadow-xl transition hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-8 focus-visible:ring-amber-300 active:scale-95 ${i === pickIndex ? "ring-8 ring-amber-300" : "ring-4 ring-white/50"} ${c.bg}`}
          >
            <div className="dotted absolute inset-0 opacity-30" aria-hidden="true" />
            <div className="relative flex items-start gap-4">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-white/90 shadow-inner ring-2 ring-white transition group-hover:scale-110"><GameIcon href={c.href} /></span>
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

function GameIcon({ href }: { href: string }) {
  if (href === "/memori") return (<svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true"><rect x="5" y="10" width="24" height="30" rx="5" fill="#7EC8F7" stroke="#2F7FC4" strokeWidth="2.4" transform="rotate(-8 17 25)" /><rect x="20" y="8" width="24" height="30" rx="5" fill="#fff" stroke="#F5A623" strokeWidth="2.4" transform="rotate(7 32 23)" /><text x="32" y="31" textAnchor="middle" fontSize="16" fontWeight="800" fill="#B97A0A">ب</text><path d="M13 17 l1.4 3 3 1.4 -3 1.4 -1.4 3 -1.4 -3 -3 -1.4 3 -1.4Z" fill="#FFD66E" /></svg>);
  if (href === "/hubungkan") return (<svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true"><rect x="4" y="6" width="18" height="18" rx="5" fill="#BFE6FF" stroke="#2F7FC4" strokeWidth="2.2" /><rect x="26" y="24" width="18" height="18" rx="5" fill="#FFF0C2" stroke="#F5A623" strokeWidth="2.2" /><text x="13" y="20" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2F7FC4">ت</text><text x="35" y="38" textAnchor="middle" fontSize="12" fontWeight="800" fill="#B97A0A">ت</text><path d="M22 20 Q30 14 27 25" fill="none" stroke="#FFD66E" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 6" /></svg>);
  if (href === "/mewarnai") return (<svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true"><path d="M10 38 L30 10 l8 8 L18 42 l-9 3 Z" fill="#FFD66E" stroke="#E8A93D" strokeWidth="2.2" strokeLinejoin="round" /><path d="M30 10 l8 8 -5 2 -5 -5 Z" fill="#2FA8C9" /><path d="M10 38 l-1 7 6 -3 Z" fill="#2F7FC4" /><circle cx="38" cy="36" r="5" fill="#3FBFB2" /><circle cx="28" cy="42" r="3.4" fill="#FF6B6B" /></svg>);
  if (href === "/simon") return (<svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true"><path d="M14 5 l2.2 4.8 4.8 2.2 -4.8 2.2 -2.2 4.8 -2.2 -4.8 -4.8 -2.2 4.8 -2.2Z" fill="#FFD66E" stroke="#E8A93D" strokeWidth="1.8" strokeLinejoin="round" /><path d="M37 7 a6 6 0 1 0 2 11 a4.8 4.8 0 1 1 -2 -11Z" fill="#7EC8F7" stroke="#2F7FC4" strokeWidth="1.8" /><path d="M11 33 a6 6 0 1 1 1.4 -11.8 A7.5 7.5 0 0 1 26 20 a5.6 5.6 0 1 1 .8 13 Z" fill="#BDEBFF" stroke="#2FA8C9" strokeWidth="1.8" /><path d="M36 41 c-5 -3.6 -7 -6 -7 -8.8 0 -2.2 1.8 -3.7 3.7 -3.7 1.4 0 2.7.8 3.3 2 .6 -1.2 1.9 -2 3.3 -2 1.9 0 3.7 1.5 3.7 3.7 0 2.8 -2 5.2 -7 8.8Z" fill="#3FBFB2" stroke="#2AA79B" strokeWidth="1.8" strokeLinejoin="round" /></svg>);
  if (href === "/dekorasi") return (<svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true"><path d="M6 22 L24 8 L42 22" fill="none" stroke="#F08BB8" strokeWidth="5" strokeLinecap="round" /><rect x="12" y="22" width="24" height="16" rx="3" fill="#7EC8F7" /><rect x="20" y="28" width="8" height="10" rx="2" fill="#fff" /><path d="M24 12 l1.8 3.8 3.8 1.8 -3.8 1.8 -1.8 3.8 -1.8 -3.8 -3.8 -1.8 3.8 -1.8Z" fill="#FFD66E" /></svg>);
  if (href === "/salon") return (<svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true"><path d="M24 5 Q40 5 40 24 Q40 40 24 43 Q8 40 8 24 Q8 5 24 5 Z" fill="#2FA8C9" stroke="#17708C" strokeWidth="2.6" /><ellipse cx="24" cy="24" rx="9" ry="11" fill="#FFE3C2" /><path d="M15 20 Q24 12 33 20" fill="none" stroke="#17708C" strokeWidth="3" strokeLinecap="round" /><circle cx="14" cy="40" r="4" fill="#FFD66E" /><circle cx="34" cy="40" r="4" fill="#7EC8F7" /></svg>);
  if (href === "/kue") return (<svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true"><rect x="8" y="30" width="32" height="10" rx="3" fill="#F5A623" /><rect x="13" y="21" width="22" height="9" rx="3" fill="#7ED3E8" /><rect x="18" y="13" width="12" height="8" rx="3" fill="#fff" stroke="#2FA8C9" strokeWidth="2" /><path d="M24 5 v4" stroke="#FFD66E" strokeWidth="3" strokeLinecap="round" /><circle cx="24" cy="4" r="2.4" fill="#FF6B6B" /><circle cx="15" cy="34" r="2" fill="#fff" /><circle cx="24" cy="25" r="2" fill="#17708C" /><circle cx="33" cy="34" r="2" fill="#fff" /></svg>);
  if (href === "/huruf-awan") return (<svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true"><path d="M14 34 a8 8 0 1 1 2-15.8 A10 10 0 0 1 35 16 a7.5 7.5 0 1 1 1 18 Z" fill="#7EC8F7" stroke="#2F7FC4" strokeWidth="2.4" /><text x="24" y="31" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff">ب</text></svg>);
  if (href === "/puzzle") return (<svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true"><rect x="6" y="6" width="17" height="17" rx="4" fill="#FFB84D" /><rect x="25" y="6" width="17" height="17" rx="4" fill="#7EC8F7" /><rect x="6" y="25" width="17" height="17" rx="4" fill="#3FBFB2" /><rect x="25" y="25" width="17" height="17" rx="4" fill="#FFC94D" /><path d="M20 34 h5 M34 20 v5" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></svg>);
  return (<svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true"><path d="M10 40 V26 a14 12 0 0 1 28 0 V40 Z" fill="#3FBFB2" /><rect x="6" y="38" width="36" height="5" rx="2" fill="#2F7FC4" /><path d="M27 8 a5.5 5.5 0 1 0 3.4 9.4 A4.4 4.4 0 1 1 27 8Z" fill="#FFD66E" /><rect x="20" y="30" width="8" height="9" rx="4" fill="#fff" /></svg>);
}
