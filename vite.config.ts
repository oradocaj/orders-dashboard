import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import { msw } from "msw/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), msw()],
  test: { environment: "jsdom", setupFiles: "./src/setupTests.ts" },
});
