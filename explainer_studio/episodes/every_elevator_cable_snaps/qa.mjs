import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs"; import path from "node:path";
const [,, comp, framesArg, outDir, scale] = process.argv;
const base = "/opt/pw-browsers"; const dir = fs.readdirSync(base).find((d) => /^chromium_headless_shell-\d+$/.test(d));
const browserExecutable = `${base}/${dir}/chrome-headless-shell-linux64/chrome-headless-shell`;
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: comp, browserExecutable, chromiumOptions: { gl: "angle" } });
fs.mkdirSync(outDir, { recursive: true });
for (const fr of framesArg.split(",").map(Number)) {
  await renderStill({ composition, serveUrl, frame: fr, output: `${outDir}/f${String(fr).padStart(4, "0")}.png`, browserExecutable, scale: Number(scale || 0.5), chromiumOptions: { gl: "angle" } });
}
console.log("done");
