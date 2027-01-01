import type { Metadata, Viewport } from "next";
import { Quicksand, Amiri, Noto_Naskh_Arabic } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Shell } from "@/components/Shell";
import { ThemeProvider } from "@/components/ThemeProvider";
import { THEME_BOOTSTRAP_SCRIPT } from "@/lib/theme";
import { LocaleProvider } from "@/components/LocaleProvider";
import { JsonLd } from "@/components/JsonLd";
import { strings } from "@/lib/strings";
import { LOCALE_BOOTSTRAP_SCRIPT } from "@/lib/locale";
import { CALM_BOOTSTRAP_SCRIPT } from "@/lib/calm";
import { siteJsonLd } from "@/lib/seo";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

// Arabic fonts are not preloaded: preload forces a download on every page
// (~296KB for these three files), including game pages with no Arabic text.
// They still load on demand (font-display: swap) where Arabic is rendered,
// so a phone on a slow connection paints the UI first. Quicksand, used for
// all UI text, stays preloaded.
const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic"],
  weight: ["400", "700"],
  preload: false,
});

// Noto Naskh Arabic ships glyphs for the broad Arabic Unicode range and acts
// as a safety net for any mark Amiri does not cover.
const notoArabic = Noto_Naskh_Arabic({
  variable: "--font-noto-arabic",
  subsets: ["arabic"],
  weight: ["400", "700"],
  preload: false,
});

const siteUrl = new URL("https://belajarngaji.my.id");

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: `${strings.siteTitle} — ${strings.siteTagline}`,
  description: strings.siteDescription,
  applicationName: strings.siteTitle,
  keywords: [
    "belajar ngaji",
    "belajar ngaji online",
    "belajar ngaji anak",
    "belajar Al-Qur'an",
    "Iqra online",
    "Iqra anak",
    "Iqra jilid 1",
    "surah Al-Qur'an",
    "baca Al-Qur'an online",
    "kuis Al-Qur'an",
    "game edukasi Islam",
    "belajar membaca Al-Qur'an",
    "murottal anak",
  ],
  alternates: {
    canonical: "/",
  },
  authors: [{ name: strings.siteTitle, url: siteUrl }],
  creator: strings.siteTitle,
  publisher: strings.siteTitle,
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  // Home-screen install (manifest in src/app/manifest.ts): open
  // full-screen like an app when added from Android/iOS.
  appleWebApp: {
    capable: true,
    title: strings.siteTitle,
    statusBarStyle: "default",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: strings.siteTitle,
    title: `${strings.siteTitle} — ${strings.siteTagline}`,
    description: strings.siteDescription,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: `${strings.siteTitle} - aplikasi belajar Al-Qur'an untuk anak`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${strings.siteTitle} — ${strings.siteTagline}`,
    description: strings.siteDescription,
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#7EC8F7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${quicksand.variable} ${amiri.variable} ${notoArabic.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        {/* Sync-set the data-theme attribute *before* paint so the kid never
            sees a flash of the wrong palette on first render. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: LOCALE_BOOTSTRAP_SCRIPT }} />
        {/* Same idea for Calm Mode: still decorative motion before paint. */}
        <script dangerouslySetInnerHTML={{ __html: CALM_BOOTSTRAP_SCRIPT }} />
        <JsonLd data={siteJsonLd()} />
      </head>
      <body className="min-h-full font-sans antialiased">
        <LocaleProvider>
          <ThemeProvider>
            <Shell>{children}</Shell>
          </ThemeProvider>
        </LocaleProvider>
        <Analytics />
      </body>
    </html>
  );
}
