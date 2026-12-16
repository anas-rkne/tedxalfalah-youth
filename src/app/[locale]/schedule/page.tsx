import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";
import { getAgenda } from "@/lib/agenda";
import ScheduleHeroSection from "@/components/schedule/ScheduleHeroSection";
import AgendaContent from "@/components/schedule/AgendaContent";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "page.schedule" });
  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: { canonical: `${SITE_URL}/${locale}/schedule` },
  };
}

export default async function SchedulePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "page.schedule" });
  const agenda = getAgenda(locale);
  const isArabic = locale === "ar";

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <ScheduleHeroSection
        badgeLabel={t("hero.badge")}
        title={t("hero.title")}
        eventDate={agenda.eventLine}
        description={t("hero.description")}
        isArabic={isArabic}
        ticketsLabel={t("ticketsLabel")}
      />
      <AgendaContent agenda={agenda} />
    </div>
  );
}
