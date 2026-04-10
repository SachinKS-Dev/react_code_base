import type { ReactNode } from "react";

type Props = {
  header: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
};

export function MainLayout({ header, footer, children }: Props) {
  return (
    <div className="rcb-main-layout">
      {header}
      <main className="rcb-main-layout__main">{children}</main>
      {footer}
    </div>
  );
}
