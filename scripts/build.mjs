import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

process.chdir(fileURLToPath(new URL("../", import.meta.url)));
const moonHome = process.env.MOON_HOME || join(homedir(), ".moon");
const noticesDir = "docs/licenses/moonbit-core";
for (const name of ["LICENSE", "NOTICE"]) {
  const installed = readFileSync(join(moonHome, "lib", "core", name));
  if (!installed.equals(readFileSync(join(noticesDir, name)))) {
    throw new Error("Installed moonbitlang/core " + name + " differs from the distributed copy. Review the upstream notices before rebuilding the browser distribution.");
  }
}

execFileSync("moon", ["build", "--target", "js", "--release"], {
  stdio: "inherit",
});
mkdirSync("docs", { recursive: true });

const text = (path) => readFileSync(path, "utf8").replaceAll("\r\n", "\n").trimEnd();
const sections = [
  "Moonlock browser engine.",
  "Moonlock source code: MIT.\n" + text("LICENSE"),
  "MoonBit Core (moonbitlang/core), Copyright 2026 International Digital Economy Academy.\n" +
    "This bundle includes compiled standard-library code.\n" +
    "licenses/moonbit-core/LICENSE\n" + text(noticesDir + "/LICENSE"),
  "licenses/moonbit-core/NOTICE\n" + text(noticesDir + "/NOTICE"),
  "Compiler portions embedded in output: MIT, under the MoonBit Compiler Exceptions.\n" +
    "licenses/moonbit-compiler/MIT\n" + text("docs/licenses/moonbit-compiler/MIT"),
];
const header = sections.join("\n\n");
if (header.includes("*/")) throw new Error("License text cannot be embedded in a JavaScript block comment");
const engine = readFileSync("_build/js/release/build/bridge/bridge.js", "utf8");
writeFileSync("docs/engine.mjs", "/*! " + header + "\n*/\n" + engine);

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
