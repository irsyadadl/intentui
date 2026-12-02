import { fileURLToPath } from "node:url"
import { defineConfig } from "vitest/config"

export default defineConfig({
  resolve: {
    alias: [
      { find: /^@\/test\//, replacement: fileURLToPath(new URL("./tests/", import.meta.url)) },
      { find: "@/", replacement: fileURLToPath(new URL("./src/", import.meta.url)) },
    ],
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    include: ["tests/**/*.test.tsx"],
    restoreMocks: true,
    maxWorkers: 4,
  },
})
