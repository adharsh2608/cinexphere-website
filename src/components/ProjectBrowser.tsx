"use client";
import { useState } from "react";
import ProjectCard from "./ProjectCard";
import { projects, projectCategories } from "@/content/projects";

export default function ProjectBrowser() {
  const [cat, setCat] = useState("all");
  const shown = projects.filter((p) => cat === "all" || p.category === cat);
  return (
    <div>
      <div role="group" aria-label="Filter projects" className="-mx-5 flex gap-2 overflow-x-auto [scrollbar-width:none] border-b border-charcoal px-5 pb-8 lg:mx-0 lg:px-0">
        <button type="button" className="chip" aria-pressed={cat === "all"} onClick={() => setCat("all")}>All projects</button>
        {projectCategories.map((c) => (
          <button key={c.slug} type="button" className="chip" aria-pressed={cat === c.slug} onClick={() => setCat(c.slug)}>{c.name}</button>
        ))}
      </div>
      <p className="t-caption mt-6" aria-live="polite">{shown.length} {shown.length === 1 ? "project" : "projects"}</p>
      <ul className="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => <li key={p.slug} hidden={!shown.includes(p)}><ProjectCard p={p} /></li>)}
      </ul>
    </div>
  );
}
