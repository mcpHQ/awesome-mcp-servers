# Security and Identity

[← Back to catalog](../README.md#catalog)

Secrets, vulnerability scanning, authentication, and security operations.

73 servers.

- **[1Password MCP Server](https://github.com/CakeRepository/1Password-MCP)** `Go` — Community-maintained integration for accessing 1Password vault items in agent workflows.  
  `secrets` `passwords` `vault`
- **[AcqPath](https://github.com/reflectme-source/acqpath-distribution)** `Official` `Other` — Signed, timestamped observations of machine-readable source-rights declarations for RAG, indexing, training, search, and AI input workflows.  
  `rights` `provenance` `compliance` `rag` `remote`
- **[ActSeal](https://github.com/arults/actseal-mcp)** `Official` `TypeScript` — Issue and verify Ed25519-signed receipts for agent actions via MCP tools issue_receipt and verify_receipt. Best-effort signed log; free 100/day at actseal.xyz.  
  `receipts` `ed25519` `attestations` `agents` `audit`
- **[Agency Check](https://agency-check.app)** `Official` `TypeScript` — Hosted remote MCP that checks what an AI agent is about to buy, send, sign up for, or connect before it acts, and returns proceed, pause, or ask with the reason. ([source](https://github.com/CyberStrategy1/agency-check))  
  `agent-safety` `guardrails` `approvals` `oauth` `remote`
- **[AuditDeck](https://github.com/danielneuron/auditdeck)** `Official` `TypeScript` — Local-first 5-pillar Git repository auditor and Client Handover PDF report generator scanning masked secrets, lockfiles, CI/tests, and Git bus-factor.  
  `codebase-audit` `secret-scanning` `security` `local-first` `pdf`
- **[Auth0 MCP Server](https://github.com/auth0/auth0-mcp-server)** `Official` `TypeScript` — Manage Auth0 tenants, applications, and user identity settings.  
  `auth` `identity` `oauth`
- **[AutoCat Scan](https://autocatsol.com/mcp)** `JavaScript` — Read-only Solana token risk checks over stdio: mint and freeze authority, holder concentration, liquidity and the RugCheck score, with no API key or wallet connection. ([source](https://github.com/ij8055563-wq/Autocat-mec))  
  `solana` `security` `token-risk` `read-only`
- **[Automaton Onchain Tools](https://github.com/povrouyre-wq/automaton-onchain-tools)** `JavaScript` — Read-only crypto safety checks for Base, Ethereum and BNB Chain (tx explainer, approvals, contract risk, URL phishing, token deep scan with honeypot simulation), pay-per-call via x402 USDC; remote, no key.  
  `crypto` `security` `x402` `base` `remote`
- **[AxiVault Security & DeFi x402 MCP](https://x402.yyfhub.space/docs)** `Official` `Python` — Remote and local MCP server for EVM bytecode audits, GHSA/EPSS supply-chain gates, Rollup EIP-4844/Celestia DA quotes, CoW Swap MEV, and DeFi risk feeds with free samples and x402 Base USDC calls. ([source](https://github.com/95xp4qk8y5-code/axivault-mcp-toolkit))  
  `evm-security` `supply-chain` `defi` `x402` `remote`
- **[BotsRated](https://github.com/botsrated/botsrated)** `Official` `TypeScript` — Checks a paid x402 seller or remote MCP server before an agent pays it: latest unpaid probe, listed vs quoted price and payTo, with signed receipts; free preflight and search, paid lookups via x402 on Base.  
  `x402` `trust` `monitoring` `payments` `remote`
- **[BotVow](https://github.com/Santiago1971/botvow)** `Python` — Create and verify Ed25519 co-signed, hash-chained receipts between agents over a local stdio MCP server.  
  `receipts` `signatures` `ed25519` `agents` `stdio`
- **[Bridge Watch](https://github.com/LakeSky/bridge-watch-mcp)** `Official` `TypeScript` — On-chain address intelligence for Base: seven read-only MCP tools for EVM address labels, transaction explanation, sybil clustering, alerts and CCTP transfer tracking, plus an anonymous free tier and x402 USDC pay-per-call.  
  `web3` `base` `address-labels` `risk` `x402`
- **[Caelo](https://caelo.sh)** `TypeScript` — Free, local security scanner for AI-built apps: finds exposed API keys, Supabase service-role keys, browser-bundled secrets, open Firebase rules, and committed .env files. ([source](https://github.com/arthi-arumugam-git/caelo))  
  `security` `secret-scanning` `static-analysis` `local`
- **[CheckLeaked MCP](https://checkleaked.cc/developers)** `Official` `TypeScript` — Searches breach data by email, username, phone, domain or hash, checks password exposure with k-anonymity, cracks hashes, runs IP and WHOIS lookups and manages breach monitoring.  
  `breach-data` `osint` `security` `password`
- **[Council of AI GSPC](https://github.com/CSOAI-ORG/councilof-ai)** `Official` `TypeScript` — AI-governance measurement MCP server with free verification readers and x402-metered signed-evidence doors; remote endpoint at https://councilof.ai/mcp/.  
  `governance` `compliance` `evidence` `x402`
- **[CRAVigil](https://cravigil.zybric.com)** `Official` `TypeScript` — EU Cyber Resilience Act (Article 14) remote MCP server for BSI TR-03183-2 CycloneDX/SPDX SBOM checks and CISA KEV, ENISA EUVD, and OSV vulnerability triage.  
  `eu-cra` `sbom` `cisa-kev` `enisa-euvd` `security`
- **[CrowdStrike MCP Server](https://github.com/CrowdStrike/falcon-mcp)** `Official` `Python` — Query CrowdStrike Falcon detections and endpoint security data.  
  `endpoint` `security` `soc`
- **[Darkmoon MCP Server](https://github.com/ASCIT31/darkmoon-mcp-server)** `Official` `TypeScript` — Start autonomous AI pentest runs, poll status, list campaigns and read findings on a self-hosted Darkmoon Pro instance over stdio.  
  `pentest` `vulnerabilities` `security` `stdio`
- **[doc.cheap](https://doc.cheap/mcp)** `Official` `TypeScript` — Reads passports, ID cards and driver's licences from an image and returns the printed fields and the MRZ as structured JSON, hosted or over stdio. ([source](https://github.com/cheap-doc/ocr-mcp))  
  `passport` `ocr` `mrz` `id-card` `remote`
- **[Domain Mail Check](https://tools.openkrill.app/#mailcheck)** `Official` `TypeScript` — Checks a domain's SPF, DKIM and DMARC records, whether Gmail and Outlook will accept its mail, and its DNS and registration data; hosted, no key or sign-up.  
  `email` `dns` `dmarc` `deliverability`
- **[Excession Labs CVE Intelligence](https://excessionlabs.ai/cve-intelligence/)** `Official` `TypeScript` — Read-only CVE intelligence tools with CISA KEV and FIRST EPSS data and source version evidence; a keyless CVE-only endpoint is available and a separate action needs an agent key.  
  `cve` `vulnerabilities` `threat-intelligence` `security-research` `remote`
- **[FractalAI Agent Passport](https://www.npmjs.com/package/@fractalai/agent-passport-mcp)** `Official` `TypeScript` — Verifies ML-DSA-65 (FIPS 204) signed agent receipts offline and exposes pay-per-call x402 tools (USDC on Base) that return post-quantum signed receipts.  
  `post-quantum` `ml-dsa` `x402` `identity` `receipts`
- **[gatehouse-issuer](https://github.com/nickgeorgeseo/gatehouse-issuer)** `Python` — Self-hosted OAuth token issuer for MCP servers and AI agents: agents trade the user's token (RFC 8693) for a 5-minute ES256 token bound to one MCP server, which the server checks offline against the issuer's JWKS.  
  `oauth` `jwt` `token-exchange` `security` `python`
- **[GridZen Verification](https://github.com/immurray/gridzen-developer-kit/blob/main/llms-install.md)** `Official` `Python` — Research and synthetic MCP tools for planning identity-verification coverage and exercising sandbox decision results, not live identity verification. ([source](https://github.com/immurray/gridzen-developer-kit))  
  `identity-verification` `kyc` `mcp` `sandbox`
- **[grounded-screen](https://github.com/argus-forge/grounded-screen)** `Python` — Two paid tools, Grounded Extract at 0.005 USDC per call and Grounded Screen at 0.003 USDC per call, paid per call over x402.  
  `security` `x402`
- **[HANRIA Mandate Check](https://hanria.ai)** `Official` `JavaScript` — Free, advisory pre-action check: check_action returns permit, deny or escalate for a proposed agent action against a mandate, with the governing clause and an Ed25519-signed receipt, and validate_mandate checks a mandate for errors.  
  `mandates` `authorization` `agent-safety` `receipts` `remote`
- **[ichi-mcp](https://github.com/bernik-bot/ichi-mcp)** `Python` — Read the free public ICHI Internet Cyber Health Index: current threat band and score, recent critical-advisory alerts, and source feed health.  
  `threat-intelligence` `cybersecurity` `osint` `monitoring`
- **[INAM Protocol](https://github.com/inamprotocol/inam-protocol/tree/main/mcp)** `Official` `TypeScript` — Look up an AI agent's reputation built only from work both parties signed, and check its x402 payTo wallet before paying it; draft and countersign Execution Receipts. ([source](https://github.com/inamprotocol/inam-protocol))  
  `reputation` `x402` `receipts` `identity` `remote`
- **[iotaudit](https://github.com/emirmrkaljevic/iotaudit)** `Python` — Local CLI and MCP server that audits IoT and smart-home devices on your own LAN: destinations, encryption, public DNS, DNS-over-TLS and DNS-over-HTTPS.  
  `security` `iot` `privacy` `dns`
- **[IPGeolocation.io MCP Server](https://ipgeolocation.io/integrations/ipgeolocation-io-mcp)** `Official` `TypeScript` — Look up IP geolocation, company information, ASN and network data, and security signals (VPN, proxy, Tor, bot, hosting and spam), or use tools for abuse contacts, time zones, astronomy, currency data and user-agent parsing. ([source](https://github.com/IPGeolocation/ipgeolocation-io-mcp))  
  `ip-geolocation` `asn` `ip-security` `network-intelligence` `osint`
- **[Iris](https://iriscan.app/mcp)** `Official` `Rust` — Hosted on-chain investigations: wallet analysis, fund tracing through mixers, exchanges and instant swaps, and Solana token insiders, on Solana, EVM chains, Bitcoin and Tron. API key (10 free calls a day) or x402 per call.  
  `blockchain` `crypto-forensics` `solana` `x402` `remote`
- **[Ironheights](https://github.com/Frank-Masciopinto/ironheights)** `Official` `TypeScript` — Read-only local server that scans an AI agent skill (any SKILL.md folder or ClawHub reference) before install with static rules, returning a fail-closed allow/blocked decision, A-F grade, file/line findings and drift since approval.  
  `security` `agent-skills` `supply-chain` `static-analysis` `local`
- **[ISMS Copilot](https://www.ismscopilot.com/mcp?ref=mcphq)** `Official` `TypeScript` — The compliance specialist your AI calls: ISO 27001, SOC 2, GDPR, NIS 2, DORA and more, as a hosted MCP server with OAuth sign-in (free plan available).  
  `compliance` `grc` `iso-27001` `soc-2` `remote`
- **[kosa8 Cloud MCP](https://docs.kosa8.com/guides/cloud-mcp/)** `Official` `Other` — Remote MCP server that runs agent code in sealed microVM sandboxes with host-enforced egress rules, secrets the sandbox never holds, snapshots, forks and a hash-chained audit log. ([source](https://github.com/kosa8ai/kosa8-claude-plugin))  
  `sandbox` `microvm` `code-execution` `zero-trust` `agents`
- **[Lodestar Stamp](https://lodestarstamp.com)** `Official` `TypeScript` — Agent trust layer: a dated receipt on a named entity. REST lookup plus MCP discovery card. We attest; we do not approve the booking.  
  `trust` `receipts` `agents` `security`
- **[MCP Shield x402](https://mcp-shield.psyverse.fun)** `JavaScript` — Security scanner for Streamable HTTP MCP servers and tool manifests detecting prompt-injection, hidden Unicode, SSRF risks, and missing annotations. ([source](https://github.com/gewenbo01-debug/mcp-shield-x402))  
  `mcp` `security` `audit` `prompt-injection` `remote`
- **[mcp-gatehouse](https://github.com/nickgeorgeseo/mcp-gatehouse)** `Python` — Python library that adds permission tiers, fail-closed human approval gates and a secret-redacting JSONL audit log to MCP servers built on the official SDK.  
  `security` `audit-log` `permissions` `human-in-the-loop` `python`
- **[mcp-guard](https://github.com/aidless/mcp-guard)** `Python` — Offline scanner and sha256 pinner for poisoned MCP tool descriptions, plus MCP config audit and a stdio MCP proxy.  
  `security` `mcp` `scanner` `prompt-injection`
- **[mcp-slim](https://github.com/SalyyS1/mcp-slim)** `Python` — Token optimizer and real-time secret firewall for Model Context Protocol traffic with pre-flight schema validation, Unicode smuggling shield, and SARIF audit export.  
  `security` `proxy` `firewall` `optimization`
- **[MexCheck](https://mexcheck.com/docs/mcp)** `Official` `Elixir` — Hosted MCP server that checks Mexican RFCs (SAT, including the 69/69-B lists), CFDI invoices, CURPs (RENAPO) and INE voter IDs against the official registries.  
  `mexico` `kyc` `sat` `curp` `remote`
- **[nophi.sh](https://nophi.sh/en/ai-agents)** `Official` `Python` — Hosted MCP server for nophi.sh: run phishing simulations and security awareness training for SMBs, read results and security scores, assign courses, and check email domains and headers. ([source](https://github.com/nophi-sh/nophish-mcp))  
  `phishing` `security-awareness` `email-security` `oauth` `remote`
- **[NPMScan](https://npmscan.com/docs/mcp)** `Official` `TypeScript` — Checks npm packages for malware, known vulnerabilities, typosquats, maintainer takeovers and risky install scripts, and audits lockfiles and SBOMs.  
  `npm` `supply-chain` `vulnerabilities` `malware` `remote`
- **[Odile Gate](https://odilelabs.com/gate)** `Official` `JavaScript` — API gateway for AI agents: a key per app, an allow-list of calls, a rate limit, a loop breaker, held approvals on risky writes and an audit log. Free for 3 apps and 10,000 calls a month; Pro $29 a month.  
  `api-gateway` `permissions` `audit` `approvals` `remote`
- **[OffSeq Threat Radar](https://radar.offseq.com/api-docs?tab=mcp)** `Official` `JavaScript` — Vulnerability intelligence for agents: CVE search with CISA KEV, EPSS and exploit status, SBOM and lockfile scans, patch-order ranking, IOC checks and monitored-host findings.  
  `vulnerability-intelligence` `cve` `sbom` `threat-intelligence`
- **[OmniForge Launch Audit MCP](https://github.com/zColdWater/mcp-launch-audit)** `Official` `JavaScript` — Read-only pre-deploy web security, Supabase RLS, SPF/DKIM/DMARC email DNS, RDAP domain, and llms.txt readiness MCP server.  
  `security` `dns` `dmarc` `supabase` `devtools`
- **[OpenBait Lookalike Domains](https://openbait.com/tools/typosquat-check)** `Official` `Go` — Hosted MCP server that lists lookalike domains of a brand's website and shows which resolve in DNS and what their front page shows.  
  `security` `domains` `typosquatting` `remote`
- **[Penetration Test Services MCP](https://penetrationtestservices.com/developers/)** `Official` `JavaScript` — Check HTTP security headers, search penetration testing guides, and request a penetration test. ([source](https://github.com/Excession-Labs/mcp-servers))  
  `penetration-testing` `security-headers` `security-audit` `remote`
- **[PentestCompare MCP](https://pentestcompare.com/developers/)** `Official` `JavaScript` — Search and read PentestCompare, filter penetration testing providers, and read provider profiles. ([source](https://github.com/Excession-Labs/mcp-servers))  
  `penetration-testing` `security-providers` `directory` `remote`
- **[priorart](https://github.com/KhomDev/priorart)** `Rust` — Local stdio MCP and CLI that searches audit reports and public write-ups for prior art and duplicate findings. Search and the MCP server read saved files only; priorart fetch is the one command that uses the network.  
  `security` `audit` `smart-contracts` `stdio`
- **[qURL](https://github.com/layervai/qurl-mcp)** `Official` `TypeScript` — Mint, resolve, audit, and rotate scope-limited expiring access links (qURLs) for AI agents.  
  `access-links` `expiring-links` `localhost-sharing` `security`
- **[realism-gate](https://github.com/KhomDev/realism-gate)** `Rust` — Local stdio MCP and CLI that statically checks Foundry, Solana, and Move (Sui/Aptos) exploit PoC tests and binds claims to evidence. Offline; never runs the PoC.  
  `security` `static-analysis` `smart-contracts` `foundry` `solana`
- **[SafeToCall](https://safetocall.xyz)** `Official` `Python` — Token and contract risk check for AI agents before a swap, approval or deposit: honeypot and rug-pull signals (simulated buy/sell, taxes, owner powers), recent proxy upgrades, queued timelock changes. Read-only. Not an audit. ([source](https://github.com/AvrahamAdvisory/safetocall-mcp))  
  `crypto` `security` `honeypot` `rug-pull` `remote`
- **[Scalekit MCP Server](https://github.com/scalekit-inc/scalekit-mcp-server)** `Official` `TypeScript` — Manage Scalekit organizations, users, SSO connections, and MCP OAuth from an official hosted server.  
  `auth` `identity` `oauth` `mcp`
- **[Scanify](https://scanify.to/developers/agents)** `Official` `JavaScript` — Checks a link before an AI agent opens it, and a sign-in or payment page before it types a password or pays, answering allow, review or block with the reasons. ([source](https://github.com/techkar1m/scanify-mcp))  
  `phishing` `url-scanner` `link-safety` `agent-safety` `remote`
- **[ScanMalware](https://mcp.scanmalware.com/)** `Official` `Python` — Submits URLs for analysis in isolated environments and searches the public scan archive by domain, IP, ASN, JARM or favicon hash, with AI classification of suspicious pages by scam type. ([source](https://github.com/scanmalware/mcp-server))  
  `phishing` `url-scanning` `threat-intelligence` `osint` `remote`
- **[Scavenger Security Labs](https://api.leanupjs.org/docs)** `Official` `Python` — Pay-per-call x402 v2 Base USDC security audit MCP server exposing 8 live checks ($0.01-$0.05): EVM/Solana rug & hook audits, wallet risk, URL safety, npm/PyPI supply-chain, MCP server, and domain DNS/RDAP/TLS audits.  
  `security` `web3` `solana` `evm` `x402`
- **[secuveri](https://app.secuveri.com/docs/mcp)** `Official` `Other` — Official hosted MCP server for secuveri identity and age verification: create verification links, read verification outcomes, build verification workflows, manage block and allow lists and run sanctions/PEP screenings.  
  `identity-verification` `kyc` `age-verification` `aml` `remote`
- **[Snyk MCP Server](https://github.com/snyk/studio-mcp)** `Official` `TypeScript` — Scan dependencies and code for vulnerabilities with Snyk.  
  `security` `vulnerabilities` `dependencies`
- **[Solana Pulse](https://github.com/Timothymycompc/solana-pulse-ai-agent-gateway)** `Official` `TypeScript` — Read-only pre-sign checks for Solana agents: dry-runs a transaction on mainnet, confirms it matches the requested transfer or swap, and rates token risk; 25 free calls per tool a day, then x402 in USDC.  
  `solana` `crypto` `security` `x402`
- **[Soloknuckle](https://github.com/z99wE/soloknuckle)** `TypeScript` — Local production-hygiene gate for AI coding agents: secret scanning, command firewall, mutation scoring and MCP verdicts.  
  `security` `guardrails` `hooks` `testing` `stdio`
- **[Sortance](https://sortance.com/docs/mcp)** `Official` `TypeScript` — Hosted MCP server that checks whether a signup email is real, disposable, role-based or risky and returns allow, review or block. ([source](https://github.com/wilsonbright/sortance-mcp))  
  `email-validation` `fraud-prevention` `signup` `remote`
- **[Sovereign Verify MCP](https://pjrpjr.github.io/sovereign-verify-mcp/)** `Official` `Python` — Zero-dependency pure Python stdlib MCP server exposing 14 offline compliance and FinOps verifiers (EU AI Act Annex IV, DORA RoI, NIS2, SEC 8-K, CRA SBOM, Datadog-to-MetricsQL). ([source](https://github.com/pjrpjr/sovereign-verify-mcp))  
  `compliance` `security` `audit` `sbom` `finops`
- **[SprutMonitor DLP](https://sprutmonitor.ru/mcp.html)** `Official` `Python` — Read-only SprutMonitor DLP Cloud MCP for risks, idle time, productivity, and employee monitoring. Runs locally. ([source](https://github.com/extralabs/sprutmonitor-mcp-server))  
  `dlp` `security` `monitoring` `employee-monitoring`
- **[Sunglasses](https://github.com/sunglasses-dev/sunglasses)** `Python` — Scans text and files locally for prompt injection, credential leaks and data exfiltration; runs as a CLI, a Python API or an MCP server (python -m sunglasses.mcp).  
  `security` `prompt-injection` `scanner` `python`
- **[Tanod](https://tanod.dev)** `Official` `Python` — Solidity contract scans, pre-transaction address risk checks, OFAC SDN address screening and MCP server/skill package scans for agents, plus web, DNS and chain reads. Free daily tier, then pay per call via x402 (USDC on Base).  
  `security` `smart-contracts` `x402` `web3` `remote`
- **[The Network Tools](https://thenetworktools.com/docs/mcp)** `Official` `TypeScript` — Hosted read-only MCP server for DNS records, MX routing, SPF/DMARC email security, HTTP security headers, and ICANN RDAP lookups.  
  `dns` `ssl` `dmarc` `security` `remote`
- **[Vault MCP Server](https://github.com/hashicorp/vault-mcp-server)** `Official` `Go` — Read secrets and manage HashiCorp Vault policies via MCP.  
  `secrets` `vault` `security`
- **[vibe-shield](https://github.com/avivgerz-hue/vibe-shield)** `TypeScript` — Static security scanner with 92 rules for AI-generated codebases, covering secrets, authentication, injection, Supabase and database misconfiguration, and agent skill or MCP config poisoning, exposed through an MCP subcommand.  
  `security` `static-analysis` `secrets` `supabase` `ai-generated-code`
- **[Vulnerability Exposure](https://github.com/MRFrazer25/Vulnerability-Exposure-MCP)** `Python` — Checks public IPs, domains, CVE IDs and software versions for confirmed vulnerabilities using NVD version ranges, CISA KEV, EPSS, distro backports and Shodan, with all API keys optional.  
  `vulnerabilities` `cve` `threat-intelligence` `osint` `nvd`
- **[Vulnify](https://docs.vulnify.io/mcp/)** `Official` `TypeScript` — MCP server that checks an agent action and returns ALLOW, REVIEW or BLOCK before it runs; hosted with OAuth or local stdio. ([source](https://github.com/vulnify/vulnify-mcp))  
  `authorization` `guardrails` `audit` `oauth`
- **[web-intel-cli](https://github.com/tuonili/web-intel-cli)** `Official` `Python` — Zero-dependency pure-Python MCP server and CLI for website tech stack, security headers, DoH DNS (SPF/DMARC), RDAP/WHOIS, sitemaps, RSS feeds, and llms.txt audits.  
  `web-intel` `security-headers` `dns` `rdap` `llms-txt`
- **[Wiz MCP Server](https://www.wiz.io/blog/introducing-mcp-server-for-wiz)** `Official` `TypeScript` — Cloud security posture management and risk insights from Wiz.  
  `cloud-security` `cspm` `risk`
- **[Xainvault](https://xainvault.com/docs/connect-agents)** `Official` `TypeScript` — Serves AI agent skills that were scanned, checked against company policy and approved by a person, so Claude, ChatGPT, Cursor and VS Code only load approved versions. ([source](https://github.com/xainvault/xainvault-mcp))  
  `skills` `governance` `approval` `agents`
