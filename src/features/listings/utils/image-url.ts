const IMAGEKIT_HOST = 'ik.imagekit.io';

/** Asks ImageKit for a resized copy; originals are often several megabytes. */
export function resizedImageUrl(url: string, width: number): string {
  if (!URL.canParse(url)) return url;

  const parsed = new URL(url);
  if (parsed.hostname !== IMAGEKIT_HOST) return url;

  // c-at_max prevents enlarging images that are already smaller.
  parsed.searchParams.set('tr', `w-${width},c-at_max`);
  return parsed.toString();
}
