import Image, { type ImageProps } from "next/image";

type AppImageProps = Omit<ImageProps, "alt"> & {
  /** Describe the image for people who cannot see it. Use an empty string only for purely decorative images. */
  alt: string;
};

/**
 * Wrapper around next/image.
 * Vector (.svg) files are served as they are, because they are already small and resolution independent.
 * Raster images (jpg, png, webp) go through Next.js optimization as normal.
 */
export function AppImage({ alt, src, unoptimized, ...rest }: AppImageProps) {
  const isSvg = typeof src === "string" && src.toLowerCase().endsWith(".svg");

  return <Image alt={alt} src={src} unoptimized={isSvg ? true : unoptimized} {...rest} />;
}
