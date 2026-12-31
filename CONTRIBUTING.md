# Contributing to Awesome MCP Servers

Thanks for helping improve this catalog. This project keeps a curated list of MCP servers in `data/servers.json` and generates the README, the category lists in [`catalog/`](catalog/), `llms.txt`, `llms-full.txt`, and the [website](https://mcphq.org) from that file.

## What belongs here

Add servers that are:

- Publicly available with a repo, docs page, or official registry listing
- Clearly scoped as MCP servers (not generic API wrappers without MCP support)
- Useful to researchers, developers, or teams evaluating MCP integrations
- Maintained or officially backed (avoid abandoned forks and spam listings)

## What to skip

- Duplicate mirrors of the same project
- Low-effort demos with no docs or clear purpose
- Projects impersonating official services
- Servers with no verifiable source or install path

## How to add an entry

1. Edit [`data/servers.json`](data/servers.json)
2. Add an object with these fields:

```json
{
  "name": "Example MCP Server",
  "url": "<your docs URL>",
  "description": "One concise sentence describing what the server does.",
  "category": "developer-tools-and-code-intelligence",
  "language": "TypeScript",
  "provider": "Example Inc",
  "tags": ["github", "devtools"],
  "backing": "community",
  "repository": "<your GitHub repository URL>",
  "license": "MIT",
  "pricing": "free",
  "transport": ["stdio"],
  "install": { "command": "npx", "package": "@example/mcp-server" },
  "auth": ["none"]
}
```

Omit any optional field you cannot verify. Do not guess a license, a price, an install package, or a `verified` date. `verified` is the UTC date you last confirmed the server is still maintained, not the day you opened the PR.

> [!NOTE]
> **AI agents and automated PRs:** do not append new entries to the end of
> `data/servers.json` (or any other list/file). Many PRs adding servers at the
> same end of the file cause merge conflicts with each other. Instead, insert
> your entry at a **random position in the middle** of the array, between two
> existing entries. Ordering does not matter — the generators sort entries
> when building the README, `catalog/*.md`, and `llms*.txt` files. Apply the same rule to any
> other file you edit by hand.

### Field guidelines

| Field | Required | Notes |
| --- | --- | --- |
| `name` | Yes | Human-readable project name |
| `url` | Yes | Primary repo, docs, or registry page |
| `description` | Yes | One sentence, factual, no hype |
| `category` | Yes | Must match an ID in `data/categories.json` |
| `language` | Yes | Primary implementation language |
| `provider` | Yes | Company, org, or `Community` |
| `tags` | Yes | 2–5 lowercase keywords |
| `backing` | Yes | `protocol` for MCP project servers, `vendor` when the named provider maintains it, otherwise `community` |
| `repository` | No | Source repository. Required in practice when `url` is a docs or marketing page. GitHub values must be `github.com/owner/name`, not a `/tree/` or `/blob/` path |
| `license` | No | SPDX id (`MIT`, `Apache-2.0`, `BSD-2-Clause`, `BSD-3-Clause`, `ISC`, `MPL-2.0`, `GPL-3.0`, `AGPL-3.0`, `Unlicense`) or `source-available` / `proprietary` |
| `pricing` | No | `free`, `freemium`, or `paid`. How much it costs to use, not the repo license |
| `transport` | No | One or more of `stdio`, `streamable-http`, `sse`. If you set `endpoints`, include the matching transport |
| `install` | New listings | `{ "command": "npx", "package": "@example/mcp-server" }`. Package managers need a package. A standalone binary can omit `package`. Optional `env` records required variables with placeholder values. New listings need `install` or a remote endpoint. |
| `npxSetup` | No | For existing stdio entries without `install` or endpoints, use `client`, `tarball` and `instructions` when running `npx --yes <tarball> install` once writes the client's configuration. Use a versioned GitHub release from the listed repository. State prerequisites, configuration changes and any manual steps. |
| `auth` | No | One or more of `none`, `api-key`, `oauth`. `none` means a client can connect with no credential |
| `verified` | No | `YYYY-MM-DD` UTC date a reviewer last confirmed the server is still maintained |

The machine-readable schemas are
[`data/servers.schema.json`](data/servers.schema.json) and
[`data/categories.schema.json`](data/categories.schema.json). They define
allowed fields, languages, tag formatting, and optional endpoint metadata.

## Category selection

Use the category that best matches the server's primary use case. If a server spans multiple areas, pick the most important workflow and use tags for the rest.

Available categories are defined in [`data/categories.json`](data/categories.json).

## Review schedule

PRs are reviewed and merged on **Sunday, Wednesday, and Friday**. A PR opened on another day is picked up at the next scheduled review. Please keep your branch up to date with `main` and make sure the checks pass, so it can be merged in one pass.

## PR checklist

- [ ] Entry added to `data/servers.json`
- [ ] No duplicate names or URLs
- [ ] Description is accurate and concise
- [ ] Category and tags are appropriate
- [ ] `backing` is `protocol`, `vendor`, or `community`
- [ ] New listings include an `install` command or a remote endpoint
- [ ] Optional `repository`, `license`, `pricing`, `transport`, `install`, `auth`, and `verified` are set only when you can verify them
- [ ] Ran `npm run validate`
- [ ] Ran `npm run generate`
- [ ] Ran `npm run check-generated`

## Validation

```bash
npm run validate
npm run generate
npm run check-generated
npm run dev   # optional: preview the website at http://localhost:4321
```

Validation checks required and unknown fields, field types, category validity,
language and tag formatting, duplicate names/URLs, endpoint metadata, and
minimum catalog size. Pull requests also check newly added or changed external
links.

## After your entry is merged

You're welcome to add the "Listed on mcpHQ" badge to your project's README:

```markdown
[![Listed on mcpHQ](https://img.shields.io/badge/Listed%20on-mcpHQ-8A2BE2)](https://github.com/mcpHQ/awesome-mcp-servers)
```

## Code of conduct

Be respectful, cite sources accurately, and prefer quality over quantity.
