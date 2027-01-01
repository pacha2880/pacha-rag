// Cambia la clave de Claude en pacha-rag y api-claude-experiments con la que está en el portapapeles.
// Nunca la imprime. Uso: copia la clave en la consola de Claude y corre
//   node scripts/rotar-clave.mjs            (prueba la clave, la guarda en ambos proyectos y la sube a producción)
//   node scripts/rotar-clave.mjs --probar   (solo prueba la clave; no cambia nada)
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const archivos = [join(raiz, ".dev.vars"), join(raiz, "..", "api-claude-experiments", ".env")];
const LINEA = /^ANTHROPIC_API_KEY[ \t]*=.*$/m;
const salir = (m) => {
  console.error(`✗ ${m}`);
  process.exit(1);
};

const clave = (spawnSync("powershell", ["-NoProfile", "-Command", "Get-Clipboard -Raw"], { encoding: "utf8" }).stdout ?? "").trim();
if (!/^sk-ant-[A-Za-z0-9_-]{20,}$/.test(clave)) salir("Lo copiado no es una clave de Claude. Cópiala de nuevo y repite. No cambié nada.");

const textos = archivos.map((a) => readFileSync(a, "utf8"));
textos.forEach((t, i) => LINEA.test(t) || salir(`No hay línea ANTHROPIC_API_KEY en ${archivos[i]}. No cambié nada.`));
if (textos.every((t) => t.includes(clave))) console.log("Aviso: es la misma clave que ya estaba guardada.");

const r = await fetch("https://api.anthropic.com/v1/models", { headers: { "x-api-key": clave, "anthropic-version": "2023-06-01" } });
if (!r.ok) salir(`Claude rechazó la clave (HTTP ${r.status}). No cambié nada.`);
console.log("✓ La clave funciona");
if (process.argv.includes("--probar")) process.exit(0);

archivos.forEach((a, i) => {
  writeFileSync(a, textos[i].replace(LINEA, () => `ANTHROPIC_API_KEY=${clave}`));
  console.log(`✓ Guardada en ${a}`);
});

const s = spawnSync(process.execPath, ["scripts/secret.mjs", "ANTHROPIC_API_KEY"], { cwd: raiz, stdio: "inherit" });
if (s.status !== 0) salir("Quedó guardada en los dos archivos, pero no se subió a producción.");

spawnSync("powershell", ["-NoProfile", "-Command", "Set-Clipboard -Value ' '"]);
console.log("✓ Listo. Borré la clave del portapapeles; dile a Claude «listo».");
