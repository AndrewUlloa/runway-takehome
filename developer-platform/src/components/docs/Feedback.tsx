import { ThumbsDown, ThumbsUp } from "lucide-react";
import { useState } from "react";

const ANSWERS = [
  { label: "Yes", Icon: ThumbsUp },
  { label: "No", Icon: ThumbsDown },
];

export function Feedback() {
  const [answer, setAnswer] = useState("");
  return (
    <div className="feedback">
      <p id="feedback-question">Was this page helpful?</p>
      {/* biome-ignore lint/a11y/useSemanticElements: a fieldset adds form styles for two buttons */}
      <div
        aria-labelledby="feedback-question"
        className="feedback-answers"
        role="group"
      >
        {ANSWERS.map(({ label, Icon }) => (
          <button
            aria-pressed={answer === label}
            className="button"
            data-size="l"
            data-variant="secondary"
            key={label}
            onClick={() => setAnswer(label)}
            type="button"
          >
            <Icon aria-hidden size={16} strokeWidth={1.5} />
            {label}
          </button>
        ))}
      </div>
      <p className="feedback-status" role="status">
        {answer && "Thanks. This demo doesn't send your answer."}
      </p>
    </div>
  );
}
