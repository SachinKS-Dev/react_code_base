import type { ReactNode } from "react";
import { Container } from "../ui/Container";

type Props = {
  title: string;
  subtitle?: string;
  /** Pass app-level links, e.g. `<Link to="...">` from react-router-dom */
  primaryCta?: ReactNode;
};

export function Hero({ title, subtitle, primaryCta }: Props) {
  return (
    <section className="rcb-hero" aria-labelledby="rcb-hero-title">
      <Container>
        <h1 id="rcb-hero-title" className="rcb-hero__title">
          {title}
        </h1>
        {subtitle ? <p className="rcb-hero__subtitle">{subtitle}</p> : null}
        {primaryCta ? (
          <div className="rcb-hero__cta">{primaryCta}</div>
        ) : null}
      </Container>
    </section>
  );
}
