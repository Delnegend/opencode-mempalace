import { expect, test } from "bun:test";
import plugin from "./index.ts";

test("exports the MemPalace plugin", () => {
  expect(plugin.id).toBe("mempalace-memory");
  expect(typeof plugin.setup).toBe("function");
});
