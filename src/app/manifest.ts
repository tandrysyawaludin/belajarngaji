import type { MetadataRoute } from "next";
import { strings } from "@/lib/strings";

// Web app manifest: lets parents add Belajar Ngaji to the Android home
// screen so it opens full-screen like a real app (no browser bars for
// little fingers to tap), with the book icon and quick shortcuts.
// Like the SEO metadata, this is Indonesian by design (single-locale file).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${strings.siteTitle} — ${strings.siteTagline}`,
    short_name: strings.siteTitle,
    description: strings.siteDescription,
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    lang: "id",
    dir: "ltr",
    categories: ["education", "entertainment"],
    background_color: "#EAF7FF",
    theme_color: "#7EC8F7",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Main Game",
        short_name: "Game",
        description: "Main game belajar ngaji yang seru",
        url: "/games",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Baca Surah",
        short_name: "Surah",
        description: "Baca dan dengarkan surah Al-Qur'an",
        url: "/surah",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Belajar Iqra",
        short_name: "Iqra",
        description: "Latihan huruf hijaiyah Iqra jilid 1-6",
        url: "/iqra",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
    ],
  };
}
