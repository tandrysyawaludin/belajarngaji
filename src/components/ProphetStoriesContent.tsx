"use client";

import { useCallback, useEffect, useState } from "react";
import { CloudPuppy } from "@/components/CloudPuppy";
import { ProphetArt } from "@/components/ProphetArt";
import { useLocale } from "@/components/LocaleProvider";
import { PROPHETS, type Locale } from "@/data/prophets";

const T = {
  id: {
    kicker: "Cerita seru untuk anak saleh ✨",
    title: "📖 Kisah Para Nabi",
    intro: "Yuk berkenalan dengan para nabi utusan Allah, dari yang pertama sampai yang terakhir!",
    strip: "Dari Nabi Adam sampai Nabi Muhammad ﷺ — 25 nabi yang wajib kita kenal",
    guideTitle: "Cara Membaca Bareng Awan",
    guideSteps: [
      { icon: "👆", text: "Ketuk satu nama nabi untuk membuka ceritanya." },
      { icon: "🎧", text: "Baca pelan-pelan, atau ketuk tombol Dengarkan Cerita." },
      { icon: "🌟", text: "Pikirkan pelajaran baiknya. Tidak perlu buru-buru!" },
    ],
    menuTitle: "🧭 Menu 25 Nabi",
    menuHint: "Ketuk satu nama untuk langsung ke ceritanya 👇",
    listenGuide: "🔊 Dengarkan Panduan",
    listenLabel: "🔊 Dengarkan Cerita",
    prophetPrefix: "Nabi",
    storyOf: (name: string) => `Kisah Nabi ${name}.`,
    speaking: "⏸ Sedang dibacakan… ketuk untuk berhenti",
    bookTitle: "📚 Baca Buku Aslinya — untuk Ayah & Bunda",
    bookText: "Kalau Ayah dan Bunda mau membaca buku lengkapnya, bukunya bisa dibuka di sini.",
    openBook: "📖 Buka Buku",
    closeBook: "📕 Tutup Buku",
    bookIframeTitle: "Buku Kisah Para Nabi dan Rasul di archive.org",
    sourceBefore: "Sumber bacaan untuk Ayah/Bunda: ",
    sourceLink: "Kisah Para Nabi dan Rasul di archive.org",
    speechLang: "id-ID",
  },
  en: {
    kicker: "Fun stories for pious kids ✨",
    title: "📖 Stories of the Prophets",
    intro: "Let's get to know Allah's prophets, from the very first to the very last!",
    strip: "From Prophet Adam to Prophet Muhammad ﷺ — 25 prophets we should know",
    guideTitle: "How to Read with Awan",
    guideSteps: [
      { icon: "👆", text: "Tap one prophet's name to open the story." },
      { icon: "🎧", text: "Read slowly, or tap the Listen to the Story button." },
      { icon: "🌟", text: "Think about the good lesson. No need to hurry!" },
    ],
    menuTitle: "🧭 Menu: 25 Prophets",
    menuHint: "Tap a name to jump straight to the story 👇",
    listenGuide: "🔊 Listen to the Guide",
    listenLabel: "🔊 Listen to the Story",
    prophetPrefix: "Prophet",
    storyOf: (name: string) => `The story of Prophet ${name}.`,
    speaking: "⏸ Reading aloud… tap to stop",
    bookTitle: "📚 Read the Original Book — for Moms & Dads",
    bookText: "If Mom and Dad want to read the complete book, it can be opened here.",
    openBook: "📖 Open the Book",
    closeBook: "📕 Close the Book",
    bookIframeTitle: "The book Kisah Para Nabi dan Rasul on archive.org",
    sourceBefore: "Reading source for Moms/Dads: ",
    sourceLink: "Kisah Para Nabi dan Rasul on archive.org",
    speechLang: "en-US",
  },
  ja: {
    kicker: "よい子のための楽しいお話 ✨",
    title: "📖 預言者たちのお話",
    intro: "最初から最後まで、アッラーの預言者たちと知り合いになろう！",
    strip: "預言者アダムから預言者ムハンマド ﷺ まで — 知っておきたい25人の預言者",
    guideTitle: "あわんといっしょに読もう",
    guideSteps: [
      { icon: "👆", text: "預言者の名前をひとつタップして、お話を開こう。" },
      { icon: "🎧", text: "ゆっくり読むか、「お話を聞く」ボタンをタップしよう。" },
      { icon: "🌟", text: "よい教えを考えてみよう。急がなくて大丈夫！" },
    ],
    menuTitle: "🧭 25人の預言者メニュー",
    menuHint: "名前をタップすると、お話にすぐ移動するよ 👇",
    listenGuide: "🔊 ガイドを聞く",
    listenLabel: "🔊 お話を聞く",
    prophetPrefix: "預言者",
    storyOf: (name: string) => `預言者${name}のお話。`,
    speaking: "⏸ 読み上げ中… タップで止める",
    bookTitle: "📚 原本の本を読む — お父さん・お母さんへ",
    bookText: "お父さんとお母さんが完全な本を読みたいときは、ここで開けます。",
    openBook: "📖 本を開く",
    closeBook: "📕 本を閉じる",
    bookIframeTitle: "archive.org の本「Kisah Para Nabi dan Rasul」",
    sourceBefore: "お父さん・お母さん向けの出典：",
    sourceLink: "archive.org の「Kisah Para Nabi dan Rasul」",
    speechLang: "ja-JP",
  },
} as const;

export function ProphetStoriesContent() {
  const { locale } = useLocale();
  const loc = locale as Locale;
  const t = T[loc];
  const [openN, setOpenN] = useState<number | null>(null);
  const [showBook, setShowBook] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  const [speakingN, setSpeakingN] = useState<number | null>(null);
  const [guideSpeaking, setGuideSpeaking] = useState(false);

  useEffect(() => {
    setCanSpeak(typeof window !== "undefined" && "speechSynthesis" in window);
  }, []);

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingN(null);
    setGuideSpeaking(false);
  }, []);

  // Never leave a story being read aloud after leaving the page.
  useEffect(() => stopSpeech, [stopSpeech]);
  useEffect(() => {
    stopSpeech();
  }, [locale, stopSpeech]);

  const listen = useCallback(
    (n: number, name: string, story: string[], lesson: string) => {
      if (!canSpeak) return;
      const synth = window.speechSynthesis;
      if (speakingN === n) {
        stopSpeech();
        return;
      }
      synth.cancel();
      setGuideSpeaking(false);
      const parts = [t.storyOf(name), ...story, lesson];
      parts.forEach((part, i) => {
        const u = new SpeechSynthesisUtterance(part);
        u.lang = t.speechLang;
        u.rate = 0.95;
        if (i === parts.length - 1) {
          u.onend = () => setSpeakingN(null);
          u.onerror = () => setSpeakingN(null);
        }
        synth.speak(u);
      });
      setSpeakingN(n);
    },
    [canSpeak, speakingN, stopSpeech, t],
  );

  const listenGuide = useCallback(() => {
    if (!canSpeak) return;
    if (guideSpeaking) {
      stopSpeech();
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    setSpeakingN(null);
    const parts = [t.guideTitle, ...t.guideSteps.map((step) => step.text)];
    parts.forEach((part, i) => {
      const u = new SpeechSynthesisUtterance(part);
      u.lang = t.speechLang;
      u.rate = 0.95;
      if (i === parts.length - 1) {
        u.onend = () => setGuideSpeaking(false);
        u.onerror = () => setGuideSpeaking(false);
      }
      synth.speak(u);
    });
    setGuideSpeaking(true);
  }, [canSpeak, guideSpeaking, stopSpeech, t]);

  const toggle = (n: number) => {
    if (openN !== n) stopSpeech();
    setOpenN((prev) => (prev === n ? null : n));
  };

  // Menu chip: open that story and scroll it into view.
  const jumpTo = (n: number) => {
    if (openN !== n) stopSpeech();
    setOpenN(n);
    requestAnimationFrame(() => {
      setTimeout(() => {
        document
          .getElementById(`nabi-${n}`)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-sky-200 via-white to-amber-50 p-6 shadow-lg ring-4 ring-white/70 sm:p-8">
        <div className="dotted absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative flex flex-col items-center gap-4 sm:flex-row">
          <div className="floaty">
            <CloudPuppy size={130} />
          </div>
          <div className="text-center sm:text-left">
            <p className="text-base font-bold text-sky-500">{t.kicker}</p>
            <h1 className="mt-1 text-3xl font-extrabold text-sky-700 sm:text-4xl">{t.title}</h1>
            <p className="mt-2 text-lg font-semibold text-sky-900/80">{t.intro}</p>
          </div>
        </div>
      </section>

      <div className="rounded-full bg-gradient-to-r from-sky-400 to-blue-500 px-5 py-3 text-center text-base font-extrabold text-white shadow-md ring-4 ring-white/60 sm:text-lg">
        {t.strip}
      </div>

      <section
        aria-label={t.guideTitle}
        className="rounded-[2rem] bg-white/80 p-5 shadow-lg ring-4 ring-white/60 sm:p-6"
      >
        <h2 className="text-center text-2xl font-extrabold text-sky-700 sm:text-left">
          {t.guideTitle}
        </h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-3">
          {t.guideSteps.map((step, i) => (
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
            onClick={listenGuide}
            aria-live="polite"
            className="btn-candy btn-candy-pink mt-4 min-h-14 w-full px-6 text-xl sm:w-auto"
          >
            {guideSpeaking ? t.speaking : t.listenGuide}
          </button>
        )}
      </section>

      <nav aria-label={t.menuTitle} className="card-cloud p-5 sm:p-6">
        <h2 className="text-center text-2xl font-extrabold text-sky-700 sm:text-left">
          {t.menuTitle}
        </h2>
        <p className="mt-1 text-center text-base font-semibold text-sky-900/70 sm:text-left">
          {t.menuHint}
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-5">
          {PROPHETS.map((p) => {
            const active = openN === p.n;
            return (
              <button
                key={p.n}
                type="button"
                onClick={() => jumpTo(p.n)}
                aria-current={active || undefined}
                className={`flex min-h-12 items-center gap-2 rounded-2xl px-2.5 py-2 text-left ring-2 transition active:scale-[0.97] ${
                  active
                    ? "bg-gradient-to-br from-teal-400 to-sky-500 text-white shadow-md ring-teal-200"
                    : "bg-sky-50 text-sky-800 ring-sky-100 hover:bg-sky-100"
                }`}
              >
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-extrabold shadow-inner ${
                    active ? "bg-amber-300 text-amber-900" : "bg-white text-sky-600 ring-2 ring-sky-100"
                  }`}
                >
                  {p.n}
                </span>
                <span className="min-w-0 text-sm leading-tight font-extrabold sm:text-base">
                  {t.prophetPrefix} {p.name}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <ol className="relative flex flex-col gap-3">
        <span className="absolute top-2 bottom-2 left-[27px] w-1.5 rounded-full bg-sky-200" aria-hidden="true" />
        {PROPHETS.map((p) => {
          const open = openN === p.n;
          const hook = p.hook[loc];
          const story = p.story[loc];
          const lesson = p.lesson[loc];
          return (
            <li key={p.n} id={`nabi-${p.n}`} className="relative scroll-mt-24">
              <div className={`overflow-hidden rounded-[1.75rem] shadow-md ring-4 transition ${open ? "bg-white ring-sky-200" : "bg-white/90 ring-white/60"}`}>
                <button
                  type="button"
                  onClick={() => toggle(p.n)}
                  aria-expanded={open}
                  className="flex w-full items-center gap-4 p-4 text-left transition active:scale-[0.99] sm:p-5"
                >
                  <span className="z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-sky-400 to-blue-500 text-lg font-extrabold text-white shadow-md ring-4 ring-white">
                    {p.n}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xl font-extrabold text-sky-800 sm:text-2xl">
                      {t.prophetPrefix} {p.name}
                    </span>
                    <span className="block truncate text-sm font-semibold text-sky-900/65 sm:text-base">{hook}</span>
                  </span>
                  <span className={`shrink-0 text-2xl transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true">
                    🔽
                  </span>
                </button>

                {open && (
                  <div className="px-4 pb-5 sm:px-5">
                    <div className="mb-3 overflow-hidden rounded-3xl">
                      <ProphetArt n={p.n} />
                    </div>
                    <div className="rounded-3xl bg-sky-50 p-4 ring-2 ring-sky-100 sm:p-5">
                      {story.map((para, i) => (
                        <p key={i} className="mb-3 text-base font-medium leading-relaxed text-sky-900/90 last:mb-0 sm:text-lg">
                          {para}
                        </p>
                      ))}
                      <p className="mt-4 rounded-2xl bg-amber-100/80 px-4 py-3 text-base font-bold text-amber-800 ring-2 ring-amber-200">
                        🌟 {lesson}
                      </p>
                      {canSpeak && (
                        <button
                          type="button"
                          onClick={() => listen(p.n, p.name, story, lesson)}
                          className="btn-candy btn-candy-pink mt-4 min-h-12 px-6 text-base"
                        >
                          {speakingN === p.n ? t.speaking : t.listenLabel}
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      <section className="card-cloud p-5 text-center sm:p-6">
        <h2 className="text-xl font-extrabold text-sky-700 sm:text-2xl">{t.bookTitle}</h2>
        <p className="mx-auto mt-2 max-w-md text-base font-semibold text-sky-900/70">{t.bookText}</p>
        <button
          type="button"
          onClick={() => setShowBook((v) => !v)}
          aria-expanded={showBook}
          className="btn-candy btn-candy-pink mt-4 min-h-12 px-6 text-base"
        >
          {showBook ? t.closeBook : t.openBook}
        </button>
        {showBook && (
          <div className="mt-4">
            <iframe
              src="https://archive.org/embed/KisahParaNabiDanRasul"
              title={t.bookIframeTitle}
              className="w-full rounded-3xl ring-2 ring-sky-100"
              style={{ height: 520 }}
              loading="lazy"
              allowFullScreen
            />
            <p className="mt-3 text-sm font-semibold text-sky-900/60">
              {t.sourceBefore}
              <a
                href="https://archive.org/details/KisahParaNabiDanRasul"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-sky-600 underline"
              >
                {t.sourceLink}
              </a>
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
