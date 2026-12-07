import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { compareWorkflows } from "../docs/engine.mjs";

function edges(model, state) {
  return model.goals.includes(state) ? [] : model.states[state];
}

// Enumerate simple paths from a state. Any route to a goal can shed its cycles.
function canFinish(model, state, visited = []) {
  if (model.goals.includes(state)) return true;
  if (visited.includes(state)) return false;
  return edges(model, state).some(([, next]) =>
    canFinish(model, next, [...visited, state]));
}

// Replay one word, branching independently for every matching edge.
function outcomes(model, actions) {
  let paths = [model.initial];
  for (const action of actions) {
    paths = paths.flatMap((state) =>
      edges(model, state).filter(([label]) => label === action).map(([, to]) => to));
  }
  return paths;
}

function predictsRegression(before, after, actions) {
  const oldEnds = outcomes(before, actions);
  return oldEnds.length > 0 && oldEnds.every((s) => canFinish(before, s)) &&
    outcomes(after, actions).some((s) => !canFinish(after, s));
}

function replay(model, start, states, actions) {
  assert.equal(states[0], start);
  assert.equal(states.length, actions.length + 1);
  for (const [i, action] of actions.entries()) {
    assert.ok(edges(model, states[i]).some(([label, to]) =>
      label === action && to === states[i + 1]), "illegal reported transition");
  }
}

function check(before, after, expectedLength, context) {
  const report = JSON.parse(compareWorkflows(JSON.stringify(before), JSON.stringify(after)));
  assert.equal(report.status, expectedLength === null ? "no_regression" : "regression", context);
  if (expectedLength === null) {
    assert.equal(report.witness, null, context);
    return;
  }
  const { actions, baseline_states, candidate_states, baseline_completion } = report.witness;
  assert.equal(actions.length, expectedLength, context);
  assert.ok(predictsRegression(before, after, actions), context);
  replay(before, before.initial, baseline_states, actions);
  replay(after, after.initial, candidate_states, actions);
  assert.ok(!canFinish(after, candidate_states.at(-1)), context);
  replay(before, baseline_states.at(-1), baseline_completion.states, baseline_completion.actions);
  assert.ok(before.goals.includes(baseline_completion.states.at(-1)), context);
}

function checkFamily(models, words, label) {
  // Precompute by enumerating words and replaying actual paths in each model.
  // No product-graph traversal, state-set interning or backwards search here.
  const signatures = models.map((model) => words.map((word) => {
    const ends = outcomes(model, word);
    return {
      allFinish: ends.length > 0 && ends.every((s) => canFinish(model, s)),
      hasTrap: ends.some((s) => !canFinish(model, s)),
    };
  }));
  for (const [i, before] of models.entries()) {
    for (const [j, after] of models.entries()) {
      const word = words.find((_, k) => signatures[i][k].allFinish && signatures[j][k].hasTrap);
      check(before, after, word?.length ?? null, label + " " + i + "/" + j);
    }
  }
  console.log(label, models.length ** 2, "ordered model pairs");
}

// Every acyclic run is at most two actions. Each of two differently labelled
// actions can reach either, both, or neither branch; each branch may finish.
const forkModels = [];
for (let mask = 0; mask < 64; mask++) {
  const states = { start: [], left: [], right: [], goal: [] };
  for (const [i, side] of ["left", "right"].entries()) {
    if (mask & (1 << i)) states.start.push(["choose", side]);
    if (mask & (1 << (i + 2))) states.start.push(["skip", side]);
    if (mask & (1 << (i + 4))) states[side].push(["finish", "goal"]);
  }
  forkModels.push({ initial: "start", goals: ["goal"], states });
}
checkFamily(forkModels,
  [[], ["choose"], ["skip"], ["choose", "finish"], ["skip", "finish"]],
  "forks");

// At most six distinct combinations of a nonempty subset of {0,1} on
// the old side and a single state on the new side can precede a witness.
// Removing a repeated combination shortens the word. Any shared "finish"
// reaches a terminal goal on both sides, so only words of repeated "step" can fail.
const loopModels = [];
for (let mask = 0; mask < 64; mask++) {
  const states = { "0": [], "1": [], goal: [] };
  for (let from = 0; from < 2; from++) {
    for (let to = 0; to < 2; to++) {
      if (mask & (1 << (2 * from + to))) states[from].push(["step", String(to)]);
    }
    if (mask & (1 << (4 + from))) states[from].push(["finish", "goal"]);
  }
  loopModels.push({ initial: "0", goals: ["goal"], states });
}
checkFamily(loopModels, Array.from({ length: 7 }, (_, n) => Array(n).fill("step")), "cycles");

// The fault appears on a common route while an older trap remains in both
// models. Also verify that fixing the regression and comparing a model to
// itself report no new regression.
function example(name) {
  return JSON.parse(readFileSync(new URL("../docs/models/" + name + ".json", import.meta.url), "utf8"));
}
const before = example("review-before");
const after = example("review-after");
check(before, after, 2, "changed shared route");
check(after, before, null, "fixed shared route");
check(after, after, null, "unchanged existing trap");

const goal = { initial: "done", goals: ["done"], states: { done: [["leave", "bad"]], bad: [] } };
check(goal, { ...goal, goals: [] }, 0, "empty witness from initial state");
check(goal, goal, null, "outgoing goal edges are terminal");

// New-only and removed actions are outside the shared alphabet.
const once = { initial: "start", goals: ["done"], states: { start: [["go", "done"]], done: [] } };
const extra = { ...once, states: { ...once.states, start: [...once.states.start, ["new", "bad"]], bad: [] } };
check(once, extra, null, "candidate-only trap action");
check(extra, once, null, "removed trap action");

// A mixed old prefix cannot prove a regression, but its doomed branch may
// have no continuation for a longer word. Continue exploring that prefix.
const mixedBefore = { initial: "s", goals: ["g"], states: {
  s: [["pick", "maybe"], ["pick", "dead"]], maybe: [["continue", "g"]], dead: [], g: [],
} };
const mixedAfter = { initial: "s", goals: ["g"], states: {
  s: [["pick", "next"], ["finish", "g"]], next: [["continue", "dead"]], dead: [], g: [],
} };
check(mixedBefore, mixedAfter, 2, "ambiguous prefix loses its dead branch");
