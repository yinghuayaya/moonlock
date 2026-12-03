import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  analyze,
  walk,
  inspectInstaller,
  replayInstaller,
} from "../docs/engine.mjs";
import examples from "../docs/examples.mjs";
const shipped = execFileSync("git", ["show", "HEAD:docs/engine.mjs"]);
const original = await import(
  "data:text/javascript;base64," + shipped.toString("base64")
);
for (const [name, source] of Object.entries(examples)) {
  const result = JSON.parse(analyze(source));
  assert.equal(
    result.status,
    { chest: "risk", safe: "safe", impossible: "impossible" }[name],
  );
  assert.deepEqual(JSON.parse(original.analyze(source)), result);
  for (const path of [result.witness, result.solution].filter(
    (p) => p.frames.length,
  )) {
    assert.deepEqual(JSON.parse(walk(source, path.moves)), path);
    assert.deepEqual(JSON.parse(original.walk(source, path.moves)), path);
  }
  console.log(name, result.status, result.states, result.trapped);
}

for (const fixed of [false, true]) {
  const report = JSON.parse(inspectInstaller(fixed));
  assert.equal(report.trapped, fixed ? 0 : 2);
  assert.equal(report.counterexample?.codes ?? null, fixed ? null : "cbqk");
  assert.deepEqual(JSON.parse(original.inspectInstaller(fixed)), report);
  for (const moves of ["", "cbqk", "cbqkhr", report.solution.codes]) {
    const current = JSON.parse(replayInstaller(fixed, moves));
    assert.deepEqual(
      JSON.parse(original.replayInstaller(fixed, moves)),
      current,
    );
    assert.equal(current.history.length, moves.length);
  }
  assert.equal(
    JSON.parse(replayInstaller(fixed, report.solution.codes)).page,
    "安装完成",
  );
  assert.equal(
    JSON.parse(replayInstaller(fixed, "cbqki"))?.page ?? null,
    fixed ? "安装完成" : null,
  );
}
