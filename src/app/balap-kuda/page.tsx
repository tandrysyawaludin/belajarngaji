import type { Metadata } from "next";
import { HorseRaceGame } from "@/components/HorseRaceGame";
import { strings } from "@/lib/strings";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `${strings.cardHorseTitle} — ${strings.siteTitle}`,
  description: strings.horsePageDesc,
  path: "/balap-kuda",
});

export default function Page() {
  return <HorseRaceGame />;
}
