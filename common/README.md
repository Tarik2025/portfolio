# `@portfolio/common`

Shared public portfolio types, search settings, portfolio data, and reusable client components.

```ts
import { SEARCH_CONFIG, SEARCH_CATEGORIES } from "@portfolio/common";
import { navigation, projects } from "@portfolio/common/data";
import { SearchInput, SectionHeading } from "@portfolio/common/client";
```

The root entry and `/data` entry are runtime-neutral and may be imported by the server.
The `/client` entry contains React components and is for the browser app only.

Build the package with `npm run build` from this directory. The client and server build
scripts build it first; the repository's `npm run install:all` installs its dependencies.
