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

function getAppVersion(): string {
  const pkgPath = path.resolve(process.cwd(), "package.json");
  if (!fs.existsSync(pkgPath)) {
    return "1.4.0";
  }
  try {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8")) as {
      version?: string;
    };
    return pkg.version ?? "1.4.0";
  } catch {
    return "1.4.0";
  }
}

function getPiggyVersion(): string {
  const pkgPath = path.resolve(process.cwd(), "package.json");
  if (!fs.existsSync(pkgPath)) {
    return "2.0.0";
  }
  try {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8")) as {
      piggyVersion?: string;
    };
    return pkg.piggyVersion ?? "2.0.0";
  } catch {
    return "2.0.0";
  }
}

export default defineConfig({
  plugins: [react()],
  define: {
    __APP_VERSION__: JSON.stringify(getAppVersion()),
    __PIGGY_VERSION__: JSON.stringify(getPiggyVersion()),
    __AVAILABLE_SCREENSHOTS__: JSON.stringify(getAvailableScreenshots()),
  },
  build: {
    outDir: "dist",
    sourcemap: false,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        piggy: path.resolve(__dirname, "piggy/index.html"),
      },
    },
  },
});
