import { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { APPLICATIONS_OPEN, TICKETS_OPEN } from "@/lib/constants";

const BASE_URL = process.env.BASE_URL || "https://www.tedxalfalahyouth.com";

/**
 * ⚠️ المسارات المغلقة تُستبعد من الخريطة: إبقاء `/apply` أو `/tickets` فيها
 * يعني إرسال دعوة لمحركات البحث إلى صفحة تُحوّل فوراً — إشارة سلبية تُضعف
 * بقية الموقع. إعادة الفتح تُعيدهما تلقائياً مع نفس المتغيّر.
 *
 * `/sponsors` كانت غائبة من الخريطة رغم وجودها — أُضيفت.
 */
const ROUTES = [
  "",
  "/speakers",
  "/schedule",
  "/timeline",
  "/team",
  "/sponsors",
  ...(APPLICATIONS_OPEN ? ["/apply"] : []),
  ...(TICKETS_OPEN ? ["/tickets"] : []),
  "/thank-you",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.flatMap((locale) =>
    ROUTES.map((route) => ({
      url: `${BASE_URL}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.7,
      alternates: {
        languages: {
          ...Object.fromEntries(
            routing.locales.map((l) => [l, `${BASE_URL}/${l}${route}`])
          ),
          "x-default": `${BASE_URL}${route}`,
        },
      },
    }))
  );
}
