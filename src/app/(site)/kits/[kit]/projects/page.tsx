import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/site/kits/parts";
import { ProjectGallery } from "@/components/site/kits/ProjectGallery";
import { getKitPage, kitPages, toCard } from "@/lib/kits";

type Params = { params: Promise<{ kit: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => kitPages.map((k) => ({ kit: k.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const kit = getKitPage((await params).kit);
  if (!kit) return {};
  const title = `All ${kit.projects.length} ${kit.name} projects for ${kit.grades}`;
  const description = `Every project in the ${kit.product}: ${kit.projects.slice(0, 4).map((p) => p.title).join(", ")} and more. Filter by type and level.`;
  return { title, description, alternates: { canonical: `/kits/${kit.slug}/projects` } };
}

export default async function KitProjects({ params }: Params) {
  const kit = getKitPage((await params).kit);
  if (!kit) notFound();
  return (
    <div className="container-bp pb-24 pt-24 sm:pt-28">
      <Breadcrumbs items={[{ name: kit.name, href: `/kits/${kit.slug}` }, { name: "Projects", href: `/kits/${kit.slug}/projects` }]} />
      <div className="mb-10 mt-6 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">{kit.name} projects</h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-charcoal">Guided projects teach one idea each. Challenges give a problem and the parts, and leave the solution to your child.</p>
        </div>
        <Button href={`/kits/${kit.slug}`} arrow>
          See the kit
        </Button>
      </div>
      <ProjectGallery projects={kit.projects.map(toCard)} />
    </div>
  );
}
