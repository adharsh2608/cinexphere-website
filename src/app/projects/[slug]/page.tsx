import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Img from "@/components/Img";
import AppLink from "@/components/AppLink";
import PlaceholderNote from "@/components/PlaceholderNote";
import ProjectCard from "@/components/ProjectCard";
import CTASection from "@/components/CTASection";
import { projects, getProject, projectCategoryName } from "@/content/projects";
import { href } from "@/lib/paths";

export const dynamicParams = false;
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.approach.slice(0, 160), alternates: { canonical: `/projects/${p.slug}/` }, robots: p.sample ? { index: false } : undefined };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const others = projects.filter((x) => x.slug !== p.slug);
  const [lead, ...rest] = p.images;
  return (
    <>
      <section className="relative flex min-h-[80svh] items-end overflow-hidden" aria-labelledby="project-title">
        <div className="hero-media absolute inset-0"><Img name={lead.src} alt={lead.alt} priority sizes="100vw" className="h-full w-full object-cover" /></div>
        <div className="container-cx relative pb-16 pt-40">
          <div className="hero-in max-w-2xl bg-cinema p-8 md:p-10">
            <p className="t-label text-silver">{projectCategoryName(p.category)}</p>
            <h1 id="project-title" className="t-h1 mt-4">{p.title}</h1>
            {p.sample && <p className="mt-4"><span className="badge">Sample layout · not a completed project</span></p>}
          </div>
        </div>
      </section>

      <section className="section-y !pt-16" aria-label="Project details">
        <div className="container-cx">
          <nav aria-label="Breadcrumb" className="text-sm text-silver">
            <ol className="flex flex-wrap gap-2">
              <li><AppLink href={href("/")} className="hover:text-white">Home</AppLink> /</li>
              <li><AppLink href={href("/projects")} className="hover:text-white">Projects</AppLink> /</li>
              <li aria-current="page" className="text-white">{p.title}</li>
            </ol>
          </nav>
          {p.sample && <PlaceholderNote className="mt-10">This page shows how a completed project will be presented. The images are illustrative renders and no client, room or equipment details have been invented.</PlaceholderNote>}
          <div className="mt-14 grid gap-14 lg:grid-cols-12">
            <dl className="space-y-8 lg:col-span-4">
              <div><dt className="t-label text-silver">Room or installation type</dt><dd className="mt-2">{p.roomType}</dd></div>
              <div><dt className="t-label text-silver">Category</dt><dd className="mt-2">{projectCategoryName(p.category)}</dd></div>
              <div><dt className="t-label text-silver">Equipment installed</dt>
                <dd className="mt-2">{p.equipment ? <ul className="space-y-1">{p.equipment.map((e) => <li key={e}>{e}</li>)}</ul> : <span className="text-silver">To be confirmed</span>}</dd></div>
            </dl>
            <div className="lg:col-span-7 lg:col-start-6">
              <h2 className="t-h1">Design approach</h2>
              <p className="t-body mt-6 text-silver">{p.approach}</p>
            </div>
          </div>
          {rest.length > 0 && (
            <div className="mt-20 grid gap-6 md:grid-cols-2">
              {rest.map((im) => (
                <figure key={im.src} className="zoom-wrap relative aspect-[4/3]" data-reveal="fade">
                  <Img name={im.src} alt={im.alt} sizes="(min-width:768px) 50vw, 100vw" className="absolute inset-0 h-full w-full object-cover" />
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-y border-t border-charcoal" aria-labelledby="more-projects">
        <div className="container-cx">
          <h2 id="more-projects" className="t-h1">More projects</h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-2">{others.map((o) => <li key={o.slug}><ProjectCard p={o} sizes="(min-width:768px) 50vw, 100vw" /></li>)}</ul>
        </div>
      </section>
      <CTASection />
    </>
  );
}
