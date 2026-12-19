#!/usr/bin/env node

import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const checkOnly = process.argv.includes("--check");
const changelogPath = join(root, "data/changelog.json");
const markdownPath = join(root, "CHANGELOG.md");

if (isShallow()) {
  if (!existsSync(changelogPath)) {
    console.error(
      "data/changelog.json is missing and git history is shallow. Fetch full history and run `npm run generate`."
    );
    process.exit(1);
  }
  if (checkOnly) {
    console.log("Skipping changelog regeneration because git history is shallow.");
    process.exit(0);
  }
  console.log("Kept data/changelog.json because git history is shallow.");
  process.exit(0);
}

const weeks = buildChangelog();
const json = `${JSON.stringify(weeks, null, 2)}\n`;
const markdown = renderMarkdown(weeks);

if (checkOnly) {
  const currentJson = existsSync(changelogPath)
    ? readFileSync(changelogPath, "utf8")
    : "";
  const currentMarkdown = existsSync(markdownPath)
    ? readFileSync(markdownPath, "utf8")
    : "";
  if (currentJson !== json || currentMarkdown !== markdown) {
    console.error(
      "data/changelog.json or CHANGELOG.md is out of date. Run `npm run generate` and commit the result."
    );
    process.exit(1);
  }
  console.log(`Changelog is up to date with ${weeks.length} weeks.`);
} else {
  writeFileSync(changelogPath, json);
  writeFileSync(markdownPath, markdown);
  console.log(`Generated changelog with ${weeks.length} weeks.`);
}

function isShallow() {
  const result = git(["rev-parse", "--is-shallow-repository"]);
  return result.trim() === "true";
}

function git(args) {
  const result = spawnSync("git", args, {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  if (result.status !== 0) {
    const message = result.stderr?.trim() || `git ${args.join(" ")} failed`;
    throw new Error(message);
  }
  return result.stdout;
}

function backingOf(server) {
  if (server.backing) {
    return server.backing;
  }
  const blob = `${server.url ?? ""} ${server.repository ?? ""}`;
  if (blob.includes("github.com/modelcontextprotocol/")) {
    return "protocol";
  }
  return server.official ? "vendor" : "community";
}

function isOfficial(server) {
  const backing = backingOf(server);
  return backing === "protocol" || backing === "vendor";
}

function isoWeek(dateString) {
  const date = new Date(`${dateString}T00:00:00Z`);
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((date - yearStart) / 86400000 + 1) / 7);
  return {
    id: `${date.getUTCFullYear()}-W${String(week).padStart(2, "0")}`,
    year: date.getUTCFullYear(),
    week,
  };
}

function weekBounds(id) {
  const [yearText, weekText] = id.split("-W");
  const year = Number(yearText);
  const week = Number(weekText);
  const jan4 = new Date(Date.UTC(year, 0, 4));
  const day = jan4.getUTCDay() || 7;
  const monday = new Date(jan4);
  monday.setUTCDate(jan4.getUTCDate() - day + 1 + (week - 1) * 7);
  const sunday = new Date(monday);
  sunday.setUTCDate(monday.getUTCDate() + 6);
  return {
    start: monday.toISOString().slice(0, 10),
    end: sunday.toISOString().slice(0, 10),
  };
}

function loadServersAt(commit) {
  return JSON.parse(git(["show", `${commit}:data/servers.json`]));
}

function indexByName(servers) {
  return new Map(servers.map((server) => [server.name, server]));
}

function buildChangelog() {
  const log = git([
    "log",
    "--reverse",
    "--format=%H %cs",
    "--",
    "data/servers.json",
  ])
    .trim()
    .split("\n")
    .filter(Boolean);

  if (log.length === 0) {
    return [];
  }

  const lastCommitByWeek = new Map();
  for (const line of log) {
    const [commit, date] = line.split(" ");
    lastCommitByWeek.set(isoWeek(date).id, { commit, date });
  }

  const weekIds = [...lastCommitByWeek.keys()];
  const snapshots = weekIds.map((id) => {
    const { commit } = lastCommitByWeek.get(id);
    return { id, servers: loadServersAt(commit) };
  });

  const working = JSON.parse(readFileSync(join(root, "data/servers.json"), "utf8"));
  const currentWeek = isoWeek(new Date().toISOString().slice(0, 10)).id;
  if (snapshots.length > 0 && snapshots[snapshots.length - 1].id === currentWeek) {
    snapshots[snapshots.length - 1] = { id: currentWeek, servers: working };
  } else {
    snapshots.push({ id: currentWeek, servers: working });
  }

  const weeks = [];
  for (let index = 1; index < snapshots.length; index += 1) {
    const current = snapshots[index];
    const previous = snapshots[index - 1].servers;
    const previousByName = indexByName(previous);
    const currentByName = indexByName(current.servers);
    const added = current.servers
      .filter((server) => !previousByName.has(server.name) && isOfficial(server))
      .map((server) => ({
        name: server.name,
        backing: backingOf(server),
      }))
      .sort((left, right) => left.name.localeCompare(right.name));
    const removed = previous
      .filter((server) => !currentByName.has(server.name))
      .map((server) => ({
        name: server.name,
        backing: backingOf(server),
      }))
      .sort((left, right) => left.name.localeCompare(right.name));

    if (added.length === 0 && removed.length === 0) {
      continue;
    }

    weeks.push({
      week: current.id,
      ...weekBounds(current.id),
      added,
      removed,
    });
  }

  return weeks.reverse();
}

function renderMarkdown(weeks) {
  const sections = weeks
    .map((week) => {
      const lines = [`## ${week.week}`, "", `${week.start} to ${week.end}`, ""];
      const protocol = week.added.filter((server) => server.backing === "protocol");
      const vendor = week.added.filter((server) => server.backing === "vendor");
      lines.push(
        `Added ${protocol.length} protocol and ${vendor.length} vendor servers. Removed ${week.removed.length}.`,
        ""
      );
      if (protocol.length > 0) {
        lines.push("### New protocol servers", "");
        for (const server of protocol) {
          lines.push(`- ${server.name}`);
        }
        lines.push("");
      }
      if (vendor.length > 0) {
        lines.push("### New vendor servers", "");
        if (vendor.length <= 12) {
          for (const server of vendor) {
            lines.push(`- ${server.name}`);
          }
        } else {
          lines.push(
            `${vendor.length} vendor servers: ${vendor.map((server) => server.name).join(", ")}`
          );
        }
        lines.push("");
      }
      if (week.removed.length > 0) {
        lines.push("### Removals", "");
        for (const server of week.removed) {
          lines.push(`- ${server.name}`);
        }
        lines.push("");
      }
      return lines.join("\n").trimEnd();
    })
    .join("\n\n");

  return `# Changelog

Weekly notes for protocol and vendor servers added to the catalog, and for every removal. Generated from \`data/servers.json\` history.

${sections}
`;
}
