import { promises as fs } from "node:fs";
import path from "node:path";
import { PUBLIC, ROOT } from "./paths.mjs";
import { isStagingDeploy, stagingHeaders } from "./staging-mode.mjs";

// CSS and JS are bundled, not copied, so they are not listed here
const copyAssets = (outDir) => fs.cp(path.join(ROOT, "assets"), path.join(outDir, "assets"), { recursive: true });

/** Files served from the site root as written (_headers). A staging deploy adds its noindex header to the same file. */
async function copyPublic(outDir) {
  await fs.cp(PUBLIC, outDir, { recursive: true });
  if (isStagingDeploy()) await fs.appendFile(path.join(outDir, "_headers"), `\n${stagingHeaders}`);
}

export async function copyStatic(outDir) {
  await copyAssets(outDir);
  await copyPublic(outDir);
}
