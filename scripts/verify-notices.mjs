import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

process.chdir(fileURLToPath(new URL("../", import.meta.url)));

// SHA-256 of the upstream moonbitlang/core LICENSE and NOTICE shipped with
// moonc v1.0.0-rc1+3c0520448. Check the bytes without contacting the registry.
const upstream = {
  LICENSE: "86460c45017ffacb9aa9e18850fa9fdb036339dc8851125465f4a3f3442fc894",
  NOTICE: "a20a618afc132a32e340f567fc2fb4296cfbefda7284422b6085afcd394e478d",
};

function verify(label, read) {
  const engine = read("docs/engine.mjs")
    .toString("utf8")
    .replaceAll("\r\n", "\n");
  const header = engine.match(/^\/\*![\s\S]*?\*\//)?.[0];
  assert.ok(header, label + ": missing license header in docs/engine.mjs");

  const mit = read("LICENSE").toString("utf8").replaceAll("\r\n", "\n").trimEnd();
  assert.ok(
    mit.startsWith("MIT License") && header.includes(mit),
    label + ": missing Moonlock MIT license text",
  );
  const compilerMit = read("docs/licenses/moonbit-compiler/MIT")
    .toString("utf8")
    .replaceAll("\r\n", "\n")
    .trimEnd();
  assert.ok(
    compilerMit.startsWith("MIT License") && header.includes(compilerMit),
    label + ": missing MoonBit compiler MIT license text",
  );
  for (const [name, hash] of Object.entries(upstream)) {
    const path = "licenses/moonbit-core/" + name;
    const bytes = read("docs/" + path);
    assert.equal(
      createHash("sha256").update(bytes).digest("hex"),
      hash,
      label + ": unexpected upstream bytes in docs/" + path,
    );
    assert.ok(header.includes(path), label + ": missing relative path " + path);
    assert.ok(
      header.includes(bytes.toString("utf8").trimEnd()),
      label + ": missing complete upstream " + name + " text in engine header",
    );
  }
  console.log("Verified browser redistribution notices in the " + label);
}

verify("Git index", (path) =>
  execFileSync("git", ["show", ":" + path], { maxBuffer: 16 * 1024 * 1024 }),
);
verify("build output", (path) => readFileSync(path));
