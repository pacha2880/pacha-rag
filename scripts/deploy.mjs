#!/usr/bin/env node
// Deploy con el commit actual en VERSION_COMMIT (queda en la versión de cada consulta).
//   npm run deploy
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

let commit = "sin-commit";
try {
  commit = execFileSync("git", ["rev-parse", "--short", "HEAD"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  const sucio = execFileSync("git", ["status", "--porcelain", "--", "src", "wrangler.jsonc"], { encoding: "utf8" }).trim();
  if (sucio) commit += "-sucio"; // hay cambios en src/ sin commitear
} catch {}
const wrangler = fileURLToPath(new URL("../node_modules/wrangler/bin/wrangler.js", import.meta.url));
console.log(`deploy con VERSION_COMMIT=${commit}`);
execFileSync(process.execPath, [wrangler, "deploy", "--var", `VERSION_COMMIT:${commit}`], { stdio: "inherit" });
