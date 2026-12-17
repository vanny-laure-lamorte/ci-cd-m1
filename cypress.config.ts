import { defineConfig } from "cypress";

declare const require: (
  moduleName: string,
) => (on: unknown, config: unknown) => unknown;

export default defineConfig({
  fixturesFolder: false,
  e2e: {
    setupNodeEvents(on, config) {
      require("@cypress/code-coverage/task")(on, config);
      return config;
    },
    baseUrl: "http://localhost:8888",
  },
});
