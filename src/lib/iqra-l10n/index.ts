import type { Locale } from "@/lib/i18n";
import {
  IQRA_PAGES as EN_PAGES,
  IQRA_TEXTS as EN_TEXTS,
  type IqraPageL10n,
} from "./en";
import {
  IQRA_PAGES as JA_PAGES,
  IQRA_TEXTS as JA_TEXTS,
} from "./ja";

const PAGES: Record<"en" | "ja", Record<string, IqraPageL10n>> = {
  en: EN_PAGES,
  ja: JA_PAGES,
};

const TEXTS: Record<"en" | "ja", Record<string, string>> = {
  en: EN_TEXTS,
  ja: JA_TEXTS,
};

/** Localized header fields for one workbook page; undefined for Indonesian. */
export function iqraPageL10n(
  jilid: number,
  page: number,
  locale: Locale,
): IqraPageL10n | undefined {
  if (locale === "id") return undefined;
  return PAGES[locale][`${jilid}:${page}`];
}

/** Localized version of a note/teaching/waqf text; falls back to the source. */
export function iqraText(text: string, locale: Locale): string {
  if (locale === "id") return text;
  return TEXTS[locale][text] ?? text;
}
