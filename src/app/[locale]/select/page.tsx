import { setRequestLocale } from "next-intl/server";
import { SeatSelectionShell } from "@/components/seat/SeatSelectionShell";
import { buildAppMetadata } from "@/lib/seo/metadata";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  return buildAppMetadata({
    locale,
    path: "/select",
    titleKey: "selectTitle",
    descriptionKey: "selectDescription",
  });
}

export default async function SelectPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <SeatSelectionShell />;
}
