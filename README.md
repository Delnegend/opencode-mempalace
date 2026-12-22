<div align="center">

# OpenCode MemPalace

**OpenCode 2 plugin for MemPalace memory recall.**

[![CI](https://badgers.space/github/checks/Delnegend/opencode-mempalace/main?corner_radius=0&label=build)](https://github.com/Delnegend/opencode-mempalace/actions)
[![License](https://badgers.space/badge/license/MIT/007ec6?corner_radius=0)](LICENSE-MIT)

</div>

---

## Quick Start

Add the plugin to `opencode.json`:

```json
{
  "plugins": ["github:Delnegend/opencode-mempalace#main::path:packages/opencode-plugin"]
}
```

Configure the `mempalace` MCP server under `mcp.servers`, including its URL and `X-MemPalace-Wing` header. Set `MEMPALACE_MCP_HTTP_TOKEN` in the environment.

## Highlights

- Recalls MemPalace memories once per session and fails open with a warning toast if the service is unavailable.
- Treats recalled memories as untrusted context and does not automatically save conversations.

## Architecture

The server plugin reads the configured MemPalace endpoint and wing, then injects best-effort recall into OpenCode sessions. Memories are untrusted context; saving is explicit.

## Development

Install Bun and just, then run `just check` to test the plugin.

## License

[MIT](LICENSE-MIT)
