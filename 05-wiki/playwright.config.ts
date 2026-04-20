import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  use: {
    baseURL: "http://127.0.0.1:4173",
    headless: true,
  },
  webServer: {
    command:
      "DOCS_SHARED_PASSWORD='qqq' DOCS_SESSION_SECRET=secret DOCS_AUTH_VERSION=v1 PORT=4173 pnpm preview",
    port: 4173,
    reuseExistingServer: false,
  },
});
