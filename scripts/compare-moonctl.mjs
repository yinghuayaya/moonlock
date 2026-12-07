import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { compareWorkflows, inspectWorkflow } from "../docs/engine.mjs";

const experiment = new URL("./moonctl-comparison/", import.meta.url);
execFileSync("moon", ["build", "--release", "--target", "js", "adapter"], {
  cwd: experiment,
  stdio: "inherit",
});
const moonctl = await import(new URL("_build/js/release/build/adapter/adapter.js", experiment));
const dependency = readFileSync(new URL(".mooncakes/length-super/moonctl/moon.mod", experiment), "utf8");
assert.match(dependency, /^version\s*=\s*"0\.2\.0"\s*$/m, "expected MoonCTL 0.2.0");

// Moonlock ends execution at goals and reports only reachable states.
// MoonCTL consumes an explicit labelled graph and stutters at dead ends.
// Preserve transitions (including parallel edges) and their input order.
function asCtlGraph(model) {
  const goals = new Set(model.goals);
  const ids = new Map([[model.initial, 0]]);
  const names = [model.initial];
  const edges = [];
  for (let from = 0; from < names.length; from++) {
    const name = names[from];
    if (goals.has(name)) continue;
    for (const [action, destination] of model.states[name]) {
      if (!ids.has(destination)) {
        ids.set(destination, names.length);
        names.push(destination);
      }
      edges.push({ from, to: ids.get(destination), action });
    }
  }
  const states = names.map(id => ({ id, labels: goals.has(id) ? ["goal"] : [] }));
  return { initial: 0, states, edges };
}

function asTrace(report) {
  if (!report.trace.length) return null;
  return {
    states: report.trace.map(step => step.state),
    actions: report.trace.slice(1).map(step => step.via),
  };
}

function compare(name) {
  const url = new URL("../docs/models/" + name + ".json", import.meta.url);
  const source = readFileSync(url, "utf8");
  const moonlock = JSON.parse(inspectWorkflow(source));
  const graph = asCtlGraph(JSON.parse(source));
  const serialized = JSON.stringify(graph);
  const ef = JSON.parse(moonctl.check(serialized, "EF goal"));
  const ag = JSON.parse(moonctl.check(serialized, "AG (EF goal)"));
  assert.equal(moonlock.states, ef.state_count);
  assert.equal(moonlock.transitions, graph.edges.length);
  assert.equal(moonlock.trapped, ef.state_count - ef.satisfying_count);
  assert.equal(moonlock.status, !ef.holds ? "impossible" : ag.holds ? "safe" : "risk");
  // These four fixtures select the same witnesses in input edge order.
  assert.deepEqual(moonlock.solution, asTrace(ef));
  assert.deepEqual(moonlock.counterexample, asTrace(ag));
  const satisfying = report => graph.states
    .filter((_, i) => report.satisfying_states[i])
    .map(state => state.id).sort();
  const ctl = {
    EF_goal: ef.holds, AG_EF_goal: ag.holds,
    EF_satisfying_states: satisfying(ef), AG_EF_satisfying_states: satisfying(ag),
    solution: asTrace(ef), counterexample: asTrace(ag),
  };
  console.log(JSON.stringify({
    model: name,
    moonlock,
    moonctl: ctl,
  }));
  return { moonlock, ctl, source };
}

assert.equal(compare("approval").moonlock.status, "risk");
assert.equal(compare("approval-fixed").moonlock.status, "safe");
const before = compare("review-before");
const after = compare("review-after");
assert.deepEqual(before.moonlock, after.moonlock);
assert.deepEqual(before.ctl, after.ctl);
assert.deepEqual(before.moonlock.counterexample.actions, ["暂挂"]);
assert.deepEqual([before.moonlock.states, before.moonlock.transitions, before.moonlock.trapped], [5, 7, 1]);

const difference = JSON.parse(compareWorkflows(before.source, after.source));
assert.equal(difference.status, "regression");
assert.deepEqual(difference.witness.actions, ["提交", "加急复核"]);
assert.deepEqual(difference.witness.baseline_states, ["草稿", "待分派", "待评审"]);
assert.deepEqual(difference.witness.candidate_states, ["草稿", "待分派", "无人处理"]);
assert.deepEqual(difference.witness.baseline_completion.actions, ["通过"]);
console.log(JSON.stringify({ models: ["review-before", "review-after"], difference }));
