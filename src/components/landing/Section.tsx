import type { ReactNode } from "react";
import { Container } from "../ui/Container";

type Props = {
  title?: string;
  children: ReactNode;
};

export function Section({ title, children }: Props) {
  return (
    <section className="rcb-section">
      <Container>
        {title ? <h2 className="rcb-section__title">{title}</h2> : null}
        <div className="rcb-section__body">{children}</div>
      </Container>
    </section>
  );
}
