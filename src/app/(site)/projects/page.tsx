import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/site/kits/parts";
import { ProjectGallery } from "@/components/site/kits/ProjectGallery";
import { allProjects, toCard } from "@/lib/kits";

export const metadata: Metadata = {
  title: `${allProjects.length} robotics and AI projects for Class 1–10`,
  description: `Browse all ${allProjects.length} projects in the JOVE kits, from a light-up robot in Class 1 to AI that sorts waste in Class 10. Filter by kit, type, level and topic.`,
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="container-bp pb-24 pt-24 sm:pt-28">
      <Breadcrumbs items={[{ name: "Projects", href: "/projects" }]} />
      <h1 className="mb-10 mt-6 text-4xl font-bold tracking-[-0.03em] sm:text-5xl">All {allProjects.length} projects</h1>
      <ProjectGallery projects={allProjects.map(toCard)} byKit />
    </div>
  );
}
