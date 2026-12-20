"use client";

import { usePathname } from "next/navigation";
import { SURAHS } from "@/data/surahs";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import {
  formatString,
  getStrings,
  LOCALE_LABELS,
  type Locale,
  type Strings,
} from "@/lib/i18n";
import { readLocale, subscribeLocale, writeLocale } from "@/lib/locale";

interface LocaleContextValue {
  locale: Locale;
  strings: Strings;
  setLocale: (locale: Locale) => void;
  format: (template: string, vars: Record<string, string | number>) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

function useStoredLocale(): Locale {
  const subscribe = useCallback((cb: () => void) => subscribeLocale(cb), []);
  const getSnapshot = useCallback(() => readLocale(), []);
  const getServerSnapshot = useCallback((): Locale => "id", []);
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}


const GAME_TITLE_KEYS = {
  "/memori": "cardMemoryTitle",
  "/hubungkan": "cardLinkTitle",
  "/mewarnai": "cardColorTitle",
  "/simon": "cardSimonTitle",
  "/dekorasi": "cardDecorateTitle",
  "/salon": "cardSalonTitle",
  "/bangun-masjid": "cardBuildTitle",
  "/kue": "cardCakeTitle",
  "/huruf-awan": "cardCloudTitle",
  "/puzzle": "cardPuzzleTitle",
  "/balap-kuda": "cardHorseTitle",
  "/memanah": "cardArcheryTitle",
} as const;

/** Localized browser-tab title for the current route; null = keep server title. */
function localizedTitle(
  pathname: string,
  strings: Strings,
  locale: Locale,
): string | null {
  const site = strings.siteTitle;
  if (pathname === "/") return `${site} — ${strings.homeSectionTitle}`;
  const simple: Record<string, string> = {
    "/games": strings.navGames,
    "/surah": strings.navSurah,
    "/iqra": strings.navIqra,
    "/riwayat": strings.navHistory,
    "/kisah-nabi": strings.navProphets,
    "/tuntunan-sholat": strings.navPrayer,
  };
  if (simple[pathname]) return `${simple[pathname]} — ${site}`;
  const gameKey = GAME_TITLE_KEYS[pathname as keyof typeof GAME_TITLE_KEYS];
  if (gameKey) return `${strings[gameKey]} — ${site}`;
  const surahMatch = pathname.match(/^\/surah\/(\d+)$/);
  if (surahMatch) {
    const surah = SURAHS.find((s) => s.number === Number(surahMatch[1]));
    if (surah) {
      const meaning =
        locale === "en"
          ? surah.meaningEn
          : locale === "ja"
            ? surah.meaningJa
            : surah.meaning;
      return `Surah ${surah.name} (${meaning}) — ${site}`;
    }
  }
  const iqraPageMatch = pathname.match(/^\/iqra\/jilid-(\d+)\/halaman-(\d+)$/);
  if (iqraPageMatch) {
    return `${strings.iqraJilid} ${iqraPageMatch[1]} · ${strings.iqraPage} ${iqraPageMatch[2]} — ${site}`;
  }
  const iqraJilidMatch = pathname.match(/^\/iqra\/jilid-(\d+)$/);
  if (iqraJilidMatch) {
    return `${strings.iqraJilid} ${iqraJilidMatch[1]} — ${site}`;
  }
  return null;
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useStoredLocale();
  const strings = useMemo(() => getStrings(locale), [locale]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const pathname = usePathname();
  useEffect(() => {
    if (!pathname) return;
    const title = localizedTitle(pathname, strings, locale);
    if (!title) return;
    const apply = () => {
      if (document.title !== title) document.title = title;
    };
    apply();
    // Next re-applies the server (Indonesian) metadata title when the RSC
    // payload lands, which can race this effect — re-assert on head changes.
    const observer = new MutationObserver(apply);
    observer.observe(document.head, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    return () => observer.disconnect();
  }, [pathname, strings, locale]);

  const setLocale = useCallback((next: Locale) => writeLocale(next), []);

  const format = useCallback(
    (template: string, vars: Record<string, string | number>) =>
      formatString(template, vars),
    [],
  );

  const value = useMemo(
    () => ({ locale, strings, setLocale, format }),
    [locale, strings, setLocale, format],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useStrings(): Strings {
  const ctx = useContext(LocaleContext);
  if (!ctx) return getStrings("id");
  return ctx.strings;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    return {
      locale: "id" as Locale,
      setLocale: () => {},
      labels: LOCALE_LABELS,
    };
  }
  return { locale: ctx.locale, setLocale: ctx.setLocale, labels: LOCALE_LABELS };
}

export function useFormat() {
  const ctx = useContext(LocaleContext);
  return ctx?.format ?? formatString;
}
