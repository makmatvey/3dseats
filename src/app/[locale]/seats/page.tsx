import { setRequestLocale } from "next-intl/server";
import { SeatFlowShell } from "@/components/ui/SeatFlowShell";
import { buildAppMetadata } from "@/lib/seo/metadata";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  return buildAppMetadata({
    locale,
    path: "/seats",
    titleKey: "seatsTitle",
    descriptionKey: "seatsDescription",
  });
}

export default async function SeatsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <SeatFlowShell />;
}
