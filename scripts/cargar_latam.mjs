#!/usr/bin/env node
// Carga corpus/datos/latam_*.csv en las tablas latam_tags y latam_problemas de D1.
//   node scripts/cargar_latam.mjs   (genera corpus/_chunks/latam.sql y lo ejecuta en D1 remoto)
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const raiz = fileURLToPath(new URL("..", import.meta.url));
const csv = (f) => readFileSync(`${raiz}corpus/datos/${f}`, "utf8").trim().split(/\r?\n/).slice(1).map((l) => l.split(","));
const q = (s) => `'${String(s).replaceAll("'", "''")}'`;

const sql = ["DELETE FROM latam_tags;", "DELETE FROM latam_problemas;"];
for (const [numero, general, especifico] of csv("latam_tags.csv")) {
  if (general) sql.push(`INSERT INTO latam_tags VALUES (${numero}, 'general', ${q(general)});`);
  if (especifico) sql.push(`INSERT INTO latam_tags VALUES (${numero}, 'especifico', ${q(especifico)});`);
}
for (const r of csv("latam_problemas_2017_2024.csv")) {
  const [anio, competencia, problema, equipos, resueltos, intentos, pctRes, pctExito, tg = "", te = ""] = r;
  sql.push(
    `INSERT INTO latam_problemas (anio, competencia, problema, equipos, resueltos, intentos, pct_resueltos, pct_exito, tags_general, tags_especifico)
     VALUES (${anio}, ${q(competencia)}, ${q(problema)}, ${equipos}, ${resueltos}, ${intentos}, ${pctRes}, ${pctExito}, ${q(tg)}, ${q(te)});`,
  );
}
const archivo = `${raiz}corpus/_chunks/latam.sql`;
mkdirSync(`${raiz}corpus/_chunks`, { recursive: true });
writeFileSync(archivo, sql.join("\n") + "\n");
const wrangler = fileURLToPath(new URL("../node_modules/wrangler/bin/wrangler.js", import.meta.url));
execFileSync(process.execPath, [wrangler, "d1", "execute", "pacha-rag", "--remote", "--file", archivo, "-y"], { stdio: "inherit" });
