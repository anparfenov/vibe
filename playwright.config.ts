import { defineConfig } from "@playwright/test";

const sites = [
  { name: "preact", port: 4173 },
  { name: "vue", port: 4174 },
];

export default defineConfig({
  testDir: "./tests",
  use: { channel: process.env.PLAYWRIGHT_CHANNEL },
  projects: sites.map(({ name, port }) => ({
    name,
    use: { baseURL: `http://127.0.0.1:${port}` },
    testIgnore: name === "vue" ? /window\.spec\.ts/ : undefined,
  })),
  webServer: sites.map(({ name, port }) => ({
    command: `pnpm -C packages/my-site-${name} preview --host 127.0.0.1 --port ${port} --strictPort`,
    url: `http://127.0.0.1:${port}`,
  })),
});
