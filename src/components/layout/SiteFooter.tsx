import type { ReactNode } from "react";
import { Container } from "../ui/Container";

type Props = {
  children?: ReactNode;
};

export function SiteFooter({ children }: Props) {
  return (
    <footer className="rcb-site-footer">
      <Container>
        <div className="rcb-site-footer__inner">{children}</div>
      </Container>
    </footer>
  );
}
