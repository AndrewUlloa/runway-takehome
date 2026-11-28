import Link from "next/link";
import { WorkspaceIcon } from "../../components/icons/workspace-icon";
import HomeComposer from "./composer";
import { agentCutHref } from "./destinations";
import { DraftComposer } from "./draft-composer";
import { SampleSequenceCard } from "./sample-sequence-card";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-8 pb-10 sm:px-6 lg:px-8 lg:pt-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-2xl font-semibold tracking-tight sm:text-3xl">
          Start a creative draft
        </h1>
        <DraftComposer>
          <HomeComposer />
        </DraftComposer>
        <Link
          className="mt-4 inline-flex min-h-9 items-center gap-2 rounded-control border border-line bg-panel px-3 text-sm font-medium hover:bg-hover focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
          href={agentCutHref}
        >
          <WorkspaceIcon name="timeline" />
          Edit in Timeline
        </Link>
      </div>
      <section
        aria-labelledby="home-projects"
        className="mx-auto mt-10 max-w-3xl"
      >
        <h2 className="text-xl font-semibold tracking-tight" id="home-projects">
          Projects
        </h2>
        <SampleSequenceCard />
      </section>
    </div>
  );
}
