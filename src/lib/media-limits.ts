export const MEDIA_CATEGORIES = ["ready-to-wear", "accessories", "fabrics", "bespoke"];
export const MAX_IMAGE = 8 * 1024 * 1024; // 8 MB
export const MAX_VIDEO = 60 * 1024 * 1024; // 60 MB

/** True for files stored in Vercel Blob (public store). */
export function isBlobUrl(url: string): boolean {
  try {
    return new URL(url).hostname.endsWith(".public.blob.vercel-storage.com");
  } catch {
    return false;
  }
}
