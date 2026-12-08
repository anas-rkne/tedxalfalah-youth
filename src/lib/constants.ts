export const APPLICATION_DEADLINE =
  process.env.APPLICATION_DEADLINE || "2026-09-24T23:59:59+04:00";

/**
 * بوابات إظهار المسارات — مصدر الحقيقة الوحيد.
 *
 * ⚠️ لماذا أعلام صريحة بدل الاعتماد على موعد الإغلاق وحده؟
 * لأن الموعد يغلق **النموذج** فقط، بينما المطلوب إخفاء **كل مدخل** إليه
 * (nav، الفوتر، الهيرو، قسم الرئيسية). ولأن التقديم سيعود الموسم القادم
 * والتذاكر ستُفتح لاحقاً: مفتاح واحد يُعيد كل شيء بلا لمس تصميم.
 *
 * الافتراضي `false` = مغلق. الفتح يتطلّب `NEXT_PUBLIC_*=true` صراحةً،
 * فلا يُفتح المسار سهواً بنشر ناقص المتغيّرات.
 */
export const APPLICATIONS_OPEN =
  process.env.NEXT_PUBLIC_APPLICATIONS_OPEN === "true";

export const TICKETS_OPEN = process.env.NEXT_PUBLIC_TICKETS_OPEN === "true";

/**
 * رعاة يظهرون في **صفحة الرعاة فقط**، ولا يُعرضون في شريط الصفحة الرئيسية.
 *
 * ⚠️ لماذا قائمة في الكود وليس حقلاً في Sanity؟
 * لأن المطلوب إخفاء راعٍ واحد من موضع واحد بلا تغيير في المحتوى أو في
 * لوحة الإدارة. حقل `showOnHomepage` كان سيتطلّب تعديل كل وثيقة موجودة
 * (والافتراضي حينها `undefined` = ظاهر، فلا يتغيّر شيء على الموقع الحيّ).
 *
 * ⚠️ المقارنة بالاسم المطبَّع (trim + lowercase) لا بالمعرّف: معرّف Sanity
 * يتغيّر لو حُذف السجل وأُعيد إنشاؤه، والاسم هو ما يتعرّف عليه الفريق.
 *
 * أضف اسماً هنا لإخفائه من الرئيسية. صفحة `/sponsors` لا تتأثر إطلاقاً.
 *
 * فارغة حالياً: كل الرعاة — بما فيهم The Knot — يظهرون في الرئيسية.
 */
export const HOMEPAGE_HIDDEN_SPONSOR_NAMES: readonly string[] = [];

export const SITE_URL =
  process.env.BASE_URL || "https://www.tedxalfalahyouth.com";
