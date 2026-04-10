# react_code_base

Shared React components for multiple frontends. **Separate git repository** — ignored by the parent app `.gitignore`.

## Layout

```text
src/
  index.ts              # exports + imports ./styles/shared.css
  styles/
    shared.css          # all `rcb-*` classes
  components/
    layout/             # AppShellTitle, MainLayout, SiteHeader, SiteFooter
    landing/            # Hero, Section
    ui/                 # Container, ButtonLink
```

## Usage in an app

```tsx
import {
  MainLayout,
  SiteHeader,
  SiteFooter,
  Hero,
  Section,
  ButtonLink,
} from "react-code-base";
```

This package does **not** depend on `react-router-dom`. For in-app navigation, pass `brandSlot` / `primaryCta` / header `nav` using `<Link>` and the same CSS classes (e.g. `rcb-button-link rcb-button-link--primary`) or compose `Hero` with `primaryCta={<Link to="...">...</Link>}`.

## Public exports

See [`src/index.ts`](src/index.ts).
