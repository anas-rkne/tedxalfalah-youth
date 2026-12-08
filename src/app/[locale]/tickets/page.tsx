import { getTranslations, setRequestLocale } from "next-intl/server";
import { Metadata } from "next";
import { SITE_URL, TICKETS_OPEN } from "@/lib/constants";
import { redirect } from "next/navigation";
import DarkHeroSection from "@/components/shared/DarkHeroSection";
import SectionBadge from "@/components/ui/SectionBadge";
import SafeImage from "@/components/ui/SafeImage";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  ArrowUpRight,
  Shield,
  Smartphone,
  Shirt,
  BatteryCharging,
  CreditCard,
  Check,
} from "lucide-react";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "page.tickets" });
  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: { canonical: `${SITE_URL}/${locale}/tickets` },
    openGraph: {
      title: t("meta.title"),
      description: t("meta.description"),
      images: [{ url: `${SITE_URL}/images/tickets/tickets-main.jpg` }],
    },
  };
}

const PLATINUMLIST_URL =
  process.env.NEXT_PUBLIC_PLATINUMLIST_URL ||
  "https://abu-dhabi.platinumlist.net/event-tickets/tedx";

/* ═══════════════════════════════════════════════════════════════
   بطاقة معلومات — تفاصيل الحدث
   ═══════════════════════════════════════════════════════════════ */
function InfoCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-black/[0.06] hover:border-tedx-red/20 hover:shadow-[0_8px_30px_-12px_rgba(230,43,30,0.1)] transition-all duration-300 group min-w-0">
      <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-tedx-red flex-shrink-0 group-hover:bg-tedx-red group-hover:text-white transition-colors duration-300">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1">
          {label}
        </div>
        <div className="text-sm font-semibold text-zinc-900 leading-snug">{value}</div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   مكوّن عنصر "ما يجب إحضاره"
   ═══════════════════════════════════════════════════════════════ */
function BringItem({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center text-center p-5 rounded-2xl bg-white border border-black/[0.06] hover:border-tedx-red/20 hover:shadow-[0_8px_30px_-12px_rgba(230,43,30,0.1)] transition-all duration-300 group">
      <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center text-tedx-red mb-3 group-hover:bg-tedx-red group-hover:text-white transition-colors duration-300">
        {icon}
      </div>
      <span className="text-sm font-medium text-zinc-700 leading-snug">{label}</span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   الصفحة الرئيسية
   ═══════════════════════════════════════════════════════════════ */
export default async function TicketsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  // ⚠️ صفحة التذاكر مغلقة حتى تتوفّر التذاكر فعلاً: عرض صفحة تبيع تذاكر
  // غير موجودة أسوأ من غيابها. التحويل إلى الرئيسية يحمي أي رابط محفوظ.
  if (!TICKETS_OPEN) {
    redirect(`/${locale}`);
  }

  const isArabic = locale === "ar";
  const t = await getTranslations({ locale, namespace: "page.tickets" });

  const bringItems = t.raw("bring.items") as string[];
  const seatParagraphs = t.raw("ticket.seatMatters.body") as string[];
  const bringIcons = [
    <Shield className="w-5 h-5" key="id" />,
    <Smartphone className="w-5 h-5" key="phone" />,
    <Shirt className="w-5 h-5" key="clothes" />,
    <BatteryCharging className="w-5 h-5" key="charger" />,
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-tedx-red selection:text-white overflow-hidden">
      {/* ═══════════ HERO (بصورة الأرت وورك) ═══════════ */}
      <DarkHeroSection
        badgeLabel={t("hero.badge")}
        mainTitle={t("hero.title")}
        highlightTitle={t("info.dateValue")}
        description={t("hero.description")}
        isArabic={isArabic}
        heroImage="/images/tickets/tickets-main.jpg"
        heroAlt={t("hero.title")}
      />

      {/* ═══════════ TICKET CARD ═══════════ */}
      <section className="section-padding relative bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[32px] bg-card border border-border shadow-[0_25px_80px_-25px_rgba(0,0,0,0.15)] overflow-hidden">
            {/* صورة التذكرة (الأرت وورك) */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-900">
              <SafeImage
                src="/images/tickets/tickets-main.jpg"
                alt={t("hero.title")}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 900px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* شارة متاح الآن */}
              <div className="absolute top-5 start-5 flex items-center gap-2 px-4 py-2 bg-tedx-red text-white rounded-full shadow-lg">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                </span>
                <span className={`text-xs font-bold ${isArabic ? "font-arabic" : ""}`}>
                  {t("ticket.available")}
                </span>
              </div>

              {/* اسم العلامة أسفل الصورة */}
              <div className="absolute bottom-5 start-5 end-5">
                <div className="flex items-center gap-2 text-white">
                  <span className="text-lg font-black tracking-tight">TEDx</span>
                  <span className="text-white/70 text-sm font-medium">
                    {t("ticket.brandSub")}
                  </span>
                </div>
              </div>
            </div>

            {/* جسم التذكرة */}
            <div className="p-6 sm:p-8 md:p-10">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                {/* النوع والسعر */}
                <div className="flex-1">
                  <h2 className={`text-2xl md:text-3xl font-bold text-foreground tracking-tight ${isArabic ? "font-arabic" : ""}`}>
                    {t("ticket.type")}
                  </h2>
                  <p className="mt-2 text-muted-foreground text-sm md:text-base leading-relaxed max-w-md">
                    {t("ticket.description")}
                  </p>
                </div>

                <div className="flex flex-col items-start md:items-end gap-1">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-5xl md:text-6xl font-black text-foreground tracking-[-0.03em]">
                      {t("ticket.price")}
                    </span>
                    <span className="text-lg font-semibold text-muted-foreground">
                      {t("ticket.currency")}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground">
                    {t("ticket.seats")}
                  </span>
                </div>
              </div>

              {/* تفاصيل سريعة */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8">
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-muted/60 border border-border">
                  <Calendar className="w-4 h-4 text-tedx-red flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] text-muted-foreground font-medium">{t("info.dateLabel")}</div>
                    <div className="text-xs font-semibold text-foreground">{t("info.dateValue")}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-muted/60 border border-border">
                  <Clock className="w-4 h-4 text-tedx-red flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] text-muted-foreground font-medium">{t("info.timeLabel")}</div>
                    <div className="text-xs font-semibold text-foreground">{t("info.timeValue")}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-muted/60 border border-border">
                  <MapPin className="w-4 h-4 text-tedx-red flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] text-muted-foreground font-medium">{t("info.venueLabel")}</div>
                    <div className="text-xs font-semibold text-foreground">{t("info.venueValue")}</div>
                  </div>
                </div>
              </div>

              {/* زر الشراء */}
              <a
                href={PLATINUMLIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn mt-8 flex items-center justify-center gap-2 w-full py-4 bg-gradient-to-r from-tedx-red to-red-600 text-white font-bold rounded-2xl
                  hover:from-red-700 hover:to-red-800 transition-all duration-300
                  shadow-[0_8px_30px_-12px_rgba(230,43,30,0.4)] hover:shadow-[0_12px_40px_-12px_rgba(230,43,30,0.6)]
                  hover:scale-[1.01] active:scale-[0.99]"
              >
                <span>{t("ticket.cta")}</span>
                <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>

              <p className="mt-3.5 text-xs text-muted-foreground text-center leading-relaxed">
                {t("ticket.note")}
              </p>

              {/* رسالة «مقعدك يعني أكثر مما تتخيل» */}
              <div className="mt-8 pt-8 border-t border-border text-start">
                <div className="rounded-2xl bg-red-50/60 border border-tedx-red/10 p-6 sm:p-7">
                  <h3
                    className={`text-base sm:text-lg font-bold text-foreground ${isArabic ? "font-arabic" : ""}`}
                  >
                    {t("ticket.seatMatters.title")}
                  </h3>
                  <div className="mt-3 space-y-3">
                    {seatParagraphs.map((paragraph, index) => (
                      <p
                        key={index}
                        className={`text-sm text-muted-foreground leading-relaxed ${isArabic ? "font-arabic" : ""}`}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  <p
                    className={`mt-4 text-sm font-bold text-tedx-red ${isArabic ? "font-arabic" : ""}`}
                  >
                    {t("ticket.seatMatters.cta")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ EVENT INFO ═══════════ */}
      <section className="section-padding bg-muted/40">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex justify-center mb-4">
              <SectionBadge>{t("info.badge")}</SectionBadge>
            </div>
            <h2 className="heading-h2 tracking-[-0.02em] text-center">
              {t("info.title")}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <InfoCard icon={<Calendar className="w-5 h-5" />} label={t("info.dateLabel")} value={t("info.dateValue")} />
            <InfoCard icon={<Clock className="w-5 h-5" />} label={t("info.timeLabel")} value={t("info.timeValue")} />
            <InfoCard icon={<MapPin className="w-5 h-5" />} label={t("info.venueLabel")} value={t("info.venueValue")} />
            <InfoCard icon={<Users className="w-5 h-5" />} label={t("info.ageLabel")} value={t("info.ageValue")} />
          </div>
        </div>
      </section>

      {/* ═══════════ WHAT TO BRING ═══════════ */}
      <section className="section-padding bg-background">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-center mb-8 tracking-[-0.02em]">
            {t("bring.title")}
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {bringItems.map((item, index) => (
              <BringItem key={index} icon={bringIcons[index] || <Check className="w-5 h-5" />} label={item} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ REFUND POLICY ═══════════ */}
      <section className="section-padding bg-muted/40">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="p-8 rounded-3xl bg-card border border-border shadow-[0_4px_20px_-8px_rgba(0,0,0,0.04)]">
            <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center text-tedx-red mx-auto mb-4">
              <CreditCard className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold mb-4">
              {t("refund.title")}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("refund.body")}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
