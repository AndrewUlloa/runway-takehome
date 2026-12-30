import { useText } from "@repo/shared/content/text";
import { OptionSelect } from "@repo/shared/OptionSelect";
import { CARDS } from "@repo/shared/sim/billing";
import type { DemoState } from "@repo/shared/sim/store";
import type { CardId } from "@repo/shared/sim/tiers";
import { Field, Hint, Input } from "@repo/shared/ui/field";
import { cardName } from "./words";

const NEW = "new";

/** Picks one of the sample cards. */
export function PayWith({
  state,
  value,
  onChange,
  onAdd,
  hint,
  disabled,
  autoFocus,
}: {
  state: DemoState;
  value: CardId;
  onChange: (card: CardId) => void;
  /** Opens the form for another card. Left out where there isn't one. */
  onAdd?: () => void;
  hint?: string;
  disabled?: boolean;
  autoFocus?: boolean;
}) {
  const text = useText();
  const { t } = text;
  const { added } = state.billing;
  const cards = (Object.keys(CARDS) as CardId[]).filter(
    (id) => id !== "8210" || added,
  );
  // Numbers as keys come first, so the usual card is put back on top.
  cards.sort((a, b) => Number(a === "0002") - Number(b === "0002"));
  return (
    <Field
      hint={hint ?? t("Sample cards. Nothing is charged.")}
      id="card"
      label={t("Pay with")}
    >
      <OptionSelect
        aria-describedby="card-hint"
        data-autofocus={autoFocus || undefined}
        disabled={disabled}
        id="card"
        onChange={(next: CardId | typeof NEW) =>
          next === NEW ? onAdd?.() : onChange(next)
        }
        options={[
          ...cards.map((id) => ({
            value: id,
            label:
              id === "0002"
                ? t("{card} (gets declined)", { card: cardName(id, text) })
                : cardName(id, text),
            detail: t("Expires {date}", { date: CARDS[id].expires }),
          })),
          ...(onAdd && !added
            ? [{ value: NEW, label: t("Add a card") } as const]
            : []),
        ]}
        value={value}
        variant="field"
      />
    </Field>
  );
}

/** Fixed details, so nobody can enter a real card. */
export function NewCardFields() {
  const { t } = useText();
  return (
    <>
      <Input
        id="card-number"
        label={t("Card number")}
        readOnly
        value="5555 3412 4444 8210"
      />
      <div className="grid grid-cols-2 gap-3">
        <Input
          id="card-expiry"
          label={t("Expiry (MM/YY)")}
          readOnly
          value={CARDS["8210"].expires}
        />
        <Input id="card-code" label={t("Security code")} readOnly value="•••" />
      </div>
      <Input
        id="card-name"
        label={t("Name on card")}
        readOnly
        value="Maya Chen"
      />
      <Hint>
        {t(
          "Sample details, filled in for you. You can't type your own in this demo.",
        )}{" "}
        {t("Billing address: {address}.", {
          address: "Northlight, New York, NY 10001",
        })}
      </Hint>
    </>
  );
}
