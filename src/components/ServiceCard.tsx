import AppLink from "./AppLink";
import Img from "./Img";
import { IconArrow } from "./Icons";
import type { Service } from "@/content/services";
import { href } from "@/lib/paths";

export default function ServiceCard({ s, large, sizes }: { s: Service; large?: boolean; sizes?: string }) {
  return (
    <AppLink href={href(`/services/${s.slug}`)} className="group block" data-reveal>
      <div className={`zoom-wrap relative bg-charcoal ${large ? "aspect-[4/3] lg:aspect-[16/11]" : "aspect-[4/3]"}`}>
        <Img name={s.image} alt={s.alt} sizes={sizes ?? (large ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw")} className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <div className="flex items-start justify-between gap-6 border-b border-charcoal py-6 transition-colors duration-500 group-hover:border-white">
        <div>
          <p className="t-label text-silver">{s.number}</p>
          <h3 className="t-h3 mt-3">{s.name}</h3>
          <p className="mt-2 text-silver">{s.short}</p>
        </div>
        <IconArrow className="mt-8 flex-none text-silver transition-all duration-500 group-hover:translate-x-1 group-hover:text-white" />
      </div>
    </AppLink>
  );
}
