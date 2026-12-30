import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import type { ApiRequest } from "@repo/shared/sim/console/ledger";
import type { Router } from "@repo/shared/sim/routers";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@repo/shared/ui/dropdown-menu";
import {
  ChevronRight,
  Copy,
  Ellipsis,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Message } from "../Message";
import { Notice } from "../Notice";
import { openInPlace, setQuery } from "../use-query";
import { modelsName, preferName } from "./draft";
import { routerUse } from "./router-use";

const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;
const READ = "https://docs.dev.runwayml.com/model-routers/";

export function RouterList({
  routers,
  requests,
  now,
  onDelete,
  notice,
  note,
  allowed,
}: {
  routers: readonly Router[];
  requests: readonly ApiRequest[];
  now: number;
  onDelete: (router: Router) => void;
  notice: ReactNode;
  /** Who can help, when the person's role can only look. */
  note: ReactNode;
  allowed: boolean;
}) {
  const text = useText();
  const { t, to, clock, count, number } = text;
  const online = useOnline();
  const [copied, setCopied] = useState("");
  const add = () => setQuery({ new: "" }, true);
  const linkTo = (id: string) =>
    `${to(ROUTES.routers)}?router=${encodeURIComponent(id)}`;

  const copy = async (id: string) => {
    setCopied("");
    try {
      await navigator.clipboard.writeText(id);
      setCopied(t("ID copied"));
    } catch {
      setCopied(t("Couldn't copy. Select the text instead."));
    }
  };

  if (routers.length === 0)
    return (
      <>
        {notice}
        <div className="console-head">
          <div>
            <h1>{t("Model Routers")}</h1>
            {note}
          </div>
        </div>
        <Message
          actions={
            <>
              {allowed && (
                <Button
                  blocked={!online}
                  id="new-router"
                  onClick={add}
                  size="lg"
                  variant="primary"
                >
                  <Plus {...icon} />
                  {t("New router")}
                </Button>
              )}
              <ButtonLink
                href={READ}
                rel="noreferrer"
                size="lg"
                target="_blank"
                variant="ghost"
              >
                {t("Read about routers")}
                <span className="visually-hidden">
                  {t("(opens in a new tab)")}
                </span>
              </ButtonLink>
            </>
          }
          title={t("Let a router pick the model")}
        >
          {t(
            "Say which models are allowed, what matters most and how much a result can cost.",
          )}{" "}
          {t(
            "Then use one ID in your code, and change the rules here without a new release.",
          )}
        </Message>
      </>
    );

  return (
    <>
      {!online && (
        <Notice title={t("You're offline")} tone="warning">
          {t("This list is from {time}.", { time: clock(now) })}{" "}
          {t("You can't change routers until you're connected again.")}
        </Notice>
      )}
      {notice}
      <div className="console-head">
        <div>
          <h1>{t("Model Routers")}</h1>
          <p>
            {t(
              "A router picks the model for each request, using rules you set.",
            )}{" "}
            {t("Send its ID as configId.")}
          </p>
          {note}
        </div>
        {allowed && (
          <Button
            blocked={!online}
            className="max-md:w-full"
            id="new-router"
            onClick={add}
            size="page"
            variant="primary"
          >
            <Plus {...icon} />
            {t("New router")}
          </Button>
        )}
      </div>
      <table className="figures" data-kind="routers">
        <caption className="visually-hidden">{t("Model Routers")}</caption>
        <thead className="max-md:hidden">
          <tr>
            <th scope="col">{t("Name")}</th>
            <th scope="col">{t("Prefers")}</th>
            <th scope="col">{t("Models")}</th>
            <th className="max-lg:hidden" data-number scope="col">
              {t("Requests, 7 days")}
            </th>
            <td />
          </tr>
        </thead>
        <tbody>
          {routers.map((router) => {
            const { id, name } = router;
            const { week } = routerUse(requests, id, now);
            const prefers = preferName(router.prefer, text);
            const models = modelsName(router, text);
            return (
              <tr key={id}>
                <th scope="row">
                  <a
                    className="row-link"
                    href={linkTo(id)}
                    id={`router-${id}`}
                    onClick={(event) => openInPlace(event, { router: id })}
                  >
                    {name}
                  </a>
                  <small className="font-mono max-md:hidden">{id}</small>
                  <small className="md:hidden">
                    {t("{prefers}, {models}.", {
                      prefers,
                      models: models.toLowerCase(),
                    })}{" "}
                    {count(
                      week,
                      "{count} request in 7 days",
                      "{count} requests in 7 days",
                    )}
                  </small>
                </th>
                <td className="max-md:hidden">{prefers}</td>
                <td className="max-md:hidden">{models}</td>
                <td className="max-lg:hidden" data-number>
                  {number(week)}
                </td>
                <td>
                  <ChevronRight className="md:hidden" {...icon} />
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      aria-label={t("More actions for {name}", { name })}
                      className={cn(
                        buttonVariants({ size: "icon" }),
                        "max-md:hidden",
                      )}
                      data-slot="button"
                      id={`router-more-${id}`}
                    >
                      <Ellipsis {...icon} />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => copy(id)}>
                        <Copy {...icon} />
                        {t("Copy ID")}
                      </DropdownMenuItem>
                      {allowed && (
                        <>
                          <DropdownMenuItem
                            onClick={() => setQuery({ router: id }, true)}
                          >
                            <Pencil {...icon} />
                            {t("Edit")}
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            disabled={!online}
                            onClick={() => onDelete(router)}
                            variant="destructive"
                          >
                            <Trash2 {...icon} />
                            {t("Delete")}
                          </DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="visually-hidden" role="status">
        {copied}
      </p>
    </>
  );
}
