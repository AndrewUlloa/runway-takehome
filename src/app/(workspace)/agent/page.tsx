import Link from "next/link";
import { agentCutHref } from "../destinations";
import { SampleSequenceCard } from "../sample-sequence-card";
import { Editor } from "./editor";

export default async function AgentPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string | string[] }>;
}) {
  const { tab } = await searchParams;
  const isCut = tab === "cut";

  return (
    <div className="mx-auto flex max-w-[104rem] flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <nav
        aria-label="Agent views"
        className="flex gap-2 border-b border-line pb-3"
      >
        {[
          { href: "/agent", title: "Overview", active: !isCut },
          { href: agentCutHref, title: "Cut", active: isCut },
        ].map(({ href, title, active }) => (
          <Link
            aria-current={active ? "page" : undefined}
            className={`rounded-control px-3 py-2 text-sm hover:bg-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 ${active ? "bg-active font-medium text-ink" : "text-muted"}`}
            href={href}
            key={href}
          >
            {title}
          </Link>
        ))}
      </nav>

      {isCut ? (
        <Editor />
      ) : (
        <section aria-labelledby="agent-heading">
          <h1
            id="agent-heading"
            className="text-2xl font-semibold tracking-tight"
          >
            Agent
          </h1>
          <p className="mt-2 text-sm text-muted">
            Open the sample sequence to edit a cut with local source shots.
          </p>
          <SampleSequenceCard />
        </section>
      )}
    </div>
  );
}
