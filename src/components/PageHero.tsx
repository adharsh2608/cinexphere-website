import Img from "./Img";

type Props = { label: string; title: string; intro?: string; image: string; alt: string; children?: React.ReactNode; tall?: boolean };

/** Full-bleed cinematic page header. Text sits on the dark part of the image (no overlay gradients). */
export default function PageHero({ label, title, intro, image, alt, children, tall }: Props) {
  return (
    <section className={`relative flex items-end overflow-hidden bg-cinema ${tall ? "min-h-[88svh]" : "min-h-[68svh] md:min-h-[72svh]"}`}>
      <div className="hero-media absolute inset-0">
        <Img name={image} alt={alt} priority sizes="100vw" className="h-full w-full object-cover object-[70%_50%]" />
      </div>
      <div className="container-cx relative pb-16 pt-40 md:pb-24">
        <div className="hero-in max-w-3xl">
          <p className="t-label text-silver">{label}</p>
          <h1 className="t-display mt-5">{title}</h1>
          {intro && <p className="t-body mt-6 text-white">{intro}</p>}
          {children && <div className="mt-10 flex flex-wrap gap-4">{children}</div>}
        </div>
      </div>
    </section>
  );
}
