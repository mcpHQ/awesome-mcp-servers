#!/usr/bin/env node

import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const checkOnly = process.argv.includes("--check");
const catalogDir = join(root, "catalog");
const categories = JSON.parse(
  readFileSync(join(root, "data/categories.json"), "utf8")
);
const servers = JSON.parse(
  readFileSync(join(root, "data/servers.json"), "utf8")
);

const grouped = new Map(categories.map((category) => [category.id, []]));
for (const server of servers) {
  grouped.get(server.category)?.push(server);
}

for (const entries of grouped.values()) {
  entries.sort(compareServers);
}

function normalizeUrl(value) {
  try {
    const parsed = new URL(value);
    parsed.hash = "";
    parsed.hostname = parsed.hostname.toLowerCase();
    parsed.pathname = parsed.pathname.replace(/\/$/, "");
    return parsed.toString();
  } catch {
    return value;
  }
}

function compareServers(left, right) {
  const leftOrder = left.order ?? Number.POSITIVE_INFINITY;
  const rightOrder = right.order ?? Number.POSITIVE_INFINITY;
  if (leftOrder !== rightOrder) {
    return leftOrder - rightOrder;
  }
  return left.name.localeCompare(right.name);
}

const CATEGORY_ICONS = {
  "official-and-reference": "🛡️",
  "databases-and-storage": "🗄️",
  "developer-tools-and-code-intelligence": "🛠️",
  "browsers-search-and-web-automation": "🌐",
  "filesystems-and-documents": "📁",
  "cloud-and-infrastructure": "☁️",
  "communication-and-productivity": "💬",
  "ai-agents-and-memory": "🤖",
  "data-analytics-and-bi": "📊",
  "legal-and-court-data": "⚖️",
  "security-and-identity": "🔒",
  "finance-commerce-and-business-apps": "💳",
  "utilities-and-examples": "🧰",
  "logistics-and-shipping": "🚚",
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function newTabLink(href, text) {
  return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(text)}</a>`;
}

function categoryIcon(categoryId) {
  return CATEGORY_ICONS[categoryId] ?? "📦";
}

function backingBadge(backing) {
  if (backing === "protocol") {
    return "Protocol";
  }
  if (backing === "vendor") {
    return "Vendor";
  }
  return null;
}

function renderServer(server) {
  const badges = [backingBadge(server.backing), server.language]
    .filter(Boolean)
    .map((badge) => `\`${badge}\``)
    .join(" ");

  const tags = server.tags.map((tag) => `\`${tag}\``).join(" ");
  const source =
    server.repository &&
    normalizeUrl(server.repository) !== normalizeUrl(server.url)
      ? ` (${newTabLink(server.repository, "source")})`
      : "";
  return `- **${newTabLink(server.url, server.name)}** ${badges} — ${server.description}${source}  \n  ${tags}`;
}

const activeCategories = categories.filter(
  (category) => (grouped.get(category.id)?.length ?? 0) > 0
);

const toc = activeCategories
  .map((category) => {
    const count = grouped.get(category.id)?.length ?? 0;
    return `- <a id="${category.id}"></a>${categoryIcon(category.id)} ${newTabLink(`catalog/${category.id}.md`, category.name)} (${count})`;
  })
  .join("\n");

const categoryFiles = new Map(
  activeCategories.map((category) => {
    const entries = grouped.get(category.id) ?? [];
    const rows = entries.map(renderServer).join("\n");
    const contents = `# ${categoryIcon(category.id)} ${category.name}

${newTabLink("../README.md#catalog", "← Back to catalog")}

${category.description}

${entries.length} servers.

${rows}
`;
    return [`${category.id}.md`, contents];
  })
);

const readme = `# Awesome MCP Servers

<a href="#catalog"><img src="https://img.shields.io/badge/servers-${servers.length}-brightgreen" alt="Servers"></a>
<a href="https://github.com/mcpHQ/awesome-mcp-servers" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/github/stars/mcpHQ/awesome-mcp-servers?style=flat&logo=github" alt="GitHub stars"></a>
<a href="https://github.com/mcpHQ/awesome-mcp-servers/commits/main" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/github/last-commit/mcpHQ/awesome-mcp-servers" alt="Last commit"></a>
<a href="https://github.com/mcpHQ/awesome-mcp-servers/actions/workflows/link-check.yml" target="_blank" rel="noopener noreferrer"><img src="https://github.com/mcpHQ/awesome-mcp-servers/actions/workflows/link-check.yml/badge.svg" alt="Link check"></a>
<a href="https://modelcontextprotocol.io" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/protocol-MCP-blue" alt="MCP"></a>
<a href="LICENSE" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT"></a>

**A hand-curated, link-checked catalog of ${newTabLink("https://modelcontextprotocol.io", "Model Context Protocol (MCP)")} servers, with a ${newTabLink("https://mcphq.org/", "searchable directory")} and a [JSON API](#use-the-data).**

<a href="https://mcphq.org/" target="_blank" rel="noopener noreferrer">
  <img src="assets/site-preview.png" alt="mcpHQ: searchable MCP server directory with filters, install configs, and a stack builder">
</a>

<p align="center"><b>${newTabLink("https://mcphq.org/", "Open the mcpHQ directory →")}</b></p>

MCP is an open protocol that lets AI applications connect to external tools and data through a standardized client-server interface. This list focuses on well-scoped, source-available servers that extend AI workflows with databases, developer tools, browsers, cloud services, and more.

## Why this list

- **Curated, not scraped.** Every entry is reviewed against the [quality criteria](#quality-criteria). Spam, impersonators, and abandoned forks are rejected.
- **No dead links.** Every link is checked on each pull request and again every week. Broken entries get fixed or removed.
- **Structured data.** Every server has a category, language, provider, tags, and a protocol, vendor, or community backing in ${newTabLink("data/servers.json", "data/servers.json")}. Repository, license, pricing, transport, auth, install command, and a verified date are recorded when known. The README, category lists in ${newTabLink("catalog/", "catalog/")}, ${newTabLink("llms.txt", "llms.txt")}, ${newTabLink("llms-full.txt", "llms-full.txt")}, and the website are generated from that file.
- **Ready to plug in.** Every server has its own page on the website with configs for Cursor, VS Code, Claude Code, Claude Desktop, and Codex, plus a last-checked date when a reviewer has recorded one. Hosted servers also get one-click install links, and you can merge several into one config with the stack builder.
- **Built to be reused.** You can pull the whole catalog as JSON into your own tools, agents, or dashboards.

If this list saves you time, please ⭐ star the repo. It helps other people find it.

## Quick Links

- ${newTabLink("https://mcphq.org/", "mcpHQ directory")}: search, filter, and install servers
- ${newTabLink("https://mcphq.org/changelog/", "Weekly changelog")}: new protocol and vendor servers, plus removals
- ${newTabLink("https://mcphq.org/stack/", "Stack builder")}: merge several servers into one client config
- [Use the data](#use-the-data): JSON API and LLM catalog files
- ${newTabLink("https://mcphq.org/llms.txt", "LLM index")}: short catalog index for agents
- [Listed on mcpHQ badge](#listed-on-mcphq-badge): for server maintainers
- ${newTabLink("https://registry.modelcontextprotocol.io/", "Official MCP Registry")}
- ${newTabLink("https://modelcontextprotocol.io/specification/latest", "MCP Specification")}
- ${newTabLink("https://github.com/modelcontextprotocol/servers", "Reference Servers")}
- ${newTabLink("CONTRIBUTING.md", "Contributing Guide")}

## Catalog

${servers.length} servers across ${activeCategories.length} categories. Open a category for the full list, or search the ${newTabLink("https://mcphq.org/", "mcpHQ directory")}.

${toc}

## Use the Data

The full catalog is published with every website deploy:

| File | URL |
| --- | --- |
| Servers | ${newTabLink("https://mcphq.org/api/servers.json", "https://mcphq.org/api/servers.json")} |
| Categories | ${newTabLink("https://mcphq.org/api/categories.json", "https://mcphq.org/api/categories.json")} |
| LLM index | ${newTabLink("https://mcphq.org/llms.txt", "https://mcphq.org/llms.txt")} |
| LLM full catalog | ${newTabLink("https://mcphq.org/llms-full.txt", "https://mcphq.org/llms-full.txt")} |

\`\`\`bash
curl -s https://mcphq.org/api/servers.json | jq '.[] | select(.backing != "community") | .name'
\`\`\`

The fields are described in ${newTabLink("data/servers.schema.json", "data/servers.schema.json")}. Please link back to this repo if you build on the data.

## Listed on mcpHQ Badge

If your server is in this catalog, you can add this badge to your README:

<a href="https://github.com/mcpHQ/awesome-mcp-servers" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Listed%20on-mcpHQ-8A2BE2" alt="Listed on mcpHQ"></a>

\`\`\`markdown
[![Listed on mcpHQ](https://img.shields.io/badge/Listed%20on-mcpHQ-8A2BE2)](https://github.com/mcpHQ/awesome-mcp-servers)
\`\`\`

## Quality Criteria

An entry is accepted if the server is:

- **Purposeful**: clear tools/resources for a real workflow
- **Discoverable**: public repo, docs, or registry listing
- **Maintainable**: recent activity or official backing
- **Safe to evaluate**: no obvious spam or impersonation

An entry is removed if its link stays broken, its repository is archived without a maintained successor, or it turns out to be misleading about what it does or who backs it.

## Contribute

Found a great MCP server? Read ${newTabLink("CONTRIBUTING.md", "CONTRIBUTING.md")} and open a PR with an entry in \`data/servers.json\`.

Then regenerate the README, category lists, and LLM catalog files:

\`\`\`bash
npm run generate
npm run validate
\`\`\`

See ${newTabLink("site/README.md", "site/README.md")} for how the website is built and how to preview it locally.

## License

This list is released under the ${newTabLink("LICENSE", "MIT License")}.
`;

function listCatalogMarkdown() {
  if (!existsSync(catalogDir)) {
    return [];
  }
  return readdirSync(catalogDir)
    .filter((name) => name.endsWith(".md"))
    .sort();
}

function generatedCatalogIsCurrent() {
  const currentReadme = readFileSync(join(root, "README.md"), "utf8");
  if (currentReadme !== readme) {
    return false;
  }

  const expectedNames = [...categoryFiles.keys()].sort();
  const currentNames = listCatalogMarkdown();
  if (expectedNames.join("\n") !== currentNames.join("\n")) {
    return false;
  }

  for (const [name, contents] of categoryFiles) {
    const current = readFileSync(join(catalogDir, name), "utf8");
    if (current !== contents) {
      return false;
    }
  }
  return true;
}

function writeGeneratedCatalog() {
  writeFileSync(join(root, "README.md"), readme);
  mkdirSync(catalogDir, { recursive: true });

  const expectedNames = new Set(categoryFiles.keys());
  for (const name of listCatalogMarkdown()) {
    if (!expectedNames.has(name)) {
      unlinkSync(join(catalogDir, name));
    }
  }

  for (const [name, contents] of categoryFiles) {
    writeFileSync(join(catalogDir, name), contents);
  }
}

if (checkOnly) {
  if (!generatedCatalogIsCurrent()) {
    console.error(
      "README.md or catalog/*.md is out of date. Run `npm run generate` and commit the result."
    );
    process.exit(1);
  }
  console.log(
    `README.md and ${categoryFiles.size} category lists are up to date with ${servers.length} servers.`
  );
} else {
  writeGeneratedCatalog();
  console.log(
    `Generated README.md and ${categoryFiles.size} category lists with ${servers.length} servers.`
  );
}
