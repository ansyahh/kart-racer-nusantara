// Kart Nusantara GP — hand-in script.
// Stages the static game plus its screenshots into the output folder
// (MAKEFUN_OUTPUT_DIR locally, /output in the grader) and seals the
// bundle with the dossier the make.fun judge reads.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly before staging anything if a required part is missing,
// so a broken checkout never produces a half-empty dossier.
const parts = ["game", "screenshots"];
for (const part of parts) {
  if (!existsSync(join(here, part))) {
    throw new Error("Kart Nusantara GP: missing required folder " + part);
  }
}

mkdirSync(out, { recursive: true });
for (const part of parts) {
  cpSync(join(here, part), join(out, part), { recursive: true });
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(out, "dossier.json"), dossier);
console.log(
  "Kart Nusantara GP handed in: staged " + parts.join(" + ") +
    ", dossier " + dossier.length + " bytes",
);
