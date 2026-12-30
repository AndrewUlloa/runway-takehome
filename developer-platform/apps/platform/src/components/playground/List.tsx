import {
  COPY_MOTION,
  CopyState,
  type CopyStatus,
} from "@repo/shared/CopyButton";
import { useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import { Button } from "@repo/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@repo/shared/ui/dropdown-menu";
import {
  CircleAlert,
  Clock,
  Ellipsis,
  Gift as GiftIcon,
  Search,
} from "lucide-react";
import {
  type ReactNode,
  type Ref,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const HEADING =
  "font-medium text-heading-4 tracking-heading outline-none md:text-heading-2";

/** The frame that History and Shared have in common. */
export function ListPage({
  title,
  about,
  note,
  action,
  children,
}: {
  title: string;
  about?: string;
  /** Why some of it is turned off. */
  note?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-full flex-col gap-6 overflow-y-auto px-(--space-gutter) py-(--space-page-block) max-md:min-h-[calc(100dvh-var(--header))] max-md:gap-4 max-md:px-(--space-panel-padding) md:h-full md:min-h-0">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="grid min-w-0 flex-1 basis-60 gap-1">
          <h1 className={HEADING} id="list-title" tabIndex={-1}>
            {title}
          </h1>
          {about && <p className="text-text-secondary">{about}</p>}
          {note}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

/** Stands in the middle of the page when there is nothing to list. */
export function ListMessage({
  title,
  children,
  actions,
}: {
  title: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <section className="m-auto grid max-w-[420px] justify-items-center gap-2 py-8 text-center">
      <h2 className="text-balance font-medium text-heading-5 tracking-heading">
        {title}
      </h2>
      <p className="text-balance text-text-secondary">{children}</p>
      {actions && (
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {actions}
        </div>
      )}
    </section>
  );
}

interface FilterProps<Value extends string> {
  filters: readonly { value: Value; label: string }[];
  filter: Value;
  onFilter: (value: Value) => void;
  /** What the list shows now, such as "2 gifts". Read out when it changes. */
  found: string;
}

export function Filters<Value extends string>({
  filters,
  filter,
  onFilter,
  found,
  searching = false,
}: FilterProps<Value> & { searching?: boolean }) {
  const { t } = useText();
  const [used, setUsed] = useState(false);
  const chosen = filters.find(({ value }) => value === filter)?.label ?? "";
  return (
    <fieldset className="flex min-w-0 flex-wrap gap-1">
      <legend className="visually-hidden">{t("Show")}</legend>
      {filters.map(({ value, label }) => (
        <Button
          aria-pressed={value === filter}
          className="font-normal! text-text-secondary aria-pressed:border-control-border-accessible aria-pressed:font-medium! aria-pressed:text-text-primary max-lg:min-h-10"
          key={value}
          onClick={() => {
            setUsed(true);
            onFilter(value);
          }}
        >
          {label}
        </Button>
      ))}
      <p className="visually-hidden" role="status">
        {(used || searching) &&
          t("{filter}, {found}", { filter: chosen, found })}
      </p>
    </fieldset>
  );
}

export function ListTools<Value extends string>({
  filters,
  filter,
  onFilter,
  found,
  search,
  onSearch,
  placeholder,
  searchRef,
}: FilterProps<Value> & {
  search: string;
  onSearch: (value: string) => void;
  placeholder: string;
  searchRef?: Ref<HTMLInputElement>;
}) {
  return (
    <div className="flex items-center justify-between gap-x-6 gap-y-3 max-md:flex-col-reverse max-md:items-stretch">
      <Filters
        filter={filter}
        filters={filters}
        found={found}
        onFilter={onFilter}
        searching={search.trim() !== ""}
      />
      <div className="search-field max-w-60 flex-none max-md:max-w-none md:[&>input]:h-10">
        <Search aria-hidden size={16} strokeWidth={1.5} />
        <input
          aria-label={placeholder}
          autoComplete="off"
          onChange={(event) => onSearch(event.target.value)}
          placeholder={placeholder}
          ref={searchRef}
          spellCheck={false}
          type="search"
          value={search}
        />
      </div>
    </div>
  );
}

export const ROW =
  "relative flex items-center gap-4 border-border-default border-b py-3 max-md:gap-3";

interface Picture {
  src: string;
  width: number;
  height: number;
}

/** A row's picture, or an icon while there is nothing to show. */
export function Thumb({
  still,
  second,
  icon,
}: {
  still?: Picture;
  /** Stands beside the first, for a comparison. */
  second?: Picture;
  icon?: "clock" | "alert" | "gift";
}) {
  const box = cn(
    "flex-none rounded-lg",
    icon === "gift" ? "size-13.5" : "aspect-video w-24",
  );
  if (still && second)
    return (
      <span className={cn(box, "flex gap-0.5 overflow-hidden")}>
        {[still, second].map(({ src, width, height }) => (
          <img
            alt=""
            className="h-full w-0 flex-1 object-cover object-[62%_50%]"
            height={height}
            key={src}
            src={src}
            width={width}
          />
        ))}
      </span>
    );
  if (still && !icon)
    return (
      <img
        alt=""
        className={cn(box, "object-cover")}
        height={still.height}
        src={still.src}
        width={still.width}
      />
    );
  const Icon = { clock: Clock, alert: CircleAlert, gift: GiftIcon }[
    icon ?? "alert"
  ];
  return (
    <span
      className={cn(
        box,
        "grid place-items-center bg-bg-secondary text-text-secondary",
      )}
    >
      <Icon aria-hidden size={16} strokeWidth={1.5} />
    </span>
  );
}

/** It sits above the link that covers its row. */
export function RowMenu({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button aria-label={label} className="z-1! flex-none" size="icon">
            <Ellipsis aria-hidden size={16} strokeWidth={1.5} />
          </Button>
        }
      />
      <DropdownMenuContent>{children}</DropdownMenuContent>
    </DropdownMenu>
  );
}

/** The menu stays open for a moment, so the item can say how it went. */
export function CopyItem({
  text,
  children,
}: {
  text: string;
  children: string;
}) {
  const { t } = useText();
  const [state, setState] = useState<CopyStatus>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    let next: "copied" | "failed" = "copied";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      next = "failed";
    }
    clearTimeout(timer.current);
    setState(next);
    timer.current = setTimeout(
      () => setState("idle"),
      next === "copied" ? COPY_MOTION.copiedFor : COPY_MOTION.failedFor,
    );
  };
  return (
    <DropdownMenuItem closeOnClick={false} onClick={copy}>
      <span aria-live="polite" className="[&>.copy-state]:gap-2">
        <CopyState state={state}>
          {
            { idle: children, copied: t("Copied"), failed: t("Couldn't copy") }[
              state
            ]
          }
        </CopyState>
      </span>
    </DropdownMenuItem>
  );
}

/** Placeholder rows, in the shape of the list. */
export function LoadingRows({ label }: { label: string }) {
  const bar = "h-3 rounded-full bg-bg-secondary";
  return (
    <div role="status">
      <p className="visually-hidden">{label}</p>
      {["a", "b", "c", "d", "e"].map((row) => (
        <div className={ROW} key={row}>
          <span className="aspect-video w-24 flex-none rounded-lg bg-bg-secondary" />
          <span className="grid flex-1 gap-2">
            <span className={cn(bar, "w-[min(240px,80%)]")} />
            <span className={cn(bar, "w-[min(140px,50%)]")} />
          </span>
          <span className={cn(bar, "w-24 max-md:hidden")} />
        </div>
      ))}
    </div>
  );
}

const subscribe = (listener: () => void) => {
  window.addEventListener("popstate", listener);
  return () => window.removeEventListener("popstate", listener);
};

/** A state that this demo can't reach by itself, from `?demo=` in the address. */
export const useDemoState = () =>
  useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(location.search).get("demo"),
    () => null,
  );

export const leaveDemoState = () => {
  history.replaceState(null, "", location.pathname);
  dispatchEvent(new PopStateEvent("popstate"));
  requestAnimationFrame(() => document.getElementById("list-title")?.focus());
};
