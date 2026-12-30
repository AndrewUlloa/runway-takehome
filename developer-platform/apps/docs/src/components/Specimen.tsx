import { CodeSamples } from "@repo/shared/CodeSamples";
import { CopyButton } from "@repo/shared/CopyButton";
import { OptionSelect } from "@repo/shared/OptionSelect";
import { PRESETS } from "@repo/shared/sim/presets";
import { Alert } from "@repo/shared/ui/alert";
import { Badge } from "@repo/shared/ui/badge";
import { Button } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Dialog } from "@repo/shared/ui/dialog";
import { Input, Textarea } from "@repo/shared/ui/field";
import { useState } from "react";

const COLORS = ["Dark", "Light", "System"].map((label) => ({
  value: label,
  label,
}));

export function Specimen() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState("Dark");
  return (
    <div className="specimen">
      <div className="specimen-row">
        <Button onClick={() => setOpen(true)} size="lg" variant="primary">
          Open dialog
        </Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="danger">Danger</Button>
        <Button>Ghost</Button>
        <Button blocked variant="primary">
          Disabled
        </Button>
        <Button busy variant="primary">
          Working…
        </Button>
        <Badge>200 OK</Badge>
        <Badge tone="danger">No response</Badge>
      </div>
      <div className="specimen-row">
        <CopyButton
          label="Copy for LLMs"
          text="# Base components"
          variant="secondary"
        >
          Copy for LLMs
        </CopyButton>
        <CopyButton label="Copy sample key" text="key_demo_sample">
          Copy key
        </CopyButton>
        <CopyButton iconOnly label="Copy task ID" text="task_demo_sample" />
        <OptionSelect
          aria-label="Theme sample"
          onChange={setChoice}
          options={COLORS}
          value={choice}
        />
      </div>
      <Choices
        label="Theme"
        onChange={setChoice}
        options={COLORS}
        value={choice}
      />
      <Input
        hint="Use up to 64 characters."
        id="specimen-name"
        label="Key name"
        placeholder="Production web"
      />
      <Textarea error="Enter a prompt." id="specimen-prompt" label="Prompt" />
      <Alert title="Blocked requests can use credits." tone="info" />
      <Alert title="Key created." tone="success" />
      <Alert title="11 trial credits left." tone="warning" />
      <Alert title="This request wasn't allowed." tone="danger" />
      <CodeSamples request={PRESETS[0].draft.request} />
      <Dialog
        actions={
          <Button onClick={() => setOpen(false)} size="lg" variant="primary">
            Done
          </Button>
        }
        onClose={() => setOpen(false)}
        open={open}
        title="Sample dialog"
      >
        <p>Focus stays here until the dialog closes.</p>
      </Dialog>
    </div>
  );
}
