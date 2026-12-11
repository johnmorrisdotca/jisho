import { defineConfig } from "vitest/config";

// The size check bundles every entry point the way a reader's bundler would, and `./words` reaches every piece of the dictionary, so it
// takes several seconds where the others take a fraction of one.
//
// `pnpm test:coverage` measures shipped code in src/. The floor is the measurement from 2026-12-12 rounded down
// (99.74% statements, 93.69% branches, 99.65% functions and 100% lines). The floor may only rise.
export default defineConfig({
  test: {
    testTimeout: 180_000,
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.test.*", "src/**/*.fixture.ts", "src/data/**", "src/**/*.d.ts", "src/version.ts"],
      reporter: ["text-summary", "text"],
      thresholds: { statements: 99, branches: 93, functions: 99, lines: 100 },
    },
  },
});
