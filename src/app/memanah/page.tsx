import type { Metadata } from "next";
import { ArcheryGame } from "@/components/ArcheryGame";
import { strings } from "@/lib/strings";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `${strings.cardArcheryTitle} — ${strings.siteTitle}`,
  description: strings.archeryPageDesc,
  path: "/memanah",
});

export default function Page() {
  return <ArcheryGame />;
}
