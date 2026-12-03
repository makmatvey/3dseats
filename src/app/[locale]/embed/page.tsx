import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ViewerShell } from "@/components/ui/ViewerShell";
import { isEmbedModeEnabled } from "@/lib/embed";

type PageProps = {
  params: Promise<{ locale: string }>;
};

/**
 * Dedicated iframe entry for hcdinamo.by.
 * Same viewer as `?embed=1`, always chrome-stripped when embed is enabled.
 */
export default async function EmbedPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  if (!isEmbedModeEnabled()) {
    notFound();
  }

  return <ViewerShell embed />;
}
