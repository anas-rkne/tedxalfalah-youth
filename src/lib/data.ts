import { sanityClient, isSanityConfigured, urlFor, imageSrcSet } from "./sanity";
import { Speaker, TeamMember, Activation, Sponsor, Session, EventInfo, GalleryImage } from "./types";

async function fetchSanity<T>(groq: string): Promise<T | null> {
  if (!isSanityConfigured || !sanityClient) return null;
  try {
    return await sanityClient.fetch<T>(groq);
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("[Sanity] Fetch failed:", error);
    }
    return null;
  }
}

export async function getSpeakers(): Promise<Speaker[]> {
  type Raw = {
    id: string;
    name: string;
    photo: { _ref: string } | null;
    shortDescriptor: string | null;
    talkTitle: string | null;
    themeConnection: string | null;
    bio: string | null;
    socialLinks: { instagram?: string; linkedin?: string; x?: string } | null;
    wave: number;
    order: number | null;
    isPublished: boolean;
  };

  const raw = await fetchSanity<Raw[]>(
    `*[_type == "speaker" && (!defined(isPublished) || isPublished == true)] | order(wave asc, order asc, name asc) {
      "id": _id,
      name,
      photo,
      shortDescriptor,
      talkTitle,
      themeConnection,
      bio,
      socialLinks,
      wave,
      order,
      isPublished
    }`
  );
  if (!raw) return [];

  return raw.map((s) => ({
    id: s.id,
    name: s.name,
    // الصورة الأصلية تبقى في Sanity كما هي؛ نطلب نسخة كبيرة كـ fallback
    // ونترك `srcset` يختار المقاس المناسب لكل شاشة.
    imageUrl: s.photo
      ? urlFor(s.photo)?.width(1200).quality(85).auto("format").url() ?? null
      : null,
    imageSrcSet: s.photo ? imageSrcSet(s.photo) : undefined,
    shortDescriptor: s.shortDescriptor ?? "",
    talkTitle: s.talkTitle ?? "",
    themeConnection: s.themeConnection ?? "",
    bio: s.bio ?? "",
    socialLinks: s.socialLinks ?? {},
    wave: s.wave,
    order: s.order ?? 0,
    isPublished: s.isPublished,
  }));
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  // --- التعديل الأول: إضافة `bio` إلى نوع Raw ---
  type Raw = {
    id: string;
    name: string;
    photo: { _ref: string } | null;
    role: string;
    department: TeamMember["department"];
    quote: string | null;
    linkedinUrl: string | null;
    isPublished: boolean;
    bio: string | null; // <--- أضفنا هذا
  };
  // ----------------------------------------------

  const raw = await fetchSanity<Raw[]>(
    `*[_type == "teamMember" && (!defined(isPublished) || isPublished == true)] | order(coalesce(order, 99999) asc, _createdAt asc, name asc) {
      "id": _id,
      name,
      photo,
      role,
      department,
      quote,
      linkedinUrl,
      isPublished,
      bio  // <--- أضفنا هذا الحقل إلى الاستعلام
    }`
  );
  if (!raw) return [];

  return raw.map((m) => ({
    id: m.id,
    name: m.name,
    imageUrl: m.photo ? urlFor(m.photo)?.width(800).quality(85).auto("format").url() ?? null : null,
    role: m.role,
    department: m.department,
    quote: m.quote ?? undefined,
    linkedinUrl: m.linkedinUrl ?? undefined,
    bio: m.bio ?? undefined, // <--- التعديل الثالث: تعيين القيمة إلى undefined إذا كانت null
  }));
}

export async function getActivations(): Promise<Activation[]> {
  type Raw = {
    id: string;
    name: string;
    image: { _ref: string } | null;
    description: string;
    locationInVenue: string | null;
    order: number;
    isPublished: boolean;
  };

  const raw = await fetchSanity<Raw[]>(
    `*[_type == "activation" && (!defined(isPublished) || isPublished == true)] | order(order asc) {
      "id": _id,
      name,
      image,
      description,
      locationInVenue,
      order,
      isPublished
    }`
  );
  if (!raw) return [];

  return raw.map((a) => ({
    id: a.id,
    name: a.name,
    imageUrl: a.image ? urlFor(a.image)?.width(600).quality(80).url() ?? null : null,
    description: a.description,
    locationInVenue: a.locationInVenue ?? "",
    order: a.order,
  }));
}

/**
 * شركاء مُثبّتون في الشيفرة: شعارهم ملف ثابت داخل `public/`، فيظهرون
 * دائماً — حتى لو كان Sanity غير مُهيّأ أو فشل جلبه — ولا يتكرّرون إن
 * وُجدوا في القاعدة تحت الاسم نفسه.
 */
const STATIC_SPONSORS: Sponsor[] = [
  {
    id: "528",
    name: "528",
    logoUrl: "/images/sponsors/528.png",
    tier: "Platinum",
    websiteUrl: "https://528.ae/",
    isPublished: true,
  },
  {
    id: "abu-dhabi-media-network",
    name: "Abu Dhabi Media Network",
    logoUrl: "/images/sponsors/abu-dhabi-media-network.png",
    tier: "Platinum",
    websiteUrl: "https://www.admn.ae/en/",
    isPublished: true,
  },
  {
    id: "majid",
    name: "Majid",
    logoUrl: "/images/sponsors/majid.png",
    tier: "Platinum",
    websiteUrl: "https://www.majidalfuttaim.com/",
    isPublished: true,
  },
];

/**
 * ترتيب ظهور الرعاة المعتمد من العميل. الأسماء غير المذكورة هنا تُعرض
 * بعدهم أبجدياً، فلا يختفي أي راعٍ أُضيف لاحقاً في Sanity بسبب غيابه عن القائمة.
 */
const SPONSOR_DISPLAY_ORDER: readonly string[] = [
  "the knot",
  "528",
  "abu dhabi media network",
  "majid",
  "khalifa initiatives",
];

function normalizeSponsorName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, " ");
}

/**
 * روابط مواقع الرعاة غير المضبوطة في Sanity بعد. القيمة في Sanity تتقدّم
 * عليها إن وُجدت، فالخريطة هنا حلّ مؤقت لا يمنع الفريق من تحديث المحتوى.
 */
const SPONSOR_WEBSITE_OVERRIDES: Record<string, string> = {
  "the knot": "https://theknot.ae/",
};

function mergeSponsors(fromCms: Sponsor[]): Sponsor[] {
  // المقارنة بالاسم لا بالمعرّف: معرّف Sanity يتغيّر لو حُذف السجل وأُعيد
  // إنشاؤه، والاسم هو ما يتعرّف عليه الفريق.
  const known = new Set(fromCms.map((s) => normalizeSponsorName(s.name)));
  const extras = STATIC_SPONSORS.filter(
    (s) => !known.has(normalizeSponsorName(s.name))
  );

  return [...fromCms, ...extras]
    .map((sponsor, index) => ({ sponsor, index }))
    .sort((a, b) => {
      const rank = (name: string) => {
        const found = SPONSOR_DISPLAY_ORDER.indexOf(normalizeSponsorName(name));
        return found === -1 ? SPONSOR_DISPLAY_ORDER.length : found;
      };
      const byRank = rank(a.sponsor.name) - rank(b.sponsor.name);
      if (byRank !== 0) return byRank;
      return a.sponsor.name.localeCompare(b.sponsor.name) || a.index - b.index;
    })
    .map(({ sponsor }) => sponsor);
}

export async function getSponsors(): Promise<Sponsor[]> {
  type Raw = {
    id: string;
    name: string;
    logo: { _ref: string } | null;
    tier: Sponsor["tier"];
    websiteUrl: string | null;
    isPublished: boolean;
  };

  const raw = await fetchSanity<Raw[]>(
    `*[_type == "sponsor" && (!defined(isPublished) || isPublished == true)] | order(name asc) {
      "id": _id,
      name,
      logo,
      tier,
      websiteUrl,
      isPublished
    }`
  );

  const fromCms = !raw
    ? []
    : raw.map((s) => ({
        id: s.id,
        name: s.name,
        logoUrl: s.logo ? urlFor(s.logo)?.width(200).quality(80).url() ?? null : null,
        tier: s.tier,
        websiteUrl:
          s.websiteUrl ??
          SPONSOR_WEBSITE_OVERRIDES[normalizeSponsorName(s.name)],
      }));

  return mergeSponsors(fromCms);
}

export async function getSessions(): Promise<Session[]> {
  const data = await fetchSanity<Session[]>(
    `*[_type == "session" && (!defined(isPublished) || isPublished == true)] | order(startTime asc) {
      "id": _id,
      title,
      type,
      startTime,
      endTime,
      "speakerName": speaker->name,
      "speakerId": speaker->_id,
      location,
      description
    }`
  );
  return data ?? [];
}

export async function getEventInfo(): Promise<EventInfo | null> {
  return fetchSanity<EventInfo>(
    `*[_type == "eventInfo"][0] {
      title,
      date,
      venue,
      showSpeakers,
      showSponsors,
      showTeam
    }`
  );
}

export async function getGalleryImages(): Promise<GalleryImage[]> {
  type Raw = {
    id: string;
    image: { _ref: string } | null;
    alt: string | null;
    caption: string | null;
    category: GalleryImage["category"];
    width: number;
    height: number;
    isPublished: boolean;
  };

  const raw = await fetchSanity<Raw[]>(
    `*[_type == "galleryImage" && (!defined(isPublished) || isPublished == true)] | order(order asc) {
      "id": _id,
      image,
      alt,
      caption,
      category,
      "width": image.asset->metadata.dimensions.width,
      "height": image.asset->metadata.dimensions.height
    }`
  );
  if (!raw) return [];

  return raw.map((g) => ({
    id: g.id,
    src: g.image ? urlFor(g.image)?.width(1200).quality(80).url() ?? null : null,
    alt: g.alt ?? "",
    caption: g.caption ?? undefined,
    category: g.category,
    width: g.width,
    height: g.height,
  }));
}