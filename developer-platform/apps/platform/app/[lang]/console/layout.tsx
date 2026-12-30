import { ConsoleShell } from "../../../src/components/console/ConsoleShell";
import { langOf } from "../../../src/lang";

export default async function ConsoleLayout({
  children,
  params,
}: LayoutProps<"/[lang]/console">) {
  return <ConsoleShell lang={await langOf(params)}>{children}</ConsoleShell>;
}
