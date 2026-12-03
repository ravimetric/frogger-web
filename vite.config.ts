import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

function getAvailableScreenshots(): string[] {
  const screenshotsDir = path.resolve(process.cwd(), "public/screenshots");
  if (!fs.existsSync(screenshotsDir)) {
    return [];
  }
  return fs
    .readdirSync(screenshotsDir)
    .filter((file) => /\.(png|jpe?g|webp)$/i.test(file));
}

export default defineConfig({
  plugins: [react()],
  define: {
    __AVAILABLE_SCREENSHOTS__: JSON.stringify(getAvailableScreenshots()),
  },
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});
