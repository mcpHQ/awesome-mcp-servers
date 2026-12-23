#!/usr/bin/env node

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { installLabel } from "../site/static/connect.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = "https://mcphq.org";
const repoUrl = "https://github.com/mcpHQ/awesome-mcp-servers";

const args = process.argv.slice(2);
const checkOnly = args.includes("--check");
const outFlag = args.indexOf("--out");
const outDir = outFlag === -1 ? root : args[outFlag + 1];

if (!outDir) {
  console.error("Missing directory after --out.");
  process.exit(1);
}

const categories = JSON.parse(
  readFileSync(join(root, "data/categories.json"), "utf8")
);
const servers = JSON.parse(readFileSync(join(root, "data/servers.json"), "utf8"));

const grouped = new Map(categories.map((category) => [category.id, []]));
for (const server of servers) {
  grouped.get(server.category)?.push(server);
}

for (const entries of grouped.values()) {
  entries.sort(compareServers);
}

const activeCategories = categories.filter(
  (category) => (grouped.get(category.id)?.length ?? 0) > 0
);

const llmsPath = join(outDir, "llms.txt");
const llmsFullPath = join(outDir, "llms-full.txt");
const llms = renderLlms();
const llmsFull = renderLlmsFull();

if (checkOnly) {
  const currentLlms = readFileSync(join(root, "llms.txt"), "utf8");
  const currentLlmsFull = readFileSync(join(root, "llms-full.txt"), "utf8");
  if (currentLlms !== llms || currentLlmsFull !== llmsFull) {
    console.error(
      "llms.txt or llms-full.txt is out of date. Run `npm run generate` and commit the result."
    );
    process.exit(1);
  }
  console.log(
    `llms.txt and llms-full.txt are up to date with ${servers.length} servers.`
  );
} else {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(llmsPath, llms);
  writeFileSync(llmsFullPath, llmsFull);
  console.log(
    `Generated llms.txt and llms-full.txt with ${servers.length} servers.`
  );
}

function compareServers(left, right) {
  const leftOrder = left.order ?? Number.POSITIVE_INFINITY;
  const rightOrder = right.order ?? Number.POSITIVE_INFINITY;
  if (leftOrder !== rightOrder) {
    return leftOrder - rightOrder;
  }
  return left.name.localeCompare(right.name);
}

function renderLlms() {
  const data = `## Data

- [Full catalog](${siteUrl}/llms-full.txt): Every server in Markdown, with language, provider, tags, backing, and, when listed, repository, license, pricing, transport, auth, install, and remote endpoints.
- [Weekly changelog](${siteUrl}/changelog/): New protocol and vendor servers, and removals, grouped by week.
- [Servers JSON](${siteUrl}/api/servers.json): The same catalog as a JSON array.
- [Categories JSON](${siteUrl}/api/categories.json): Category ids, names, and descriptions.
- [Server schema](${repoUrl}/blob/main/data/servers.schema.json): Allowed fields for each catalog entry.
- [Catalog source](${repoUrl}/blob/main/data/servers.json): Canonical list contributors edit.
- [Category lists](${repoUrl}/tree/main/catalog): Generated Markdown lists, one file per category.`;

  const contributing = `## Contributing

Edit [\`data/servers.json\`](${repoUrl}/blob/main/data/servers.json) only. Do not hand-edit \`README.md\`, \`catalog/*.md\`, \`llms.txt\`, or \`llms-full.txt\`; those files are generated.

- [Contributing guide](${repoUrl}/blob/main/CONTRIBUTING.md): Quality criteria, required fields, and the pull request checklist.
- [Add-server issue form](${repoUrl}/issues/new?template=add-server.yml): Suggest a server without opening a pull request.
- [Categories](${repoUrl}/blob/main/data/categories.json): Valid category ids.
- [Server schema](${repoUrl}/blob/main/data/servers.schema.json): Allowed fields, languages, tags, transports, and auth values.

Insert a new entry in the middle of \`data/servers.json\`, not at the end. Then run \`npm run generate\`, \`npm run validate\`, and \`npm run check-generated\`, and commit the updated generated files. Pull requests are reviewed on Sunday, Wednesday, and Friday.`;

  const sections = activeCategories
    .map((category) => {
      const entries = grouped.get(category.id) ?? [];
      const rows = entries
        .map((server) => {
          const notes = [
            oneLine(server.description),
            metaNote(server),
          ].join(" ");
          return `- [${linkLabel(server.name)}](${server.url}): ${notes}`;
        })
        .join("\n");
      return `## ${category.name}\n\n${rows}`;
    })
    .join("\n\n");

  const optional = `## Optional

- [mcpHQ directory](${siteUrl}/): Searchable website for this catalog, with a page and install configs for every server.
- [Weekly changelog](${siteUrl}/changelog/): New protocol and vendor servers, and removals, grouped by week.
- [GitHub repository](${repoUrl}): Catalog source, generated README and category lists, and issue templates.
- [Contributing guide](${repoUrl}/blob/main/CONTRIBUTING.md): How to add or update a server.
- [Category lists](${repoUrl}/tree/main/catalog): Generated Markdown pages for each category.
- [MCP specification](https://modelcontextprotocol.io/specification/latest): The Model Context Protocol specification.
- [Official MCP registry](https://registry.modelcontextprotocol.io/): Official registry of publicly available MCP servers.
- [Reference servers](https://github.com/modelcontextprotocol/servers): Official example MCP servers.`;

  return `# Awesome MCP Servers

> Hand-curated, link-checked catalog of ${servers.length} Model Context Protocol (MCP) servers in ${activeCategories.length} categories. Each entry has a URL, description, category, language, provider, tags, and a protocol, vendor, or community backing. Repository, license, pricing, transport, auth, install, and a verified date are included when known. The website, JSON API, and these files are generated from the same data.

MCP is an open protocol that lets AI applications connect to external tools and data through a standardized client-server interface. This catalog lists well-scoped, source-available servers for databases, developer tools, browsers, cloud services, and more. Entries are reviewed for a clear purpose, a public source, and recent or official maintenance. Links are checked on every pull request and weekly.

Links under each category point at the upstream project, docs, or registry page. Use the Data section for the complete Markdown catalog and the JSON API. The Optional section is background an agent can skip.

${data}

${contributing}

${sections}

${optional}
`;
}

function renderLlmsFull() {
  const sections = activeCategories
    .map((category) => {
      const entries = grouped.get(category.id) ?? [];
      const rows = entries
        .map((server) => {
          const lines = [
            `### ${server.name}`,
            "",
            oneLine(server.description),
            "",
            `- URL: ${server.url}`,
            `- Language: ${server.language}`,
            `- Provider: ${server.provider}`,
            `- Backing: ${server.backing}`,
            `- Tags: ${server.tags.join(", ")}`,
            `- Category: ${category.name}`,
          ];
          if (server.repository && server.repository !== server.url) {
            lines.push(`- Repository: ${server.repository}`);
          }
          if (server.license) {
            lines.push(`- License: ${server.license}`);
          }
          if (server.pricing) {
            lines.push(`- Pricing: ${server.pricing}`);
          }
          if (server.transport?.length) {
            lines.push(`- Transport: ${server.transport.join(", ")}`);
          }
          if (server.auth?.length) {
            lines.push(`- Auth: ${server.auth.join(", ")}`);
          }
          if (server.install) {
            lines.push(`- Install: ${installLabel(server.install)}`);
          }
          if (server.verified) {
            lines.push(`- Verified: ${server.verified}`);
          }
          if (server.endpoints?.sse) {
            lines.push(`- SSE endpoint: ${server.endpoints.sse}`);
          }
          if (server.endpoints?.streamableHttp) {
            lines.push(
              `- Streamable HTTP endpoint: ${server.endpoints.streamableHttp}`
            );
          }
          return lines.join("\n");
        })
        .join("\n\n");

      return `## ${category.name}

${category.description}

${rows}`;
    })
    .join("\n\n");

  return `# Awesome MCP Servers

> Full Markdown catalog of ${servers.length} hand-curated Model Context Protocol (MCP) servers. A shorter index lives at ${siteUrl}/llms.txt. The same records are published as JSON at ${siteUrl}/api/servers.json.

This file lists every server in the catalog. Descriptions are the catalog's one-sentence summaries, not the upstream README. \`Backing: protocol\` means the MCP project maintains the server. \`Backing: vendor\` means the named provider maintains it. \`Backing: community\` means an independent maintainer. Repository, license, pricing, transport, auth, install, and verified date are included only when the catalog has them. Remote endpoints are included only when the catalog lists an SSE or streamable HTTP URL.

Contributors should edit \`data/servers.json\` and run \`npm run generate\`. Do not edit this file, \`llms.txt\`, \`README.md\`, or \`catalog/*.md\` by hand. See ${repoUrl}/blob/main/CONTRIBUTING.md.

${sections}
`;
}

function metaNote(server) {
  const parts = [server.language];
  if (server.backing && server.backing !== "community") {
    parts.push(server.backing);
  }
  return `(${parts.join(", ")})`;
}

function linkLabel(name) {
  return name.replace(/[\[\]]/g, "");
}

function oneLine(text) {
  return text.replace(/\s+/g, " ").trim();
}
