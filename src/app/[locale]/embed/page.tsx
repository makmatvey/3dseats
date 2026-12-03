import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ViewerShell } from "@/components/ui/ViewerShell";
import { isEmbedModeEnabled } from "@/lib/embed";
import { buildAppMetadata } from "@/lib/seo/metadata";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  return buildAppMetadata({
    locale,
    path: "/embed",
    titleKey: "embedTitle",
    descriptionKey: "embedDescription",
    // Iframe entry — keep out of primary search surfaces.
    robots: { index: false, follow: false },
  });
}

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
