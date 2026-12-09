import { asset } from "@/lib/paths";

/**
 * Official primary logo (white wordmark, plum X, Charcoal band), supplied artwork.
 * Never recreate, recolour, stretch or crop it. Minimum digital width: 160px.
 */
export default function Logo({ width = 176, className = "" }: { width?: number; className?: string }) {
  const w = Math.max(160, width);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset("/brand/cinexphere-logo-primary.png")}
      alt="Cinexphere"
      width={w}
      height={Math.round((w * 228) / 1123)}
      className={`block h-auto ${className}`}
      style={{ width: w }}
    />
  );
}
