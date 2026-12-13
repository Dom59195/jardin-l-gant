import { existingProjectRenditions, type ImageRendition } from "./project-renditions";
export function projectImageProps(
  url: string,
  details?: Record<string, { renditions?: ImageRendition | undefined }>,
) {
  const rendition = details?.[url]?.renditions ?? existingProjectRenditions[url];
  return rendition
    ? {
        src: rendition.large,
        srcSet: `${rendition.small} ${rendition.smallWidth}w, ${rendition.large} ${rendition.largeWidth}w`,
        sizes: "(min-width: 1024px) 600px, (min-width: 640px) 50vw, calc(100vw - 48px)",
        width: rendition.width,
        height: rendition.height,
      }
    : { src: url, width: 1200, height: 900 };
}
