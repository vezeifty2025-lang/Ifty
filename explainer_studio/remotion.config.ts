import { Config } from "@remotion/cli/config";
import fs from "node:fs";
// Use the sandbox's preinstalled headless shell (remotion.media download is blocked)
const base = "/opt/pw-browsers";
const dir = fs.existsSync(base) ? fs.readdirSync(base).find((d) => /^chromium_headless_shell-\d+$/.test(d) && fs.existsSync(`${base}/${d}/chrome-headless-shell-linux64/chrome-headless-shell`)) : undefined;
if (dir) Config.setBrowserExecutable(`${base}/${dir}/chrome-headless-shell-linux64/chrome-headless-shell`);
Config.setChromiumOpenGlRenderer("angle");
