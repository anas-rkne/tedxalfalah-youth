// proxy.ts — كان اسمه middleware.ts قبل Next 16 (أُعيدت التسمية إلى proxy).
// ⚠️ موضعه داخل `src/` لا جذر المشروع: الوثيقة تشترط أن يكون بمستوى `app`،
// و`app` هنا داخل `src`. وضعه في الجذر سابقاً هو سبب عدم عمل `x-stage-mode`.
import { NextResponse, type NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { APPLICATIONS_OPEN, TICKETS_OPEN } from './lib/constants';

const intlMiddleware = createMiddleware({
  locales: routing.locales,
  defaultLocale: routing.defaultLocale,
  localePrefix: routing.localePrefix, // يأخذ 'always' من ملف التكوين
});

const LOCALES: readonly string[] = routing.locales;

/** يفصل اللغة عن بقية المسار: `/en/apply` ⇒ `{ locale: "en", rest: "/apply" }`. */
function splitLocale(pathname: string): { locale: string; rest: string } {
  const first = pathname.split('/')[1] ?? '';
  if (LOCALES.includes(first)) {
    return { locale: first, rest: pathname.slice(first.length + 1) || '/' };
  }
  return { locale: routing.defaultLocale, rest: pathname };
}

/**
 * بوّابة المسارات المغلقة — تحويل HTTP حقيقي (307).
 *
 * ⚠️ لماذا هنا وليس `redirect()` داخل الصفحة؟
 * لأن `redirect()` في سياق البثّ (streaming) لا يُرسل 307؛ يُرسل 200 ثم
 * يحقن تحويلاً على العميل. النتيجة أن صفحة التقديم تُخدَم بكامل نموذجها لمن
 * يطلبها مباشرة أو لمحرك بحث، ثم تُحوَّل بعد التنزيل. أما الـproxy فيقطع
 * الطلب قبل التصيير ويعيد 307 نظيفاً.
 *
 * ⚠️ قيمة العلم تُحقن وقت البناء (NEXT_PUBLIC_*)، ففتح المسار يحتاج إعادة
 * بناء لا مجرد إعادة تشغيل.
 */
function closedRouteRedirect(request: NextRequest): NextResponse | null {
  const { locale, rest } = splitLocale(request.nextUrl.pathname);

  const isApply = /^\/apply(\/|$)/.test(rest);
  const isTickets = /^\/tickets(\/|$)/.test(rest);

  if (isApply && !APPLICATIONS_OPEN) {
    return NextResponse.redirect(new URL(`/${locale}`, request.url), 307);
  }
  if (isTickets && !TICKETS_OPEN) {
    return NextResponse.redirect(new URL(`/${locale}`, request.url), 307);
  }
  return null;
}

export function proxy(request: NextRequest) {
  const closed = closedRouteRedirect(request);
  if (closed) return closed;

  const pathname = request.nextUrl.pathname;

  // شاشات العرض (screen/speaker) تُعطى علامة تُخفي بها الـ layout
  // الـ header/footer وعناصر الموقع — لعرض ملء الشاشة.
  const isStage =
    pathname.includes('/live/screen') || pathname.includes('/live/speaker');

  const response = intlMiddleware(request);

  if (isStage) {
    response.headers.set('x-stage-mode', '1');
  }

  return response;
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
