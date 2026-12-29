import { Plus } from "lucide-react";
import { credits } from "../../docs/format";
import { ROUTES } from "../../docs/links";
import { balance } from "../../sim/store";
import { useDemo } from "../../sim/use-demo";
import { ButtonLink } from "../ui/button";

export function ProjectName() {
  return <span className="project">{useDemo()?.account?.project}</span>;
}

/** The playground works without an account until the first run. */
export function PlaygroundAccount() {
  if (useDemo()?.account) return <Credits />;
  return (
    <ButtonLink
      className="max-md:hidden"
      href={ROUTES.keys}
      size="lg"
      variant="secondary"
    >
      Get an API key
    </ButtonLink>
  );
}

export function Credits() {
  const state = useDemo();
  return (
    <ButtonLink className="max-[359px]:px-1.5" href={ROUTES.credits}>
      {credits(state ? balance(state).paid : 0)}
      <Plus
        aria-hidden
        className="max-[359px]:hidden"
        size={16}
        strokeWidth={1.5}
      />
      <span className="visually-hidden">, open billing</span>
    </ButtonLink>
  );
}
