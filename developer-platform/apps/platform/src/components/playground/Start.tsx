import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import { BLANK, presetById } from "@repo/shared/sim/presets";
import { creditCost, MODELS } from "@repo/shared/sim/request";
import { ButtonLink } from "@repo/shared/ui/button";
import { ChevronRight } from "lucide-react";
import { STILLS } from "./clips";

/** The first page of the playground. Every example opens as a draft. */
export function Start() {
  const { t, to, credits } = useText();
  const link = (id: string) => `${to(ROUTES.playground)}?start=${id}`;
  const cost = (id: string) => {
    const draft = presetById(id)?.draft;
    return draft ? credits(creditCost(draft)) : "";
  };
  const edit = (id: string) => ({
    id,
    about: t("{model}, edit video", { model: MODELS.aleph2.name }),
    price: t("{credits} for {count} seconds", {
      credits: cost(id),
      count: "3",
    }),
  });
  const cards = [
    {
      id: "create-a-still",
      title: t("Create a still from a description"),
      about: MODELS.gen4_image.name,
      price: t("{count} credits an image", {
        count: String(MODELS.gen4_image.credits),
      }),
      still: STILLS.hay,
    },
    {
      ...edit("swap-an-object"),
      title: t("Swap one object for another"),
      still: STILLS.aquarium,
    },
    {
      ...edit("change-over-time"),
      title: t("Change what time has done"),
      still: STILLS.moss,
    },
  ];
  return (
    <div
      className="grid content-start gap-8 overflow-y-auto px-(--space-gutter) py-(--space-page-block) max-md:px-(--space-panel-padding) md:h-full [html[data-opening]_&]:invisible"
      data-start
    >
      <div className="grid gap-4 lg:flex lg:flex-wrap lg:items-end lg:justify-between">
        <div className="grid flex-1 basis-80 gap-1">
          <h1 className="text-balance font-medium text-heading-4 tracking-heading md:text-heading-2">
            {t("Start from an example that already works")}
          </h1>
          <p className="text-text-secondary">
            {t(
              "Open any example to see its inputs, price and code. You need an account only to run it.",
            )}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 max-md:w-full max-md:*:flex-1">
          <ButtonLink href={to(ROUTES.import)} size="lg" variant="secondary">
            {t("Bring in from Runway")}
          </ButtonLink>
          <ButtonLink href={link(BLANK.id)} size="lg" variant="primary">
            {t("Blank draft")}
          </ButtonLink>
        </div>
      </div>
      <ul className="grid gap-3 md:grid-cols-3">
        {cards.map(({ id, title, about, price, still }) => (
          <li key={id}>
            <a
              className="group grid h-full content-start gap-3 rounded-2xl bg-bg-secondary p-2 text-text-primary no-underline max-md:grid-cols-[112px_minmax(0,1fr)] max-md:items-center"
              href={link(id)}
            >
              <img
                alt=""
                className="aspect-video w-full rounded-lg object-cover"
                height={still.height}
                src={still.src}
                width={still.width}
              />
              <span className="grid gap-1 px-1.5 pb-1.5 max-md:p-0">
                <span className="font-medium group-hover:underline lg:text-title">
                  {title}
                </span>
                <span className="flex flex-wrap justify-between gap-x-4 text-secondary text-text-secondary">
                  <span className="max-md:hidden">{about}</span>
                  <span>{price}</span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <a
        className="group flex min-h-14 items-center gap-4 border-border-default border-y py-3 text-text-primary no-underline"
        href={link("turn-text-into-a-shot")}
      >
        <span className="grid flex-1 md:grid-cols-[1fr_2fr] md:items-center md:gap-4">
          <span className="font-medium group-hover:underline">
            {t("Turn text into a shot")}
          </span>
          <span className="text-secondary text-text-secondary">
            {t("{model}, video", { model: MODELS["gen4.5"].name })}
          </span>
        </span>
        <span className="text-secondary text-text-secondary">
          {t("{count} credits a second", {
            count: String(MODELS["gen4.5"].creditsPerSecond),
          })}
        </span>
        <ChevronRight
          aria-hidden
          className="flex-none"
          size={16}
          strokeWidth={1.5}
        />
      </a>
    </div>
  );
}
