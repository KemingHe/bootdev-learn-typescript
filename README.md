# ⚠️ [Archived] ⚠️ README - bootdev-learn-typescript

> [!WARNING]
>
> This repository is archived and no longer maintained.
>
> - **Archived**: 2026-11-28 by [@KemingHe](https://github.com/KemingHe)
> - **Archive Reason**: Author has completed the `Learn Typescript` course

Lessons and homework for the Boot.dev "Learn TypeScript" course

## Prerequisites

1. Install [`nvm` to manage Node.js](https://nodejs.org/en/download)
2. Install [`pnpm` as package manager](https://pnpm.io/installation)
3. Git clone this repo and `cd` into the project dir:

```shell
git clone https://github.com/KemingHe/bootdev-learn-typescript.git \
&& cd bootdev-learn-typescript
```

## Quick Start

1. `pnpm install` - install prod and dev dependencies
2. `pnpm exec tsc` - build `index.js`
3. `pnpm dlx http-server .` - run build
4. Hit `CTRL-C` to stop the server

### Expected Behaviors

- Server will be running on `http://127.0.0.1:xxxx`
- Clicking on the `Enable Auto-Reply` button will show an alert
- Two chat logs will be printed in devtools -> console

## Format (Write)

`pnpm exec prettier . --write` - run prettier (see ignored files in [`.prettierignore`](./.prettierignore))
