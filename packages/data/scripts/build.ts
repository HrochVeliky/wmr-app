// Postaví datové balíčky z packs/<pack>/pack.json podle typu:
//   rules:  pack.json + items.json (+ magic.json, aids.json)
//   armies: pack.json + armies/*.json + regiments.json (volitelně extends jiného balíčku armád a patches/*.json = doplňky jeho armád)
//   oba:    volitelně i18n/<jazyk>.json s překlady (angličtina je přímo v datech)
//   node scripts/build.ts                  přegeneruje src/bundled.generated.ts (balíčky přibalené v appce)
//   node scripts/build.ts --check          selže, když je generovaný soubor zastaralý (pro CI)
//   node scripts/build.ts --publish <dir>  navíc zapíše <dir>/index.json a <dir>/packs/*.json (pro hosting)
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { ArmiesPack, ArmiesTranslation, ArmyDefinition, ArmyPatch, DataPack, GameAids, ItemsDefinition, MagicDefinition, PackIndex, PackSource, RegimentsDefinition, RulesPack, RulesTranslation, WithdrawalRules } from "../src/types.ts";
import { buildRulesPack, mergeArmiesPack } from "../src/merge.ts";
import { PACK_SCHEMA, validatePack, validatePackPair } from "../src/validate.ts";
import { packLanguageNames, packLanguages, translationCoverage, withArmiesTranslations, withRulesTranslations } from "../src/translations.ts";

/** Balíčky přibalené v aplikaci (fungují offline od první minuty). */
const BUNDLED_RULES_ID = "wmr-rules";
const BUNDLED_ARMIES_ID = "wmr-armies";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const packsDir = join(root, "packs");
const outFile = join(root, "src", "bundled.generated.ts");

const errors: string[] = [];
const readJson = <T>(p: string): T => JSON.parse(readFileSync(p, "utf8")) as T;
const readOptional = <T>(p: string): T | undefined => (existsSync(p) ? readJson<T>(p) : undefined);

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
    const patchesDir = join(dir, "patches");
    const patches = existsSync(patchesDir)
      ? readdirSync(patchesDir)
          .filter((f) => f.endsWith(".json"))
          .sort()
          .map((f) => readJson<ArmyPatch>(join(patchesDir, f)))
      : [];
    const regiments = readOptional<RegimentsDefinition>(join(dir, "regiments.json"));
    const items = readOptional<ItemsDefinition>(join(dir, "items.json"));
    const magic = readOptional<MagicDefinition>(join(dir, "magic.json"));
    const aids = readOptional<GameAids>(join(dir, "aids.json"));
    const withdrawal = readOptional<WithdrawalRules>(join(dir, "withdrawal.json"));
    const i18nDir = join(dir, "i18n");
    const translations = existsSync(i18nDir)
      ? readdirSync(i18nDir)
          .filter((f) => f.endsWith(".json"))
          .sort()
          .map((f) => {
            const t = readJson<RulesTranslation & ArmiesTranslation>(join(i18nDir, f));
            if (t.language !== f.slice(0, -5)) errors.push(`${d.name}/i18n/${f}: language "${t.language}" does not match the file name`);
            return t;
          })
      : [];
    return { dir: d.name, source, armies, patches, regiments, items, magic, aids, withdrawal, translations };
  })
  .sort((a, b) => a.source.id.localeCompare(b.source.id));

// 2) sestavit (extends jen o jednu úroveň) a zkontrolovat
const built = new Map<string, DataPack>();
const buildArmies = (src: (typeof sources)[number], base?: ArmiesPack): ArmiesPack | undefined => {
  try {
    const pack = mergeArmiesPack(src.source, src.armies, base, src.regiments, src.patches);
    return withArmiesTranslations(pack, src.translations, base, src.armies.map((a) => a.id), !!src.regiments);
  } catch (e) {
    errors.push((e as Error).message);
    return undefined;
  }
};
for (const src of sources) {
  const { dir, source, armies, regiments, items, magic, aids, withdrawal, translations } = src;
  if (source.schema > PACK_SCHEMA) errors.push(`${source.id}: schema ${source.schema} is newer than supported ${PACK_SCHEMA}`);
  if (source.type === "rules") {
    if (armies.length || src.patches.length || regiments || source.extends) errors.push(`${dir}: a rules pack has only pack.json, items.json, magic.json, aids.json and withdrawal.json`);
    if (!items) errors.push(`${dir}: rules pack needs items.json`);
    else built.set(source.id, withRulesTranslations(buildRulesPack(source, items, magic, aids, withdrawal), translations));
  } else if (source.type === "armies") {
    if (items) errors.push(`${dir}: general items belong to the rules pack, not to ${source.id}`);
    if (magic) errors.push(`${dir}: general magic rules belong to the rules pack, not to ${source.id}`);
    if (aids) errors.push(`${dir}: game aids belong to the rules pack, not to ${source.id}`);
    if (withdrawal) errors.push(`${dir}: the withdrawal rule belongs to the rules pack, not to ${source.id}`);
    let base: ArmiesPack | undefined;
    if (src.patches.length && !source.extends) errors.push(`${dir}: patches/ needs extends`);
    if (source.extends) {
      const baseSrc = sources.find((s) => s.source.id === source.extends);
      if (!baseSrc || baseSrc.source.type !== "armies") errors.push(`${source.id}: extends unknown armies pack ${source.extends}`);
      else if (baseSrc.source.extends) errors.push(`${source.id}: extends chains are not supported`);
      else base = buildArmies(baseSrc);
    }
    const pack = buildArmies(src, base);
    if (pack) built.set(source.id, pack);
    // pořadí armád podle knihy: jen známá id, každé jednou
    const order = source.order ?? [];
    const known = new Set(pack?.armies.map((x) => x.id));
    for (const id of order) if (!known.has(id)) errors.push(`${source.id}: order lists unknown army ${id}`);
    if (new Set(order).size !== order.length) errors.push(`${source.id}: order lists an army twice`);
  } else errors.push(`${dir}: pack.json needs type "rules" or "armies"`);
}
for (const p of built.values()) for (const m of validatePack(p)) errors.push(`${p.id}: ${m}`);
// každý balíček armád proti balíčkům pravidel, se kterými se hlásí ke kompatibilitě
for (const a of built.values()) {
  if (a.type !== "armies") continue;
  const compatible = [...built.values()].filter((r): r is RulesPack => r.type === "rules" && r.id === a.rulesCompat.id && a.rulesCompat.versions.includes(r.version));
  if (!compatible.length) errors.push(`${a.id}: no rules pack in the repository matches rulesCompat ${a.rulesCompat.id}@${a.rulesCompat.versions.join("|")}`);
  for (const r of compatible) errors.push(...validatePackPair(r, a));
}

const bundledRules = built.get(BUNDLED_RULES_ID);
const bundledArmies = built.get(BUNDLED_ARMIES_ID);
if (bundledRules?.type !== "rules") errors.push(`bundled rules pack ${BUNDLED_RULES_ID} not found`);
if (bundledArmies?.type !== "armies") errors.push(`bundled armies pack ${BUNDLED_ARMIES_ID} not found`);

if (errors.length || bundledRules?.type !== "rules" || bundledArmies?.type !== "armies") {
  console.error("Data validation failed:\n" + errors.map((e) => "  - " + e).join("\n"));
  process.exit(1);
}

// 3) přibalené balíčky → src/bundled.generated.ts
const content =
  `// AUTOGENEROVÁNO skriptem scripts/build.ts z packs/ (${BUNDLED_RULES_ID}, ${BUNDLED_ARMIES_ID}) – needitovat ručně.\n` +
  `import type { ArmiesPack, RulesPack } from "./types.ts";\n\n` +
  `export const BUNDLED_RULES: RulesPack = ${JSON.stringify(bundledRules, null, 2)};\n\n` +
  `export const BUNDLED_ARMIES: ArmiesPack = ${JSON.stringify(bundledArmies, null, 2)};\n`;

// pokrytí překladů (jen informativně)
for (const p of built.values())
  for (const lang of packLanguages(p).slice(1)) {
    const c = translationCoverage(p, lang);
    console.log(`${p.id} ${lang}: ${c.translated}/${c.total} texts translated (${Math.round((100 * c.translated) / c.total)} %)`);
  }

if (process.argv.includes("--check")) {
  const current = existsSync(outFile) ? readFileSync(outFile, "utf8") : "";
  if (current !== content) {
    console.error("src/bundled.generated.ts is out of date. Run: pnpm data:build");
    process.exit(1);
  }
  console.log(`Data OK (${built.size} packs, generated file up to date).`);
} else if (existsSync(outFile) && readFileSync(outFile, "utf8") === content) {
  console.log(`${outFile} is up to date.`);
} else {
  // Zápis přes dočasný soubor a přejmenování: testy spouštějí build souběžně a jiný test mezitím
  // importuje generovaný soubor, takže nesmí nikdy uvidět napůl zapsaný obsah.
  const tmp = `${outFile}.${process.pid}.tmp`;
  writeFileSync(tmp, content);
  renameSync(tmp, outFile);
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
      type: p.type,
      id: p.id,
      name: p.name,
      channel: p.channel,
      version: p.version,
      schema: p.schema,
      url: file,
      sha256: createHash("sha256").update(text, "utf8").digest("hex"),
      bytes: Buffer.byteLength(text, "utf8"),
      ...(p.type === "armies" ? { armies: p.armies.map((a) => a.id), rulesCompat: p.rulesCompat } : {}),
      languages: packLanguages(p),
      languageNames: packLanguageNames(p),
    });
  }
  writeFileSync(join(dir, "index.json"), JSON.stringify(index, null, 2));
  console.log(`Published ${index.packs.length} packs to ${dir}`);
}
