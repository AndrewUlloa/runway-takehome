import { SampleSequenceCard } from "../sample-sequence-card";
import { WorkspacePage } from "../workspace-page";

export default function Ads() {
  return (
    <WorkspacePage title="Ads">
      <p className="mt-2 text-sm text-muted">
        Open the sample sequence to assemble clips for a campaign.
      </p>
      <SampleSequenceCard />
    </WorkspacePage>
  );
}
