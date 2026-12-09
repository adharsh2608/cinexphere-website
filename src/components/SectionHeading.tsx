type Props = { label?: string; index?: number; title: string; intro?: React.ReactNode; display?: boolean; className?: string; id?: string; as?: "h1" | "h2" };

/** Section heading. `index` adds a chapter number to the label ("03 / Services"). */
export default function SectionHeading({ label, index, title, intro, display = true, className = "", id, as: Tag = "h2" }: Props) {
  return (
    <div className={`max-w-3xl ${className}`} data-reveal>
      {label && (
        <p className="eyebrow-cx">
          {index !== undefined && <span className="index">{String(index).padStart(2, "0")} /</span>} {label}
        </p>
      )}
      <Tag id={id} className={`${display ? "t-display" : "t-h1"} ${label ? "mt-5" : ""}`}>{title}</Tag>
      {intro && <div className="t-body mt-6 text-silver">{intro}</div>}
    </div>
  );
}
