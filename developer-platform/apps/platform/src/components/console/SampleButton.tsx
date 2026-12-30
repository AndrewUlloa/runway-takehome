import { useText } from "@repo/shared/content/text";
import { loadSample } from "@repo/shared/sim/console/load-sample";
import type { DemoState } from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button } from "@repo/shared/ui/button";

/** Fills an empty console with the example account. */
export function SampleButton({
  state,
  size = "lg",
}: {
  state: DemoState;
  size?: "lg" | "page";
}) {
  const { t } = useText();
  if (state.sample) return null;
  return (
    <Button
      className="max-md:w-full"
      onClick={() => {
        updateDemo((current) => loadSample(current));
        document.getElementById("main")?.focus();
      }}
      size={size}
      variant={size === "page" ? "secondary" : undefined}
    >
      {t("Show sample activity")}
    </Button>
  );
}
