import { defineConfig } from "vitest/config";
import { cloudflareTest } from "@cloudflare/vitest-plugin";

export default defineConfig({
  plugins: [
    cloudflareTest({
      wrangler: { configPath: "./wrangler.jsonc" },
      remoteBindings: false, // los tests simulan AI y Vectorize: sin esto piden sesión de Cloudflare, y en GitHub no la hay
      miniflare: { bindings: { HUB_HMAC_SECRET: "secreto-de-prueba", DUENO_TELEGRAM_ID: "100000001" } },
    }),
  ],
  // En una máquina cargada, los que levantan el Worker pasan de los 5 s por defecto.
  test: { testTimeout: 20_000 },
});
