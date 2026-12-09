type Props = { label?: string; title: string; intro?: React.ReactNode; display?: boolean; className?: string; id?: string; as?: "h1" | "h2" };

export default function SectionHeading({ label, title, intro, display = true, className = "", id, as: Tag = "h2" }: Props) {
  return (
    <div className={`max-w-3xl ${className}`} data-reveal>
      {label && <p className="t-label text-silver">{label}</p>}
      <Tag id={id} className={`${display ? "t-display" : "t-h1"} ${label ? "mt-5" : ""}`}>{title}</Tag>
      {intro && <div className="t-body mt-6 text-silver">{intro}</div>}
    </div>
  );
}
