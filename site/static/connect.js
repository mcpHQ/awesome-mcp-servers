// Shared by the server pages, stack builder, and full catalog.

export const CLIENTS = [
  { id: "cursor", label: "Cursor", file: "~/.cursor/mcp.json" },
  { id: "vscode", label: "VS Code", file: ".vscode/mcp.json" },
  { id: "claude-code", label: "Claude Code", file: "Terminal" },
  { id: "claude-desktop", label: "Claude Desktop", file: "claude_desktop_config.json" },
  { id: "codex", label: "Codex", file: "~/.codex/config.toml" },
];

/** Short config key, e.g. "mem0-mcp-server" -> "mem0". */
export function serverKey(slug) {
  return slug.replace(/^mcp-(?=.)/, "").replace(/-(mcp-server|mcp|server)$/, "") || slug;
}

export function transportOf(endpoints) {
  if (endpoints?.streamableHttp) {
    return { type: "http", url: endpoints.streamableHttp };
  }
  if (endpoints?.sse) {
    return { type: "sse", url: endpoints.sse };
  }
  return null;
}

/** Args a local client should pass for a catalog install record. */
export function installArgs(install) {
  const envFlags = Object.keys(install.env ?? {}).flatMap((name) => ["-e", name]);
  if (install.command === "npx") return ["-y", install.package];
  if (install.command === "docker") {
    return ["run", "-i", "--rm", ...envFlags, install.package];
  }
  return install.package ? [install.package] : [];
}

/** Compact catalog label, without the flags a client adds to launch the server. */
export function installLabel(install) {
  return install.package ? `${install.command} ${install.package}` : install.command;
}

export function installCommand(install) {
  return [install.command, ...installArgs(install)].join(" ");
}

function localServer(install) {
  const server = { command: install.command, args: installArgs(install) };
  if (install.env) {
    server.env = install.env;
  }
  return server;
}

export function localConfig(key, install) {
  return localConfigFor("cursor", key, install);
}

/**
 * @param {string} clientId
 * @param {string} key
 * @param {{ command: string, package?: string, env?: Record<string, string> }} install
 */
export function localConfigFor(clientId, key, install) {
  const server = localServer(install);
  switch (clientId) {
    case "cursor":
    case "claude-desktop":
      return json({ mcpServers: { [key]: server } });
    case "vscode":
      return json({
        servers: {
          [key]: { type: "stdio", command: server.command, args: server.args, ...(server.env ? { env: server.env } : {}) },
        },
      });
    case "claude-code": {
      const envFlags = Object.entries(install.env ?? {})
        .map(([name, value]) => `-e ${name}=${value}`)
        .join(" ");
      const args = server.args.join(" ");
      return `claude mcp add ${key}${envFlags ? ` ${envFlags}` : ""} -- ${server.command}${args ? ` ${args}` : ""}`;
    }
    case "codex": {
      const lines = [
        `[mcp_servers.${key}]`,
        `command = ${tomlString(server.command)}`,
        `args = [${server.args.map(tomlString).join(", ")}]`,
      ];
      if (server.env) {
        lines.push(`[mcp_servers.${key}.env]`);
        for (const [name, value] of Object.entries(server.env)) {
          lines.push(`${name} = ${tomlString(value)}`);
        }
      }
      return lines.join("\n");
    }
    default:
      throw new Error(`Unknown client: ${clientId}`);
  }
}

function mcpRemote(url) {
  return { command: "npx", args: ["-y", "mcp-remote", url] };
}

function tomlString(value) {
  return JSON.stringify(value);
}

/**
 * @param {string} clientId
 * @param {{ key: string, transport: { type: "http" | "sse", url: string } }[]} entries
 */
export function configFor(clientId, entries) {
  switch (clientId) {
    case "cursor":
      return json({
        mcpServers: Object.fromEntries(
          entries.map(({ key, transport }) => [key, { url: transport.url }])
        ),
      });
    case "vscode":
      return json({
        servers: Object.fromEntries(
          entries.map(({ key, transport }) => [
            key,
            { type: transport.type, url: transport.url },
          ])
        ),
      });
    case "claude-code":
      return entries
        .map(
          ({ key, transport }) =>
            `claude mcp add --transport ${transport.type} ${key} ${transport.url}`
        )
        .join("\n");
    case "claude-desktop":
      return json({
        mcpServers: Object.fromEntries(
          entries.map(({ key, transport }) => [key, mcpRemote(transport.url)])
        ),
      });
    case "codex":
      // Codex speaks streamable HTTP natively; SSE servers go through mcp-remote.
      return entries
        .map(({ key, transport }) => {
          if (transport.type === "http") {
            return `[mcp_servers.${key}]\nurl = ${tomlString(transport.url)}`;
          }
          const { command, args } = mcpRemote(transport.url);
          return `[mcp_servers.${key}]\ncommand = ${tomlString(command)}\nargs = [${args
            .map(tomlString)
            .join(", ")}]`;
        })
        .join("\n\n");
    default:
      throw new Error(`Unknown client: ${clientId}`);
  }
}

function json(value) {
  return JSON.stringify(value, null, 2);
}

function base64(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}

export function cursorInstallLink(key, transport) {
  const config = base64(JSON.stringify({ url: transport.url }));
  return `cursor://anysphere.cursor-deeplink/mcp/install?name=${encodeURIComponent(
    key
  )}&config=${encodeURIComponent(config)}`;
}

export function vscodeInstallLink(key, transport) {
  return `vscode:mcp/install?${encodeURIComponent(
    JSON.stringify({ name: key, type: transport.type, url: transport.url })
  )}`;
}
