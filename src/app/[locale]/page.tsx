import { setRequestLocale } from "next-intl/server";
import { ViewerShell } from "@/components/ui/ViewerShell";
import { isEmbedModeEnabled, isEmbedQueryValue } from "@/lib/embed";

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function HomePage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  const query = await searchParams;
  setRequestLocale(locale);

  const embed =
    isEmbedModeEnabled() && isEmbedQueryValue(query.embed);

  return <ViewerShell embed={embed} />;
}
