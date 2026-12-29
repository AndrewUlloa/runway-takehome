import { Plus } from "lucide-react";
import { credits } from "../../docs/format";
import { ROUTES } from "../../docs/links";
import { balance } from "../../sim/store";
import { useDemo } from "../../sim/use-demo";
import { ButtonLink } from "../ui/button";

export function ProjectName() {
  return <span className="project">{useDemo()?.account?.project}</span>;
}

export function Credits() {
  const state = useDemo();
  return (
    <ButtonLink href={ROUTES.credits}>
      {credits(state ? balance(state).paid : 0)}
      <Plus aria-hidden size={16} strokeWidth={1.5} />
      <span className="visually-hidden">, open billing</span>
    </ButtonLink>
  );
}
