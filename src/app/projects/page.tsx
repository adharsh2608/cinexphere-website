import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProjectBrowser from "@/components/ProjectBrowser";
import PlaceholderNote from "@/components/PlaceholderNote";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Projects",
  description: "Cinexphere installation portfolio: residential audio, dedicated home theatres and stereo listening rooms.",
  alternates: { canonical: "/projects/" },
};

export default function Projects() {
  return (
    <>
      <PageHero label="Projects" title="INSTALLATIONS, ROOM BY ROOM." image="theatre-seat" alt="A home theatre screen seen from the front row of recliner seats"
        intro="Residential audio, dedicated home theatres and stereo listening rooms, each designed around the people who use them." />
      <section className="section-y !pt-16" aria-label="Project portfolio">
        <div className="container-cx">
          <PlaceholderNote className="mb-10">Our portfolio of completed installations is being prepared and will be published with each client&apos;s permission. The entries below are sample layouts with illustrative renders. They are not completed client projects.</PlaceholderNote>
          <ProjectBrowser />
        </div>
      </section>
      <CTASection />
    </>
  );
}
