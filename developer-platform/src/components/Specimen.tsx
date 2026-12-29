import { CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { PRESETS } from "../sim/presets";
import { CodeSamples } from "./CodeSamples";
import { CopyButton } from "./CopyButton";
import { Modal } from "./Modal";

const ALERTS = [
  { tone: "info", Icon: Info, text: "Blocked requests can use credits." },
  { tone: "success", Icon: CircleCheck, text: "Key created." },
  { tone: "warning", Icon: TriangleAlert, text: "11 trial credits left." },
  { tone: "danger", Icon: CircleAlert, text: "This request wasn't allowed." },
];

export function Specimen() {
  const [open, setOpen] = useState(false);
  return (
    <div className="specimen">
      <div className="specimen-row">
        <button
          className="button"
          data-size="l"
          data-variant="primary"
          onClick={() => setOpen(true)}
          type="button"
        >
          Open modal
        </button>
        <button className="button" data-variant="secondary" type="button">
          Secondary
        </button>
        <button className="button" data-variant="danger" type="button">
          Danger
        </button>
        <button className="button" disabled type="button">
          Disabled
        </button>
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
      </div>
      <div className="field">
        <label className="field-label" htmlFor="specimen-name">
          Key name
        </label>
        <input
          aria-describedby="specimen-hint"
          autoComplete="off"
          className="input"
          id="specimen-name"
          placeholder="Production web"
        />
        <p className="field-hint" id="specimen-hint">
          Use up to 64 characters.
        </p>
      </div>
      <div className="field">
        <label className="field-label" htmlFor="specimen-prompt">
          Prompt
        </label>
        <textarea
          aria-describedby="specimen-error"
          aria-invalid="true"
          className="input"
          id="specimen-prompt"
          rows={3}
        />
        <p className="field-error" id="specimen-error">
          Enter a prompt.
        </p>
      </div>
      {ALERTS.map(({ tone, Icon, text }) => (
        <div className="alert" data-tone={tone} key={tone}>
          <Icon aria-hidden size={16} strokeWidth={1.5} />
          <p>{text}</p>
        </div>
      ))}
      <CodeSamples request={PRESETS[0].draft.request} />
      <Modal
        actions={
          <button
            className="button"
            data-size="l"
            data-variant="primary"
            onClick={() => setOpen(false)}
            type="button"
          >
            Done
          </button>
        }
        onClose={() => setOpen(false)}
        open={open}
        title="Sample modal"
      >
        <p>Focus stays here until the modal closes.</p>
      </Modal>
    </div>
  );
}
