import { redirect } from "next/navigation";
import { agentCutHref } from "../destinations";

export default function TimelinePage() {
  redirect(agentCutHref);
}
