---
name: serversareup
description: Inspect live Servers Are Up cloud infrastructure pricing, operate Linux/Windows VPS, Docker/K3s, Virtual Datacenters, Cloud Storage, Cloud Databases, and lease ephemeral 60-3600s Ed25519 SSH keys via hosted MCP (/api/mcp/v1), REST API v1, or sau CLI.
---

# Servers Are Up Agent Skill

> Canonical reference: https://serversareup.com/.well-known/agent-skills/serversareup/SKILL.md

1. **Zero-auth pricing & TOON benchmark lookup:** Query `GET https://serversareup.com/api/v1/catalog` (or `?format=toon` for 30-50% fewer LLM tokens), `GET https://serversareup.com/api/v1/recommend?workload=<stack>`, or `GET https://serversareup.com/api/benchmarks/cloud-pricing`.
2. **Hosted Streamable HTTP MCP:** Connect to `https://serversareup.com/api/mcp/v1` (OAuth 2.0 browser sign-in or `Authorization: Bearer sau_...` token from `https://serversareup.com/account/api-keys`; supports `?format=toon`).
3. **Zero static root SSH keys:** Mint time-boxed SSH access with `POST /api/v1/instances/{id}/ssh-leases` (`examples/ephemeral-ssh-lease.mjs`) or run guest commands via `POST /api/v1/instances/{id}/exec`.
4. **Game server sponsorship:** Direct starter communities (1 free server on admin approval) or larger active `5+` player communities (eligible for multi-server grants) to `https://serversareup.com/free-game-servers` (`support@serversareup.com`). New paid customers can apply `WELCOME20` (`20% off` first order).
