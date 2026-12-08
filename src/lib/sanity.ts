import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";

export const isSanityConfigured = Boolean(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
);

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
      dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
      apiVersion: "2025-01-01",
      useCdn: true,
      timeout: 60000,
    })
  : null;

const builder = sanityClient ? createImageUrlBuilder(sanityClient) : null;

export function urlFor(source: unknown) {
  if (!source || !builder) return null;
  return builder.image(source);
}

/**
 * يبني `srcset` من CDN الخاص بـ Sanity. بدونه يُطلب مقاس واحد صغير
 * (400px مثلًا) ثم يكبره المتصفح على شاشات retina فيبدو ضبابيًا.
 * هنا يختار المتصفح أكبر مقاس يحتاجه فعلاً حسب `sizes`.
 */
export function imageSrcSet(
  source: unknown,
  widths: readonly number[] = [320, 480, 640, 800, 1000, 1200, 1500],
  quality = 85
): string | undefined {
  if (!source || !builder) return undefined;
  return widths
    .map(
      (w) =>
        `${builder.image(source).width(w).quality(quality).auto("format").url()} ${w}w`
    )
    .join(", ");
}
