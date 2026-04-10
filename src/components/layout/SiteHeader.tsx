import type { ReactNode } from "react";
import { Container } from "../ui/Container";

type Props = {
  /** Shown when `brandSlot` is not provided */
  brand?: string;
  brandHref?: string;
  /** Use for SPA nav, e.g. `<Link to="/" className="rcb-site-header__brand">...</Link>` */
  brandSlot?: ReactNode;
  nav?: ReactNode;
};

export function SiteHeader({
  brand = "App",
  brandHref = "/",
  brandSlot,
  nav,
}: Props) {
  return (
    <header className="rcb-site-header">
      <Container>
        <div className="rcb-site-header__inner">
          {brandSlot ?? (
            <a className="rcb-site-header__brand" href={brandHref}>
              {brand}
            </a>
          )}
          {nav ? <nav className="rcb-site-header__nav">{nav}</nav> : null}
        </div>
      </Container>
    </header>
  );
}
