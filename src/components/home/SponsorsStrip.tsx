import { getTranslations } from "next-intl/server";
import { getSponsors } from "@/lib/data";
import { HOMEPAGE_HIDDEN_SPONSOR_NAMES } from "@/lib/constants";
import SponsorsStripContent from "./SponsorsStripContent";

export default async function SponsorsStrip({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "home.sponsorsStrip" });

  // ⚠️ الإخفاء هنا فقط — في شريط الرئيسية. صفحة `/sponsors` تقرأ
  // `getSponsors()` مباشرةً وتُظهر القائمة كاملة، وهذا مقصود: الطلب كان
  // «راعٍ يظهر في صفحة الرعاة لا في الرئيسية»، لا «حذف الراعي».
  const hidden = new Set(
    HOMEPAGE_HIDDEN_SPONSOR_NAMES.map((name) => name.trim().toLowerCase())
  );
  const sponsors = (await getSponsors()).filter(
    (sponsor) => !hidden.has(sponsor.name.trim().toLowerCase())
  );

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
