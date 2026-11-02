import { getTranslations, setRequestLocale } from "next-intl/server";
import { Metadata } from "next";
import SectionContainer from "@/components/ui/SectionContainer";
import Button from "@/components/ui/Button";
import TextReveal from "@/components/ui/TextReveal";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { SITE_URL } from "@/lib/constants";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "page.tickets.success" });
  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: { canonical: `${SITE_URL}/${locale}/tickets/success` },
  };
}

export default async function TicketSuccessPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isArabic = locale === "ar";
  const t = await getTranslations({ locale, namespace: "page.tickets.success" });
  const tNav = await getTranslations({ locale, namespace: "common.nav" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  return (
    <section className="min-h-screen bg-background text-foreground section-padding flex items-center justify-center" dir={isArabic ? "rtl" : "ltr"}>
      <SectionContainer className="max-w-lg text-center">
        <Breadcrumb
          ariaLabel={tCommon("ui.breadcrumb")}
          segments={[
            { label: tNav("home"), href: "/" },
            { label: tNav("tickets"), href: "/tickets" },
            { label: t("meta.title") },
          ]}
        />
        <p className="text-tedx-red font-bold text-sm uppercase tracking-widest mt-6 mb-4">
          {t("eyebrow")}
        </p>
        <TextReveal text={t("title")} as="h1" className="text-3xl md:text-4xl font-bold mb-6 text-foreground" />
        <p className="text-muted-foreground leading-relaxed mb-10">{t("body")}</p>
        <Button href="/venue" variant="primary" size="md">
          {t("cta")}
        </Button>
      </SectionContainer>
    </section>
  );
}
