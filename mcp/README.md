# shadcn-hub-mcp

Zero-dependency Model Context Protocol (MCP) server for **[shadcn-hub](https://wangtester.github.io/shadcn-hub/)**.

Lets AI coding agents (**Cursor**, **Claude Code**, **Windsurf**, **Antigravity**) search **3,064+ live components across 51 shadcn ecosystem libraries** and generate ready-to-execute implementation prompts & `UI-SPEC.md` blueprints right inside your IDE.

## Quick Setup

### Cursor / Windsurf (`mcp.json`)

```json
{
  "mcpServers": {
    "shadcn-hub": {
      "command": "npx",
      "args": ["-y", "shadcn-hub-mcp"]
    }
  }
}
```

### Local Repo (before publishing to npm)

```json
{
  "mcpServers": {
    "shadcn-hub": {
      "command": "node",
      "args": ["/path/to/shadcn-hub/mcp/bin/shadcn-hub-mcp.mjs"]
    }
  }
}
```

### Claude Code

```bash
claude mcp add shadcn-hub -- npx -y shadcn-hub-mcp
```

## Available Tools

| Tool | Description |
| :--- | :--- |
| `search_components` | Search 3,064+ components by keyword, `category` (`component`/`block`/`template`), `siteId`, or `aiOnly: true`. |
| `list_libraries` | List all 51 indexed shadcn ecosystem libraries with counts and URLs. |
| `get_component_prompt` | Generate a structured React + Tailwind v4 + shadcn/ui implementation prompt for a component with an optional design style (`linear`, `geist`, `apple`, `perplexity`, etc.). |
| `generate_ui_spec` | Combine multiple component IDs + a design style into a complete `UI-SPEC.md` + shareable live preview URL. |

## Environment Variables

- `SHADCN_HUB_INDEX_URL`: Override the remote `registry-index.json` endpoint (default: `https://wangtester.github.io/shadcn-hub/registry-index.json`).
- `SHADCN_HUB_FORCE_REMOTE=1`: Force fetching remote JSON even when running inside a local clone.
