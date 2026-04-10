import type { ReactNode } from "react";

type Props = { children: ReactNode };

/** Page / section title for app chrome (e.g. internal tools, dashboards). */
export function AppShellTitle({ children }: Props) {
  return <h1 className="shared-app-shell-title">{children}</h1>;
}
