import Link from "next/link";
import { notFound } from "next/navigation";
import { creativeDestinations, projectDestinations } from "../destinations";
import { WorkspacePage } from "../workspace-page";

const sections = creativeDestinations.filter(
  ({ href }) => href !== "/" && href !== "/agent",
);

export const dynamicParams = false;

export function generateStaticParams() {
  return sections.map(({ href }) => ({ section: href.slice(1) }));
}

export default async function CreativeSection({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const destination = sections.find(({ href }) => href === `/${section}`);
  if (!destination) {
    notFound();
  }

  return (
    <WorkspacePage title={destination.title}>
      {section === "more" ? (
        <ul className="mt-4 space-y-2">
          {projectDestinations.map(({ href, title }) => (
            <li key={href}>
              <Link className="text-sm text-accent underline" href={href}>
                {title}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-muted">
          This section is a placeholder in the local prototype.
        </p>
      )}
    </WorkspacePage>
  );
}
