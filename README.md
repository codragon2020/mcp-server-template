# MCP Server Template

A copy-and-rename starter repo for building MCP (Model Context Protocol) servers using `@your-scope/mcp-server-kit`.

## Quickstart

```bash
npm install
npm run dev
```

## Tools included

- `hello_tool` (pure computation)
- `get_random_quote` (calls a public API)

## Add a new tool (3 steps)

1. Create `src/tools/myTool.ts` exporting a tool via `defineTool({ ... })`
2. Add it to `src/tools/index.ts`
3. Restart the server

## Conventions

- **Schemas**: Zod v4 (`import { z } from 'zod/v4'`)
- **Errors**: always return `ok(...)` or `fail(...)`
- **HTTP**: use `httpJson(...)` and map upstream errors with `mapHttpErrorToToolError(...)`

## Env vars

- `LOG_LEVEL`: `silent` | `error` | `info` | `debug`
- `HTTP_TIMEOUT_MS`: default request timeout for `httpJson`

## Test

```bash
npm test
```
