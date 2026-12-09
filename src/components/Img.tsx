import { asset } from "@/lib/paths";
import manifest from "@/content/images.json";

type Manifest = Record<string, { w: number; h: number; widths: number[] }>;
const images = manifest as Manifest;

type Props = {
  name: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * Responsive image from /public/images (pre-generated WebP widths, see scripts/images.py).
 * Replace a render with real photography by dropping a new source into
 * assets/images and re-running the script; the name stays the same.
 */
export default function Img({ name, alt, sizes = "100vw", priority, className }: Props) {
  const meta = images[name];
  if (!meta) throw new Error(`Unknown image: ${name}`);
  const srcSet = meta.widths.map((w) => `${asset(`/images/${name}-${w}.webp`)} ${w}w`).join(", ");
  const fallback = meta.widths.includes(1600) ? 1600 : meta.widths[meta.widths.length - 1];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(`/images/${name}-${fallback}.webp`)}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={meta.w}
      height={meta.h}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding={priority ? "sync" : "async"}
      className={className}
    />
  );
}
