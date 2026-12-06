import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");

const ROOT_BASE = (process.env.ROOT_BASE_PATH || "").replace(/\/$/, "");
const isWin = process.platform === "win32";
const npmCmd = isWin ? "npm.cmd" : "npm";

function buildProject(folder) {
  const cwd = path.join(ROOT, folder);
  const basePath = `${ROOT_BASE}/${folder}`;
  console.log(`\nBuilding ${folder} (basePath: ${basePath})...`);
  execSync(`${npmCmd} run build`, {
    cwd,
    stdio: "inherit",
    env: {
      ...process.env,
      GITHUB_PAGES: "true",
      NEXT_PUBLIC_BASE_PATH: basePath,
    },
  });
}

buildProject("Premium-Architectural");
buildProject("Luxury-Editorial");

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, "Premium-Architectural"), { recursive: true });
fs.mkdirSync(path.join(DIST, "Luxury-Editorial"), { recursive: true });

fs.copyFileSync(path.join(ROOT, "index.html"), path.join(DIST, "index.html"));
fs.cpSync(
  path.join(ROOT, "Premium-Architectural", "out"),
  path.join(DIST, "Premium-Architectural"),
  { recursive: true }
);
fs.cpSync(
  path.join(ROOT, "Luxury-Editorial", "out"),
  path.join(DIST, "Luxury-Editorial"),
  { recursive: true }
);
fs.writeFileSync(path.join(DIST, ".nojekyll"), "");

console.log("\nDone! Combined production output written to ./dist\n");
