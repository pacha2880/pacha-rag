import { defineConfig } from "vitest/config";
import { cloudflareTest } from "@cloudflare/vitest-plugin";

export default defineConfig({
  plugins: [
    cloudflareTest({
      wrangler: { configPath: "./wrangler.jsonc" },
      miniflare: { bindings: { HUB_HMAC_SECRET: "secreto-de-prueba", DUENO_TELEGRAM_ID: "100000001" } },
    }),
  ],
});
