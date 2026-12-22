import dimensions from "@/config/photos.json";
import { images, type ImageKey } from "@/config/studio";
export function Photo({
  id,
  sizes = "(min-width: 1024px) 40vw, 100vw",
  priority = false,
  className = "",
  decorative = false,
}: {
  id: ImageKey;
  sizes?: string;
  priority?: boolean;
  className?: string;
  decorative?: boolean;
}) {
  const { width, height, widths } = dimensions[id];
  const path = (w: number) => "/photos/" + id + "-" + w + ".webp";
  const srcSet = widths.map((w) => path(w) + " " + w + "w").join(", ");
  return (
    <>
      {priority && (
        <link
          rel="preload"
          as="image"
          type="image/webp"
          imageSrcSet={srcSet}
          imageSizes={sizes}
          fetchPriority="high"
        />
      )}
      <picture className={className}>
        <source type="image/webp" srcSet={srcSet} sizes={sizes} />
        <img
          src={path(widths[Math.min(1, widths.length - 1)])}
          width={width}
          height={height}
          alt={decorative ? "" : images[id]}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
        />
      </picture>
    </>
  );
}
