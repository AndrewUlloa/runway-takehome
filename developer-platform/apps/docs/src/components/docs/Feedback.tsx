import { useText, type Words } from "@repo/shared/content/text";
import { Button } from "@repo/shared/ui/button";
import { ThumbsDown, ThumbsUp } from "lucide-react";
import { useState } from "react";

const ANSWERS = [
  { label: "Yes", Icon: ThumbsUp },
  { label: "No", Icon: ThumbsDown },
] as const;

export function Feedback({ words }: { words?: Words }) {
  const { t } = useText(words);
  const [answer, setAnswer] = useState("");
  return (
    <div className="feedback">
      <p id="feedback-question">{t("Was this page helpful?")}</p>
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
            {t(label)}
          </Button>
        ))}
      </div>
      <p className="feedback-status" role="status">
        {answer && t("Thanks. This demo doesn't send your answer.")}
      </p>
    </div>
  );
}
