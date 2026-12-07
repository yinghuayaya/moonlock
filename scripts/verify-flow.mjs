import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const cli = fileURLToPath(new URL("./check-flow.mjs", import.meta.url));
for (const fixed of [false, true]) {
  const name = fixed ? "approval-fixed" : "approval";
  const file = fileURLToPath(new URL("../docs/models/" + name + ".json", import.meta.url));
  const model = JSON.parse(readFileSync(file, "utf8"));
  const child = spawnSync(process.execPath, [cli, file], { encoding: "utf8" });
  assert.equal(child.status, fixed ? 0 : 1, child.stderr);
  const report = JSON.parse(child.stdout);
  assert.equal(report.status, fixed ? "safe" : "risk");
  assert.equal(report.trapped, fixed ? 0 : 2);
  assert.equal(report.states, fixed ? 4 : 5);
  assert.equal(report.transitions, fixed ? 4 : 5);
  assert.deepEqual(report.solution.actions, ["提交", "通过"]);
  for (const path of [report.solution, report.counterexample].filter(Boolean)) {
    assert.equal(path.states[0], model.initial);
    for (const [i, action] of path.actions.entries()) {
      assert(model.states[path.states[i]].some(([label, dest]) =>
        label === action && dest === path.states[i + 1]));
    }
  }
  if (fixed) {
    assert.equal(report.counterexample, null);
  } else {
    assert.deepEqual(report.counterexample.states, ["草稿", "待评审", "待修改"]);
    assert.deepEqual(report.counterexample.actions, ["提交", "退回修改"]);
  }
  console.log(name, report.status, report.states, report.trapped);
}
for (const args of [[], [cli], [cli + ".missing"]]) {
  assert.equal(spawnSync(process.execPath, [cli, ...args]).status, 2);
}

const diff = fileURLToPath(new URL("./diff-flow.mjs", import.meta.url));
const baseline = fileURLToPath(new URL("../docs/models/review-before.json", import.meta.url));
const candidate = fileURLToPath(new URL("../docs/models/review-after.json", import.meta.url));
for (const [files, code, status] of [
  [[baseline, candidate], 1, "regression"],
  [[baseline, baseline], 0, "no_regression"],
  [[candidate, baseline], 0, "no_regression"],
  [[baseline, diff], 2, "invalid"],
]) {
  const result = spawnSync(process.execPath, [diff, ...files], { encoding: "utf8" });
  assert.equal(result.status, code, result.stderr);
  assert.equal(JSON.parse(result.stdout).status, status);
}
