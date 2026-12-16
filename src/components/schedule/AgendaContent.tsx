"use client";

import { memo, useMemo } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import {
  ClipboardList,
  Clock,
  Coffee,
  DoorOpen,
  Megaphone,
  Mic,
  MoonStar,
  Music,
  Puzzle,
  Rocket,
  Sparkles,
  Telescope,
  Waves,
  type LucideIcon,
} from "lucide-react";
import SectionBadge from "@/components/ui/SectionBadge";
import AnimatedSlidingButton from "@/components/ui/AnimatedSlidingButton";
import { TICKETS_OPEN } from "@/lib/constants";
import {
  getAgendaStats,
  type AgendaData,
  type AgendaSegmentKind,
  type AgendaThemeId,
} from "@/lib/agenda";

const THEME_ICONS: Record<AgendaThemeId, LucideIcon> = {
  spark: Sparkles,
  leap: Rocket,
  ripple: Waves,
  beyond: Telescope,
};

const SEGMENT_ICONS: Record<AgendaSegmentKind, LucideIcon> = {
  registration: ClipboardList,
  seating: DoorOpen,
  performance: Music,
  welcome: Megaphone,
  session: Mic,
  break: Coffee,
  prayer: MoonStar,
  activation: Puzzle,
};

const SEGMENT_ICON_CLASS: Record<AgendaSegmentKind, string> = {
  registration: "bg-red-50 text-tedx-red",
  seating: "bg-red-50 text-tedx-red",
  performance: "bg-black text-white",
  welcome: "bg-red-50 text-tedx-red",
  session: "bg-tedx-red text-white",
  break: "bg-zinc-100 text-zinc-500",
  prayer: "bg-zinc-100 text-zinc-500",
  activation: "bg-black text-white",
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const riseItem: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

function TbcBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-dashed border-zinc-300 bg-zinc-50 px-2.5 py-0.5 text-[10px] font-bold text-zinc-500">
      {label}
    </span>
  );
}

interface AgendaContentProps {
  agenda: AgendaData;
}

const AgendaContent = memo(function AgendaContent({ agenda }: AgendaContentProps) {
  const t = useTranslations("page.schedule");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const shouldReduceMotion = useReducedMotion();
  const hidden = shouldReduceMotion ? "show" : "hidden";

  const stats = useMemo(() => getAgendaStats(agenda), [agenda]);
  const sessionsById = useMemo(
    () => new Map(agenda.sessions.map((session) => [session.id, session])),
    [agenda.sessions]
  );
  const themeNames = useMemo(
    () => new Map(agenda.themes.map((theme) => [theme.id, theme.name])),
    [agenda.themes]
  );

  const statItems = [
    { value: stats.talks, label: t("stats.talks") },
    { value: stats.speakers, label: t("stats.speakers") },
    { value: stats.themes, label: t("stats.themes") },
  ];

  return (
    <>
      {/* ═══════════ الإحصاءات ═══════════ */}
      <section className="relative bg-white pb-4">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12 relative z-20">
          <motion.div
            variants={stagger}
            initial={hidden}
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            className="grid grid-cols-3 gap-3 sm:gap-5"
          >
            {statItems.map((item) => (
              <motion.div
                key={item.label}
                variants={riseItem}
                className="rounded-2xl bg-card border border-border px-3 py-4 sm:px-6 sm:py-6 text-center shadow-[0_18px_50px_-24px_rgba(0,0,0,0.3)]"
              >
                <div className="text-2xl sm:text-4xl md:text-5xl font-black text-tedx-red tracking-tight tabular-nums">
                  {item.value}
                </div>
                <div
                  className={`mt-1 text-[11px] sm:text-sm font-semibold text-muted-foreground uppercase tracking-wider ${
                    isArabic ? "font-arabic" : ""
                  }`}
                >
                  {item.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════ المحاور الأربعة ═══════════ */}
      <section className="section-padding relative bg-muted/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={stagger}
            initial={hidden}
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="text-center mb-10 md:mb-14"
          >
            <motion.div variants={riseItem} className="flex justify-center mb-4">
              <SectionBadge>{t("themes.badge")}</SectionBadge>
            </motion.div>
            <motion.h2
              variants={riseItem}
              className={`heading-h2 tracking-[-0.02em] text-foreground mb-3 ${
                isArabic ? "font-arabic" : "font-alexandria"
              }`}
            >
              {t("themes.title")}
            </motion.h2>
            <motion.p
              variants={riseItem}
              className={`text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed ${
                isArabic ? "font-arabic" : ""
              }`}
            >
              {t("themes.subtitle")}
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial={hidden}
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5"
          >
            {agenda.themes.map((theme, index) => {
              const Icon = THEME_ICONS[theme.id];
              return (
                <motion.article
                  key={theme.id}
                  variants={riseItem}
                  className="group relative overflow-hidden rounded-2xl bg-card border border-border p-6 hover:border-tedx-red/30 hover:shadow-[0_18px_50px_-24px_rgba(230,43,30,0.35)] transition-all duration-300"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-3 end-4 text-5xl font-black leading-none text-black/[0.04] group-hover:text-tedx-red/[0.07] transition-colors duration-300 select-none"
                  >
                    0{index + 1}
                  </span>
                  <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center text-tedx-red mb-5 group-hover:bg-tedx-red group-hover:text-white transition-colors duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3
                    dir="ltr"
                    className="text-2xl font-black tracking-tight text-foreground group-hover:text-tedx-red transition-colors duration-300 font-alexandria text-start"
                  >
                    {theme.name}
                  </h3>
                  <p
                    className={`mt-2 text-sm text-muted-foreground leading-relaxed ${
                      isArabic ? "font-arabic" : ""
                    }`}
                  >
                    {theme.tagline}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ═══════════ برنامج يوم الفعالية ═══════════ */}
      <section className="section-padding relative bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={stagger}
            initial={hidden}
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="text-center mb-10 md:mb-14"
          >
            <motion.div variants={riseItem} className="flex justify-center mb-4">
              <SectionBadge>{t("runOfShow.badge")}</SectionBadge>
            </motion.div>
            <motion.h2
              variants={riseItem}
              className={`heading-h2 tracking-[-0.02em] text-foreground mb-3 ${
                isArabic ? "font-arabic" : "font-alexandria"
              }`}
            >
              {t("runOfShow.title")}
            </motion.h2>
            <motion.p
              variants={riseItem}
              className={`text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed ${
                isArabic ? "font-arabic" : ""
              }`}
            >
              {t("runOfShow.subtitle")}
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial={hidden}
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            className="relative"
          >
            {/* الخط الرأسي للجدول */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute start-[5px] top-6 bottom-6 w-px bg-gradient-to-b from-tedx-red/40 via-tedx-red/20 to-transparent"
            />

            <div className="flex flex-col gap-4 sm:gap-5">
              {agenda.segments.map((segment, index) => {
                const Icon = SEGMENT_ICONS[segment.kind];
                const session =
                  segment.kind === "session" && segment.sessionId
                    ? sessionsById.get(segment.sessionId)
                    : undefined;
                const isSession = Boolean(session);

                return (
                  <motion.div
                    key={`${segment.time}-${index}`}
                    variants={riseItem}
                    className="relative flex items-start gap-4 sm:gap-6"
                  >
                    {/* نقطة الخط الزمني */}
                    <div className="hidden sm:flex w-3 shrink-0 justify-center pt-6">
                      <span
                        className={`relative z-10 w-3 h-3 rounded-full border-2 border-background ${
                          isSession
                            ? "bg-tedx-red shadow-[0_0_10px_rgba(230,43,30,0.6)]"
                            : "bg-zinc-300"
                        }`}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      {session ? (
                        /* ── بطاقة الجلسة (المحادثات + زوايا التغطية) ── */
                        <article className="overflow-hidden rounded-3xl bg-card border border-tedx-red/20 shadow-[0_18px_60px_-28px_rgba(230,43,30,0.35)]">
                          <div className="border-b border-border bg-gradient-to-r from-tedx-red/[0.07] via-transparent to-transparent p-5 sm:p-7">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span
                                dir="ltr"
                                className="inline-flex items-center gap-1.5 rounded-full bg-tedx-red px-3 py-1 text-xs font-bold text-white tabular-nums shadow-[0_4px_18px_-6px_rgba(230,43,30,0.7)]"
                              >
                                <Clock className="w-3.5 h-3.5" />
                                {segment.time}
                              </span>
                              {segment.tbc && <TbcBadge label={t("runOfShow.tbc")} />}
                              <span
                                dir="ltr"
                                className="text-[11px] font-bold uppercase tracking-[0.16em] text-tedx-red"
                              >
                                {session.themesLabel}
                              </span>
                            </div>
                            <h3
                              className={`mt-3 text-xl sm:text-2xl font-black text-foreground ${
                                isArabic ? "font-arabic" : "font-alexandria"
                              }`}
                            >
                              {segment.title}
                            </h3>
                          </div>

                          <div className="p-4 sm:p-7 space-y-3">
                            {session.talks.map((talk, talkIndex) => (
                              <div
                                key={`${talk.speaker}-${talkIndex}`}
                                className="flex flex-col sm:flex-row sm:items-start gap-2.5 sm:gap-4 rounded-2xl bg-muted/50 border border-border p-4"
                              >
                                <span
                                  dir="ltr"
                                  className="inline-flex w-fit items-center rounded-lg bg-black px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-white shrink-0"
                                >
                                  {themeNames.get(talk.theme) ?? talk.theme}
                                </span>
                                <div className="min-w-0 flex-1">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <h4
                                      className={`text-sm sm:text-base font-bold text-foreground ${
                                        isArabic ? "font-arabic" : ""
                                      }`}
                                    >
                                      {talk.speaker}
                                    </h4>
                                    {talk.joint && (
                                      <span
                                        className={`inline-flex items-center rounded-full bg-tedx-red/10 px-2 py-0.5 text-[10px] font-bold text-tedx-red ${
                                          isArabic ? "font-arabic" : ""
                                        }`}
                                      >
                                        {t("runOfShow.joint")}
                                      </span>
                                    )}
                                  </div>
                                  <p
                                    className={`mt-1.5 text-sm text-muted-foreground leading-relaxed ${
                                      isArabic ? "font-arabic" : ""
                                    }`}
                                  >
                                    {talk.angle}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </article>
                      ) : (
                        /* ── بطاقة فترة عادية (تسجيل، أداء، استراحة...) ── */
                        <article className="rounded-2xl bg-card border border-border p-4 sm:p-5 flex items-start gap-4 hover:border-tedx-red/20 transition-colors duration-300">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${SEGMENT_ICON_CLASS[segment.kind]}`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                dir="ltr"
                                className="text-sm font-black text-tedx-red tabular-nums"
                              >
                                {segment.time}
                              </span>
                              {segment.tbc && <TbcBadge label={t("runOfShow.tbc")} />}
                            </div>
                            <h3
                              className={`mt-1 text-base font-bold text-foreground ${
                                isArabic ? "font-arabic" : ""
                              }`}
                            >
                              {segment.title}
                            </h3>
                            {segment.description && (
                              <p
                                className={`mt-0.5 text-sm text-muted-foreground leading-relaxed ${
                                  isArabic ? "font-arabic" : ""
                                }`}
                              >
                                {segment.description}
                              </p>
                            )}
                          </div>
                        </article>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <p
            className={`mt-8 text-center text-xs sm:text-sm text-muted-foreground ${
              isArabic ? "font-arabic" : ""
            }`}
          >
            {t("runOfShow.note")}
          </p>

          {TICKETS_OPEN && (
            <div className="mt-10 flex justify-center">
              <AnimatedSlidingButton
                href="/tickets"
                variant="primary"
                className="min-w-[200px]"
              >
                {t("ticketsLabel")}
              </AnimatedSlidingButton>
            </div>
          )}
        </div>
      </section>
    </>
  );
});

export default AgendaContent;
