import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/site/kits/parts";
import { allProjects, getKitPage } from "@/lib/kits";
import { errataFor } from "@/lib/content/errata";
import { whatsappLink } from "@/lib/site";

/** Where the QR code on each page of the printed guide leads (/p/<kit>-<id>). */
type Params = { params: Promise<{ kit: string; id: string }> };

export const generateStaticParams = () => allProjects.map((p) => ({ kit: p.kit, id: p.id }));

const find = async (params: Params["params"]) => {
  const { kit: slug, id } = await params;
  const kit = getKitPage(slug);
  const project = kit?.projects.find((p) => p.id === id.toUpperCase());
  if (project && project.id !== id) permanentRedirect(`/support/${slug}/${project.id}`);
  return { kit, project };
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { kit, project } = await find(params);
  return { title: project && kit ? `Help: ${project.title} (${kit.name} ${project.id})` : "Help", robots: { index: false, follow: true } };
}

export default async function ProjectHelp({ params }: Params) {
  const { kit, project } = await find(params);
  if (!kit || !project) notFound();
  const errata = errataFor(kit.slug, project.id);
  const wa = whatsappLink(`Hi JOVE, I need help with ${kit.name} ${project.id}, ${project.title}.`);
  return (
    <div className="container-bp pb-24 pt-24 sm:pt-28">
      <Breadcrumbs items={[{ name: "Support", href: "/support" }, { name: `${kit.name} ${project.id}`, href: `/support/${kit.slug}/${project.id}` }]} />
      <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-[-0.03em] sm:text-5xl">{project.title}</h1>
      <p className="mt-3 text-lg text-charcoal">
        {kit.name}, project {project.id}
      </p>
      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <section>
          <h2 className="text-2xl font-bold tracking-tight">Corrections to the printed guide</h2>
          {errata.length ? (
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
              {errata.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 leading-relaxed text-charcoal">None so far. If a step looks wrong, tell us and we will check it.</p>
          )}
        </section>
        <section>
          <h2 className="text-2xl font-bold tracking-tight">Still stuck?</h2>
          <p className="mt-3 leading-relaxed text-charcoal">Check that every connection is firm, then check the batteries. If it still does not work, send us a photo of the build.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {wa ? (
              <Button href={wa} external>
                Message on WhatsApp
              </Button>
            ) : (
              <Button href="/contact?type=general">Write to us</Button>
            )}
            <Button href={project.path} variant="secondary">
              About this project
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
