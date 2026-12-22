/**
 * Contract carrying warnings from the server plugin to the TUI plugin.
 * A plain object is all OpenCode needs, so no SDK dependency.
 */
export default {
  id: "mempalace",
  methods: {},
  events: {
    warning: {
      schema: {
        type: "object",
        properties: {
          sessionID: { type: "string" },
          message: { type: "string" },
        },
        required: ["sessionID", "message"],
        additionalProperties: false,
      },
    },
  },
} as const;
