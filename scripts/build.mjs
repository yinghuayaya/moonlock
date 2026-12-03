import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("../", import.meta.url)));
execFileSync("moon", ["build", "--target", "js", "--release"], {
  stdio: "inherit",
});
mkdirSync("docs", { recursive: true });
copyFileSync("_build/js/release/build/bridge/bridge.js", "docs/engine.mjs");
const examples = Object.fromEntries(
  ["chest", "safe", "impossible"].map((name) => [
    name,
    readFileSync("examples/" + name + ".txt", "utf8")
      .trim()
      .replaceAll("\r", ""),
  ]),
);
writeFileSync(
  "docs/examples.mjs",
  "export default " + JSON.stringify(examples, null, 2) + ";\n",
);
