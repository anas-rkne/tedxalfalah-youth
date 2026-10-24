import { getTranslations } from "next-intl/server";
import { getSponsors } from "@/lib/data";
import SponsorsStripContent from "./SponsorsStripContent";

export default async function SponsorsStrip({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "home.sponsorsStrip" });
  const sponsors = await getSponsors();

  return (
    <SponsorsStripContent
      heading={t("heading")}
      badgeLabel={t("badgeLabel")}
      introText={t("introText")}
      sponsors={sponsors}

      // نصوص قسم CTA
      ctaHeading={t("ctaHeading")}
      ctaDescription={t("ctaDescription")}
      ctaLabel={t("ctaLabel")}
    />
  );
}