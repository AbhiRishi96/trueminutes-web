// One-off artwork refresh from the local app. Website builds need no private checkout.
import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const app = process.argv[2] ?? "../TrueMinutes";
const providers = JSON.parse(await readFile("src/lib/providers.json", "utf8"));
const destination = "public/brand/providers";
const git = (...args) => execFileSync("git", ["-C", app, ...args]);
const main = git("rev-parse", "refs/heads/main").toString().trim();
const images = Object.values(providers).map((asset) => {
  const file = `${asset}.png`;
  const path = `TrueMinutes/Resources/Assets.xcassets/${asset}.imageset/${file}`;
  return [file, git("show", `${main}:${path}`)];
});

await mkdir(destination, { recursive: true });
await Promise.all(images.map(([file, data]) => writeFile(join(destination, file), data)));
console.log(`Copied ${images.length} meeting icons from TrueMinutes main (${main.slice(0, 7)}).`);
