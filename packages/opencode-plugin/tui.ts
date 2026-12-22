import contract from "./rpc.ts";

type Warning = { sessionID: string; message: string };
type TuiContext = {
  client: {
    rpc: (definition: typeof contract) => {
      events: {
        on: (
          name: "warning",
          callback: (event: { data: Warning }) => void,
        ) => () => void;
      };
    };
  };
  ui: {
    toast: {
      show: (
        options: Warning & {
          title: string;
          variant: "warning";
          duration: number;
        },
      ) => void;
    };
  };
};

export default {
  id: "mempalace-memory-tui",
  /** Show the server plugin's warnings; returns the unsubscribe cleanup. */
  setup(context: TuiContext) {
    return context.client.rpc(contract).events.on("warning", ({ data }) => {
      context.ui.toast.show({
        ...data,
        title: "MemPalace",
        variant: "warning",
        duration: 10000,
      });
    });
  },
};
