// Northlight Curling — entry point (Node 22, standard library only).
// Copies the playable game and its screenshots to the output directory
// (/output in the grader, MAKEFUN_OUTPUT_DIR locally, e.g. out/) and writes
// dossier.json with the vendored make.fun library, so the dossier matches
// the gate's byte-for-byte rebuild.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  // Screenshots are stored as base64 text (screenshots/*.png.b64) so the
  // repository stays text-only; decode them back to PNGs for the dossier.
  for (const name of readdirSync(join(root, "screenshots"))) {
    if (name.endsWith(".png.b64")) {
      const b64 = readFileSync(join(root, "screenshots", name), "utf8").trim();
      writeFileSync(join(out, "screenshots", name.slice(0, -4)), Buffer.from(b64, "base64"));
    } else if (name.endsWith(".png")) {
      cpSync(join(root, "screenshots", name), join(out, "screenshots", name));
    }
  }
}

// The scorer's caps for this bounty (kit.json / gate): text cap shapes the
// dossier bytes; the rest refuse an entry the scorer would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log(`Wrote ${join(out, "dossier.json")}.`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
