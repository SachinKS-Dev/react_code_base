import type { ReactNode } from "react";

type Variant = "primary" | "secondary";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: Props) {
  const mod =
    variant === "secondary"
      ? "rcb-button-link--secondary"
      : "rcb-button-link--primary";
  return (
    <a className={`rcb-button-link ${mod}`} href={href}>
      {children}
    </a>
  );
}
