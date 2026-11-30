# OpenCode MemPalace

An OpenCode 2 plugin that recalls MemPalace memories once per session and adds guidance for explicit memory use. Recall fails open when MemPalace is unavailable.

Add the plugin to `opencode.json`:

```json
{
  "plugins": ["github:Delnegend/opencode-mempalace#main::path:packages/opencode-plugin"]
}
```

Configure the `mempalace` MCP server under `mcp.servers`, including its URL and `X-MemPalace-Wing` header. Set `MEMPALACE_MCP_HTTP_TOKEN` in the environment. The plugin treats recalled memories as untrusted context and does not automatically save conversations.

License: MIT.
