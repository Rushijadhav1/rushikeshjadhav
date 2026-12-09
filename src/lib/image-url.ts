/**
 * Build an Unsplash URL tuned for the target pixel width and WebP delivery.
 */
export function sizedImageUrl(url: string, width: number, quality = 78): string {
  if (!url.includes("images.unsplash.com")) return url;
  const parsed = new URL(url);
  parsed.searchParams.set("auto", "format");
  parsed.searchParams.set("fm", "webp");
  parsed.searchParams.set("fit", "crop");
  parsed.searchParams.set("w", String(width));
  parsed.searchParams.set("q", String(quality));
  return parsed.toString();
}

/**
 * Generate responsive src/srcSet attributes for Unsplash images.
 */
export function responsiveImageAttrs(url: string, fallbackWidth = 900) {
  if (!url.includes("images.unsplash.com")) {
    return { src: url };
  }
  return {
    src: sizedImageUrl(url, fallbackWidth),
    srcSet: `${sizedImageUrl(url, 560, 74)} 560w, ${sizedImageUrl(url, 900, 78)} 900w, ${sizedImageUrl(url, 1400, 80)} 1400w`,
  };
}
