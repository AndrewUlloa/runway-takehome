import type { Text } from "@repo/shared/content/text";
import {
  CONSOLE_MODELS,
  type ConsoleModel,
} from "@repo/shared/sim/console/ledger";
import type { Usage } from "@repo/shared/sim/console/usage";
import type { ApiKey } from "@repo/shared/sim/keys";
import { CHART_COLORS, type Series } from "../UsageChart";
import { keyName } from "../use-console";

/** Keys past the fifth share the last color, as one group. */
export const OTHER = "other";

/** The parts of each bar, in the order of the table. */
export function seriesOf(
  usage: Usage,
  keys: readonly ApiKey[],
  text: Text,
): Series[] {
  const { t } = text;
  const named = usage.keys.map(({ id, days }) => ({
    id,
    days,
    name: keyName(id, keys, text),
  }));
  const last = CHART_COLORS.length - 1;
  const shown =
    named.length <= CHART_COLORS.length
      ? named
      : [
          ...named.slice(0, last),
          {
            id: OTHER,
            name: t("Other keys"),
            days: usage.days.map((_, day) =>
              named.slice(last).reduce((sum, key) => sum + key.days[day], 0),
            ),
          },
        ];
  return shown.map((one, index) => ({ ...one, color: CHART_COLORS[index] }));
}

/** One key split by model, for its table. */
export const modelSeries = (usage: Usage): Series[] =>
  usage.models.map(({ id, days }, index) => ({
    id,
    days,
    name: CONSOLE_MODELS[id as ConsoleModel].name,
    color: CHART_COLORS[index],
  }));
