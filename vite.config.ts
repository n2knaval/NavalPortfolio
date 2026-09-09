import { createLogger, defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

const isReplit = process.env.REPL_ID !== undefined;

// Tailwind v3 emits utility declarations without source-file info, which makes
// Vite's CSS URL-rewrite plugin print a one-time "did not pass the `from`
// option" warning. It's harmless (Tailwind utilities contain no url() assets),
// so filter just that line to keep the dev output clean.
const logger = createLogger();
const origWarnOnce = logger.warnOnce.bind(logger);
logger.warnOnce = (msg, options) => {
  if (msg.includes("did not pass the `from` option")) return;
  origWarnOnce(msg, options);
};

export default defineConfig({
  customLogger: logger,
  plugins: [
    react(),
    // Replit-only dev tooling; loaded solely on Replit so local dev stays clean.
    ...(process.env.NODE_ENV !== "production" && isReplit
      ? [
          await import("@replit/vite-plugin-runtime-error-modal").then((m) =>
            m.default(),
          ),
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer(),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
