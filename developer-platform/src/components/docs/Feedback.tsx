import { ThumbsDown, ThumbsUp } from "lucide-react";
import { useState } from "react";
import { say, type Words } from "../../docs/words";
import { Button } from "../ui/button";

const ANSWERS = [
  { label: "Yes", Icon: ThumbsUp },
  { label: "No", Icon: ThumbsDown },
] as const;

export function Feedback({ words }: { words?: Words }) {
  const [answer, setAnswer] = useState("");
  return (
    <div className="feedback">
      <p id="feedback-question">{say(words, "Was this page helpful?")}</p>
      {/* biome-ignore lint/a11y/useSemanticElements: a fieldset adds form styles for two buttons */}
      <div
        aria-labelledby="feedback-question"
        className="feedback-answers"
        role="group"
      >
        {ANSWERS.map(({ label, Icon }) => (
          <Button
            aria-pressed={answer === label}
            key={label}
            onClick={() => setAnswer(label)}
            size="lg"
            variant="secondary"
          >
            <Icon aria-hidden size={16} strokeWidth={1.5} />
            {say(words, label)}
          </Button>
        ))}
      </div>
      <p className="feedback-status" role="status">
        {answer && say(words, "Thanks. This demo doesn't send your answer.")}
      </p>
    </div>
  );
}
