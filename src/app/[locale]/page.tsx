import { setRequestLocale } from "next-intl/server";
import { ViewerShell } from "@/components/ui/ViewerShell";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ViewerShell />;
}
