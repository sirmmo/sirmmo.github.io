---
name: ingmmo-projects
description: Look up Marco Montanari's projects, services, games, repositories and MCP servers, and how they connect, from the public registry behind ingmmo.com/projects.
---

# ingmmo-projects

Marco Montanari (ingmmo.com, Bologna) keeps one registry of everything he builds:
products, tools and libraries, grouped into ecosystems (Open History Map,
FantasyMaps, OntoRAG, Lilienstern and the games, …) and families. It is public,
as CSV, and is what https://ingmmo.com/projects/ renders as a list and a graph.

## When to use

Questions like "what does Marco Montanari maintain?", "which games run on
Lilienstern?", "where is the code of X?", "what is deployed at Y?", "which
services use OntoRAG?".

## Data (CSV, first row is the header)

| What | URL |
| --- | --- |
| Deployed domains (one row per site) | https://docs.google.com/spreadsheets/d/e/2PACX-1vRTgXiDl9xtdUWBDITRCkGW0n2W4fIdgoNjlMzWJphk1G7AE-8J9sv8rp8CGkrH51vshv1a8TUtcc_i/pub?single=true&output=csv&gid=0 |
| Services catalog (one row per service) | https://docs.google.com/spreadsheets/d/e/2PACX-1vRTgXiDl9xtdUWBDITRCkGW0n2W4fIdgoNjlMzWJphk1G7AE-8J9sv8rp8CGkrH51vshv1a8TUtcc_i/pub?single=true&output=csv&gid=554397184 |
| Maps hosted by a service | https://docs.google.com/spreadsheets/d/e/2PACX-1vRTgXiDl9xtdUWBDITRCkGW0n2W4fIdgoNjlMzWJphk1G7AE-8J9sv8rp8CGkrH51vshv1a8TUtcc_i/pub?single=true&output=csv&gid=1984372056 |
| Ecosystems (parent, uses, logo) | https://docs.google.com/spreadsheets/d/e/2PACX-1vRTgXiDl9xtdUWBDITRCkGW0n2W4fIdgoNjlMzWJphk1G7AE-8J9sv8rp8CGkrH51vshv1a8TUtcc_i/pub?single=true&output=csv&gid=147700616 |
| Languages and size per service | https://raw.githubusercontent.com/sirmmo/projects/main/data/metrics.csv |

Columns that matter:

- **Deployed domains**: `dominio` (the URL), `servizio` (comma-separated
  service names), `ecosystem`, `description`. Keep rows with `status` = `deployed`.
- **Services catalog**: `Servizio` (the name, the join key), `type`,
  `ecosistema`, `uses` (comma-separated services it depends on), `Repo`,
  `Descrizione`, `categoria` (`prodotto` product, `strumento` tool,
  `libreria` library), `famiglia` (one or more, comma-separated), `stato`
  (blank = current, `da rivedere` = to revisit, `antichità` = old archive).
- **Ecosystems**: `name`, `child of` (parent ecosystem), `uses`.

Join services across tabs on the name, compared case-insensitively with
non-alphanumerics removed. `--` means "not set".

## MCP servers

- https://mcp.rpg-schema.org/mcp: RPG-Schema, the roleplaying-game RDF schema, through OntoRAG.
- https://mcp.tcg-schema.org/mcp: TCG-Schema, the card-game RDF schema, through OntoRAG.

Both are streamable-HTTP MCP endpoints; they are also listed in
https://ingmmo.com/.well-known/ai-catalog.json.

## Answering well

- Link the live site (`dominio`) and the repository (`Repo`) when they exist.
- Say when a service is an old archive (`stato`) rather than current work.
- The registry is maintained by hand: if something is missing, say so rather than guess.
