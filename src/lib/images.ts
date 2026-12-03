export type ImageWidth = 540 | 900 | 1080 | 1600;

/**
 * Swap the width suffix on a responsive image path.
 * `/images/run-it-up-1080.webp` + 540 → `/images/run-it-up-540.webp`
 */
export function imageWidth(path: string, width: ImageWidth): string {
  return path.replace(/-\d+\.webp$/, `-${width}.webp`);
}

/** Build an img srcSet from a single responsive image path. */
export function imageSrcSet(path: string, widths: ImageWidth[]): string {
  return widths
    .map((width) => `${imageWidth(path, width)} ${width}w`)
    .join(", ");
}
