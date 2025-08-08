# Full Monorepo (Svelte SPA + .NET 9 API)

This repository is a single workspace containing a Svelte SPA (Vite) and a .NET 9 Web API. It uses pnpm as the package manager and Node-based scripts to ensure compatibility with Windows execution policies (no PowerShell scripts required).

## Structure

- `apps/web` — Svelte SPA using Vite
- `apps/api` — .NET 9 Web API
- `scripts` — Shared Node scripts for dev/build/test/format/lint/clean
- `.vscode` — Editor tasks and launch configurations

## Prerequisites

- .NET 9 SDK
- Node.js 18+ and pnpm

## Install

```sh
pnpm install
```

## Development

- Start both API and Web:

```sh
pnpm dev
```

This runs:
- `dotnet watch` on `apps/api`
- `vite` on `apps/web` with proxy `/api -> http://localhost:5000`

Open http://localhost:5173

## API Dev Port

ASP.NET defaults to a dynamic HTTPS port when using `dotnet run`. For simplicity the web dev server proxies to `http://localhost:5000`. If your API runs on a different port, update `apps/web/vite.config.ts` proxy target accordingly, or set:

```sh
ASPNETCORE_URLS=http://localhost:5000
```

You can add this env in a `.env` file at repository root (Vite ignores it) or configure a profile in `launchSettings.json` for the API.

## Build

```sh
pnpm build
```

- Builds the SPA to `apps/web/dist`
- Publishes the API to `dist/api`
- During `dotnet publish`, any SPA build in `apps/web/dist` will be copied to API `wwwroot` (so the API can serve the static site if desired)

## Test

```sh
pnpm test
```

- Runs Vitest for the web
- Runs `dotnet test` for the API

## Lint/Format

```sh
pnpm lint
pnpm format
```

## Clean

```sh
pnpm clean
```

## Deployment Options

- Deploy API output at `dist/api` to your server (Kestrel/IIS/containers). It will include static files in `wwwroot` if you built the SPA first.
- Alternatively, deploy SPA separately to a static host (Netlify/Vercel/Azure Static Web Apps) and set API URL via env in the SPA.

## VS Code

- Use the compound launch "Dev: API + Web" to start both.
- Tasks: `dev`, `build`, `test` available in the Tasks panel.

## Notes on Execution Policy

Scripts are plain Node.js files invoked via `node`, not PowerShell, so Windows ExecutionPolicy does not apply.
