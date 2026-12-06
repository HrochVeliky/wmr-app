// Postaví datové balíčky z packs/<pack>/{pack.json,armies/*.json,regiments.json,items.json}.
//   node scripts/build.ts                  přegeneruje src/bundled.generated.ts (balíček přibalený v appce)
//   node scripts/build.ts --check          selže, když je generovaný soubor zastaralý (pro CI)
//   node scripts/build.ts --publish <dir>  navíc zapíše <dir>/index.json a <dir>/packs/*.json (pro hosting)
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { ArmyDefinition, DataPack, ItemsDefinition, PackIndex, PackSource, RegimentsDefinition } from "../src/types.ts";
import { mergePack } from "../src/merge.ts";
import { PACK_SCHEMA, validatePack } from "../src/validate.ts";

/** Balíček přibalený v aplikaci (funguje offline od první minuty). */
const BUNDLED_PACK_ID = "wmr-official";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const packsDir = join(root, "packs");
const outFile = join(root, "src", "bundled.generated.ts");

const errors: string[] = [];
const readJson = <T>(p: string): T => JSON.parse(readFileSync(p, "utf8")) as T;

// 1) načíst zdroje
const sources = readdirSync(packsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => {
    const dir = join(packsDir, d.name);
    const source = readJson<PackSource>(join(dir, "pack.json"));
    const armiesDir = join(dir, "armies");
    const armies = existsSync(armiesDir)
      ? readdirSync(armiesDir)
          .filter((f) => f.endsWith(".json"))
          .sort()
          .map((f) => readJson<ArmyDefinition>(join(armiesDir, f)))
      : [];
    const regFile = join(dir, "regiments.json");
    const regiments = existsSync(regFile) ? readJson<RegimentsDefinition>(regFile) : undefined;
    const itemsFile = join(dir, "items.json");
    const items = existsSync(itemsFile) ? readJson<ItemsDefinition>(itemsFile) : undefined;
    return { source, armies, regiments, items };
  })
  .sort((a, b) => a.source.id.localeCompare(b.source.id));

// 2) sestavit (extends jen o jednu úroveň) a zkontrolovat
const built = new Map<string, DataPack>();
for (const { source, armies, regiments, items } of sources) {
  if (source.schema > PACK_SCHEMA) errors.push(`${source.id}: schema ${source.schema} is newer than supported ${PACK_SCHEMA}`);
  let base: DataPack | undefined;
  if (source.extends) {
    const baseSrc = sources.find((s) => s.source.id === source.extends);
    if (!baseSrc) errors.push(`${source.id}: extends unknown pack ${source.extends}`);
    else if (baseSrc.source.extends) errors.push(`${source.id}: extends chains are not supported`);
    else base = mergePack(baseSrc.source, baseSrc.armies, undefined, baseSrc.regiments, baseSrc.items);
  }
  built.set(source.id, mergePack(source, armies, base, regiments, items));
}
for (const p of built.values()) for (const m of validatePack(p)) errors.push(`${p.id}: ${m}`);

const bundled = built.get(BUNDLED_PACK_ID);
if (!bundled) errors.push(`bundled pack ${BUNDLED_PACK_ID} not found`);

if (errors.length || !bundled) {
  console.error("Data validation failed:\n" + errors.map((e) => "  - " + e).join("\n"));
  process.exit(1);
}

// 3) přibalený balíček → src/bundled.generated.ts
const content =
  `// AUTOGENEROVÁNO skriptem scripts/build.ts z packs/${BUNDLED_PACK_ID} – needitovat ručně.\n` +
  `import type { DataPack } from "./types.ts";\n\n` +
  `export const BUNDLED_PACK: DataPack = ${JSON.stringify(bundled, null, 2)};\n`;

if (process.argv.includes("--check")) {
  const current = existsSync(outFile) ? readFileSync(outFile, "utf8") : "";
  if (current !== content) {
    console.error("src/bundled.generated.ts is out of date. Run: pnpm data:build");
    process.exit(1);
  }
  console.log(`Data OK (${built.size} packs, generated file up to date).`);
} else {
  writeFileSync(outFile, content);
  console.log(`Generated ${outFile}.`);
}

// 4) publikace: index.json + soubory balíčků (hash je z přesných bajtů souboru)
const pubIdx = process.argv.indexOf("--publish");
if (pubIdx !== -1) {
  const dir = resolve(process.argv[pubIdx + 1] ?? "");
  if (!process.argv[pubIdx + 1]) {
    console.error("--publish needs an output directory");
    process.exit(1);
  }
  mkdirSync(join(dir, "packs"), { recursive: true });
  const index: PackIndex = { schema: PACK_SCHEMA, generatedAt: new Date().toISOString(), packs: [] };
  for (const p of built.values()) {
    const text = JSON.stringify(p);
    const file = `packs/${p.id}-${p.version}.json`;
    writeFileSync(join(dir, file), text);
    index.packs.push({
      id: p.id,
      name: p.name,
      channel: p.channel,
      version: p.version,
      schema: p.schema,
      url: file,
      sha256: createHash("sha256").update(text, "utf8").digest("hex"),
      bytes: Buffer.byteLength(text, "utf8"),
      armies: p.armies.map((a) => a.id),
    });
  }
  writeFileSync(join(dir, "index.json"), JSON.stringify(index, null, 2));
  console.log(`Published ${index.packs.length} packs to ${dir}`);
}
