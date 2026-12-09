/* eslint-disable @next/next/no-img-element -- Prebuilt srcSet files are served directly for static export. */
import manifest from "@/data/responsiveImageManifest.json";

type ResponsiveImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  fill?: boolean;
  priority?: boolean;
  unoptimized?: boolean;
  width?: number;
  height?: number;
  loading?: "eager" | "lazy";
};

const optimizedOutputDirectory = "/images/optimized";

function getVariants(src: string) {
  const asset = manifest[src as keyof typeof manifest] as
    | { prefix: string; widths: number[]; sourceWidth?: number }
    | undefined;
  if (!asset) return null;

  return {
    variants: asset.widths.map((width) => ({
      width,
      src: `${optimizedOutputDirectory}/${asset.prefix}-${width}.webp`,
    })),
    original: asset.sourceWidth ? { width: asset.sourceWidth, src } : null,
  };
}

export default function ResponsiveImage({
  src,
  alt,
  className,
  sizes,
  fill = false,
  priority = false,
  unoptimized,
  width,
  height,
  loading,
}: ResponsiveImageProps) {
  const variants = getVariants(src);

  const imageVariants = variants && !unoptimized ? variants.variants : null;

  const sourceCandidates = imageVariants
    ? variants?.original ? [...imageVariants, variants.original] : imageVariants
    : null;
  const srcSet = sourceCandidates?.map(({ src: variantSrc, width: variantWidth }) => `${variantSrc} ${variantWidth}w`).join(", ");
  const imageClassName = fill
    ? `absolute inset-0 h-full w-full ${className ?? ""}`.trim()
    : className;

  return (
    <img
      src={sourceCandidates?.[sourceCandidates.length - 1]?.src ?? src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      className={imageClassName}
      width={width}
      height={height}
      loading={loading ?? (priority ? "eager" : "lazy")}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
    />
  );
}
