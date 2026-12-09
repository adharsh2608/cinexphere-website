import AppLink from "./AppLink";
import Img from "./Img";
import { IconArrow } from "./Icons";
import { type Project, projectCategoryName } from "@/content/projects";
import { href } from "@/lib/paths";

export default function ProjectCard({ p, sizes = "(min-width:1024px) 33vw, 100vw" }: { p: Project; sizes?: string }) {
  return (
    <AppLink href={href(`/projects/${p.slug}`)} className="group block" data-reveal>
      <div className="zoom-wrap relative aspect-[4/5] bg-charcoal">
        <Img name={p.images[0].src} alt={p.images[0].alt} sizes={sizes} className="absolute inset-0 h-full w-full object-cover" />
        {p.sample && <span className="badge absolute left-4 top-4">Sample layout</span>}
      </div>
      <div className="flex items-start justify-between gap-6 border-b border-charcoal py-6 transition-colors duration-500 group-hover:border-white">
        <div>
          <p className="t-label text-silver">{projectCategoryName(p.category)}</p>
          <h3 className="t-h3 mt-3">{p.title}</h3>
          <p className="mt-2 text-silver">{p.roomType}</p>
        </div>
        <IconArrow className="mt-8 flex-none text-silver transition-all duration-500 group-hover:translate-x-1 group-hover:text-white" />
      </div>
    </AppLink>
  );
}
