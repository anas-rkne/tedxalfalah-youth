/**
 * أجندة يوم الفعالية — بيانات ثابتة ثنائية اللغة.
 *
 * المصدر: ملف الأجندة الإعلامية (TEDx Al Falah Youth 2026 — Media Agenda).
 * لا تُعرض عبارات المسودة الداخلية من الملف (نسخة عمل / ترتيب مقترح)؛
 * فقط المحتوى الموجّه للجمهور: المحاور، الجدول التشغيلي، والمتحدثون وزوايا التغطية.
 */

export type AgendaThemeId = "spark" | "leap" | "ripple" | "beyond";

export type AgendaSegmentKind =
  | "registration"
  | "seating"
  | "performance"
  | "welcome"
  | "session"
  | "break"
  | "prayer"
  | "activation";

export interface AgendaTheme {
  id: AgendaThemeId;
  /** اسم المحور اللاتيني (ثابت في اللغتين: SPARK / LEAP / RIPPLE / BEYOND) */
  name: string;
  tagline: string;
}

export interface AgendaTalk {
  theme: AgendaThemeId;
  speaker: string;
  /** زاوية التغطية / وصف قصير للمحادثة */
  angle: string;
  /** محادثة مشتركة بين متحدثين — تُحسب متحدثين اثنين */
  joint?: boolean;
}

export interface AgendaSession {
  id: number;
  label: string;
  themesLabel: string;
  talks: AgendaTalk[];
}

export interface AgendaSegment {
  time: string;
  kind: AgendaSegmentKind;
  title: string;
  description?: string;
  /** فترة لم تُعتمد تفاصيلها بعد — تظهر بشارة «يُعلن لاحقاً» */
  tbc?: boolean;
  /** يربط الفترة بجلسة المحادثات في `sessions` */
  sessionId?: number;
}

export interface AgendaData {
  eventLine: string;
  themes: AgendaTheme[];
  sessions: AgendaSession[];
  segments: AgendaSegment[];
}

const EN: AgendaData = {
  eventLine: "Saturday, 19 December 2026 • Nabdh Al Falah, Abu Dhabi",
  themes: [
    { id: "spark", name: "SPARK", tagline: "Where every idea begins" },
    { id: "leap", name: "LEAP", tagline: "Choosing to take the first step" },
    { id: "ripple", name: "RIPPLE", tagline: "When one idea reaches others" },
    { id: "beyond", name: "BEYOND", tagline: "Imagining what comes next" },
  ],
  sessions: [
    {
      id: 1,
      label: "Session 1",
      themesLabel: "SPARK → LEAP",
      talks: [
        {
          theme: "spark",
          speaker: "Harith Saeed",
          angle:
            "Youth football: talent, confidence, discipline and the support young players need.",
        },
        {
          theme: "spark",
          speaker: "Paresh Joshi",
          angle:
            "Why financial security begins with smart decisions, not a bigger salary.",
        },
        {
          theme: "spark",
          speaker: "Vedant Gupta",
          angle:
            "Can Minecraft help the next generation imagine and shape the future?",
        },
        {
          theme: "leap",
          speaker: "Leian Saleh",
          angle:
            "From Peking Opera to discovering an unexpected talent through curiosity and trying.",
        },
      ],
    },
    {
      id: 2,
      label: "Session 2",
      themesLabel: "LEAP → RIPPLE",
      talks: [
        {
          theme: "leap",
          speaker: "Shamma Al Dhahouri",
          angle:
            "How giving writing a chance revealed a talent she had once dismissed.",
        },
        {
          theme: "ripple",
          speaker: "Eissa Nader Al Mousawi",
          angle:
            "Arabic, English and French as bridges across cultures, without losing one's identity.",
        },
        {
          theme: "ripple",
          speaker: "Hamad Al Ahbabi",
          angle:
            "How one child's involvement in heritage, environment and community can inspire others.",
        },
      ],
    },
    {
      id: 3,
      label: "Session 3",
      themesLabel: "BEYOND",
      talks: [
        {
          theme: "beyond",
          speaker: "Bhadhra Vivek",
          angle:
            "The Fear of Being Average: achievement, comparison and the meaning of self-worth.",
        },
        {
          theme: "beyond",
          speaker: "Fatima Al Jabri",
          angle:
            "Preserving the stories and memories of elders for generations to come.",
        },
        {
          theme: "beyond",
          speaker: "H.E. Ayman Othman Al Barout & Abdulla Khalil Al Dhuhoori",
          angle:
            "Joint talk: moving from symbolic listening to meaningful child participation.",
          joint: true,
        },
      ],
    },
  ],
  segments: [
    {
      time: "10:00–10:45",
      kind: "registration",
      title: "Registration & arrivals",
      description: "Guest check-in / venue atmosphere",
    },
    {
      time: "10:45–11:00",
      kind: "seating",
      title: "Audience seating",
      description: "House opens / guests take seats",
    },
    {
      time: "11:00–11:05",
      kind: "performance",
      title: "Opening performance",
      description: "Performance 1",
      tbc: true,
    },
    {
      time: "11:05–11:10",
      kind: "welcome",
      title: "MC welcome",
      description: "Opening remarks / introduction",
    },
    {
      time: "11:10–12:00",
      kind: "session",
      title: "Talk session 1",
      sessionId: 1,
    },
    {
      time: "12:00–12:15",
      kind: "performance",
      title: "Performance",
      description: "Performance 2",
      tbc: true,
    },
    {
      time: "12:15–13:00",
      kind: "break",
      title: "Lunch & Dhuhr prayer break",
      description: "Food service and prayer facilities",
      tbc: true,
    },
    {
      time: "13:05–13:45",
      kind: "session",
      title: "Talk session 2",
      sessionId: 2,
    },
    {
      time: "13:45–14:00",
      kind: "performance",
      title: "Performance",
      description: "Performance 3",
      tbc: true,
    },
    {
      time: "14:00–14:20",
      kind: "break",
      title: "Refreshment break",
      description: "Coffee / refreshments / networking",
    },
    {
      time: "14:25–15:20",
      kind: "session",
      title: "Talk session 3",
      sessionId: 3,
    },
    {
      time: "15:20–15:40",
      kind: "prayer",
      title: "Asr prayer break",
      description: "Prayer and transition to community activities",
    },
    {
      time: "15:40–21:00",
      kind: "activation",
      title: "Community activation",
      description: "Community collaboration",
      tbc: true,
    },
  ],
};

const AR: AgendaData = {
  eventLine: "السبت، ١٩ ديسمبر ٢٠٢٦ • نبض الفلاح، أبوظبي",
  themes: [
    { id: "spark", name: "SPARK", tagline: "شرارة البداية" },
    { id: "leap", name: "LEAP", tagline: "خطوة التجربة" },
    { id: "ripple", name: "RIPPLE", tagline: "امتداد الأثر" },
    { id: "beyond", name: "BEYOND", tagline: "آفاق أبعد" },
  ],
  sessions: [
    {
      id: 1,
      label: "الجلسة الأولى",
      themesLabel: "SPARK → LEAP",
      talks: [
        {
          theme: "spark",
          speaker: "حارث سعيد",
          angle:
            "تطوير المواهب الكروية الشابة، وبناء الثقة والانضباط إلى جانب المهارة.",
        },
        {
          theme: "spark",
          speaker: "باريش جوشي",
          angle:
            "لماذا يبدأ الاستقرار المالي بالقرارات الصحيحة، وليس بارتفاع الراتب فقط؟",
        },
        {
          theme: "spark",
          speaker: "فيدانت غوبتا",
          angle:
            "هل تساعد ماينكرافت الجيل الجديد على تخيّل المستقبل وصناعته؟",
        },
        {
          theme: "leap",
          speaker: "ليان صالح",
          angle:
            "من أوبرا بكين إلى اكتشاف موهبة جديدة بفضل الفضول وخوض التجربة.",
        },
      ],
    },
    {
      id: 2,
      label: "الجلسة الثانية",
      themesLabel: "LEAP → RIPPLE",
      talks: [
        {
          theme: "leap",
          speaker: "شما الظهوري",
          angle:
            "كيف قادتها تجربة الكتابة إلى اكتشاف موهبة كانت تستبعدها من قبل.",
        },
        {
          theme: "ripple",
          speaker: "عيسى نادر الموسوي",
          angle:
            "العربية والإنجليزية والفرنسية جسور للتواصل مع الثقافات مع الحفاظ على الهوية.",
        },
        {
          theme: "ripple",
          speaker: "حمد الأحبابي",
          angle:
            "كيف يمكن لمشاركة طفل في التراث والبيئة والمجتمع أن تلهم غيره؟",
        },
      ],
    },
    {
      id: 3,
      label: "الجلسة الثالثة",
      themesLabel: "BEYOND",
      talks: [
        {
          theme: "beyond",
          speaker: "بهادرا فيفيك",
          angle:
            "الخوف من أن نكون عاديين: الإنجاز والمقارنة وقيمة الإنسان بعيداً عن النتائج.",
        },
        {
          theme: "beyond",
          speaker: "فاطمة الجابري",
          angle:
            "كيف نحفظ سوالف كبار السن وذكرياتهم وننقلها للأجيال القادمة؟",
        },
        {
          theme: "beyond",
          speaker: "سعادة أيمن عثمان الباروت وعبدالله خليل الظهوري",
          angle:
            "مشاركة مشتركة عن الانتقال من الاستماع الشكلي إلى إشراك الأطفال بشكل حقيقي.",
          joint: true,
        },
      ],
    },
  ],
  segments: [
    {
      time: "١٠:٠٠\u200E–\u200E١٠:٤٥",
      kind: "registration",
      title: "التسجيل والوصول",
      description: "تسجيل الحضور / أجواء المكان",
    },
    {
      time: "١٠:٤٥\u200E–\u200E١١:٠٠",
      kind: "seating",
      title: "جلوس الجمهور",
      description: "فتح القاعة / جلوس الحضور",
    },
    {
      time: "١١:٠٠\u200E–\u200E١١:٠٥",
      kind: "performance",
      title: "الأداء الافتتاحي",
      description: "الأداء ١",
      tbc: true,
    },
    {
      time: "١١:٠٥\u200E–\u200E١١:١٠",
      kind: "welcome",
      title: "ترحيب مقدّم الحفل",
      description: "كلمة الترحيب / التقديم",
    },
    {
      time: "١١:١٠\u200E–\u200E١٢:٠٠",
      kind: "session",
      title: "الجلسة الأولى",
      sessionId: 1,
    },
    {
      time: "١٢:٠٠\u200E–\u200E١٢:١٥",
      kind: "performance",
      title: "أداء",
      description: "الأداء ٢",
      tbc: true,
    },
    {
      time: "١٢:١٥\u200E–\u200E١٣:٠٠",
      kind: "break",
      title: "غداء واستراحة صلاة الظهر",
      description: "خدمة الطعام ومرافق الصلاة",
      tbc: true,
    },
    {
      time: "١٣:٠٥\u200E–\u200E١٣:٤٥",
      kind: "session",
      title: "الجلسة الثانية",
      sessionId: 2,
    },
    {
      time: "١٣:٤٥\u200E–\u200E١٤:٠٠",
      kind: "performance",
      title: "أداء",
      description: "الأداء ٣",
      tbc: true,
    },
    {
      time: "١٤:٠٠\u200E–\u200E١٤:٢٠",
      kind: "break",
      title: "استراحة ضيافة",
      description: "قهوة / مرطبات / تواصل",
    },
    {
      time: "١٤:٢٥\u200E–\u200E١٥:٢٠",
      kind: "session",
      title: "الجلسة الثالثة",
      sessionId: 3,
    },
    {
      time: "١٥:٢٠\u200E–\u200E١٥:٤٠",
      kind: "prayer",
      title: "استراحة صلاة العصر",
      description: "الصلاة والانتقال إلى الفعالية المجتمعية",
    },
    {
      time: "١٥:٤٠\u200E–\u200E٢١:٠٠",
      kind: "activation",
      title: "الفعالية المجتمعية",
      description: "تعاون مجتمعي",
      tbc: true,
    },
  ],
};

export function getAgenda(locale: string): AgendaData {
  return locale === "ar" ? AR : EN;
}

export function getAgendaStats(agenda: AgendaData) {
  const talks = agenda.sessions.reduce((sum, s) => sum + s.talks.length, 0);
  const speakers = agenda.sessions.reduce(
    (sum, s) => sum + s.talks.reduce((n, t) => n + (t.joint ? 2 : 1), 0),
    0
  );
  return { talks, speakers, themes: agenda.themes.length };
}
