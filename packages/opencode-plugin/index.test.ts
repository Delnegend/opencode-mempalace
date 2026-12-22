import { expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import plugin from "./index.ts";

test("exports the MemPalace plugin", () => {
  expect(plugin.id).toBe("mempalace-memory");
  expect(typeof plugin.setup).toBe("function");
});

test("warns, without blocking, when the server is unreachable", async () => {
  const dir = mkdtempSync(join(tmpdir(), "mempalace-"));
  mkdirSync(join(dir, "opencode"));
  writeFileSync(
    join(dir, "opencode/opencode.json"),
    JSON.stringify({
      mcp: {
        servers: {
          mempalace: {
            url: "http://127.0.0.1:9/mcp",
            headers: { "X-MemPalace-Wing": "coding" },
          },
        },
      },
    }),
  );
  const saved = {
    XDG_CONFIG_HOME: process.env.XDG_CONFIG_HOME,
    MEMPALACE_MCP_HTTP_TOKEN: process.env.MEMPALACE_MCP_HTTP_TOKEN,
  };
  process.env.XDG_CONFIG_HOME = dir;
  process.env.MEMPALACE_MCP_HTTP_TOKEN = "test-token";

  const hooks: Record<string, (event: any) => unknown> = {};
  const warnings: { sessionID: string; message: string }[] = [];
  try {
    await plugin.setup({
      rpc: {
        register: async () => ({
          events: {
            emit: async (_name, data) => {
              warnings.push(data);
            },
          },
        }),
      },
      session: {
        hook: async (name, callback) => {
          hooks[name] = callback;
        },
      },
    });
    await hooks.prompt!({ sessionID: "s1" });
    const event = { sessionID: "s1", system: [] as { text: string }[] };
    await hooks.context!(event);

    expect(warnings).toEqual([
      {
        sessionID: "s1",
        message:
          "Recall failed (connection or response error) for http://127.0.0.1:9/mcp. Continuing without memories.",
      },
    ]);
    expect(event.system[0]!.text).toContain("Recall failed");
  } finally {
    for (const [key, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
    rmSync(dir, { recursive: true });
  }
});
