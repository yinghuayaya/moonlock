import assert from "node:assert/strict";
import { performance } from "node:perf_hooks";
import { inspectWorkflow } from "../docs/engine.mjs";

function chain(count, loop) {
  const states = {};
  for (let i = 0; i < count; i++) {
    states[i] = i + 1 < count ? [["next", String(i + 1)]] : loop ? [["next", "0"]] : [];
  }
  if (loop) states.goal = [];
  return { initial: "0", goals: [loop ? "goal" : String(count - 1)], states };
}

function branches(count) {
  const states = { start: [], done: [] };
  for (let i = 0; i < count; i++) {
    const id = String(i);
    states.start.push(["choose", id]);
    states[id] = [["finish", "done"]];
  }
  return { initial: "start", goals: ["done"], states };
}

function parallelEdges(count) {
  return { initial: "start", goals: ["done"], states: {
    start: Array(count).fill(["advance", "done"]), done: [],
  } };
}

// Expectations follow directly from the topology, independently of Moonlock.
const workloads = [
  ["long chain", () => chain(40000, false), ["safe", 40000, 39999, 0, 39999, null]],
  ["branch and join", () => branches(12000), ["safe", 12002, 24000, 0, 2, null]],
  ["closed ring", () => chain(12000, true), ["impossible", 12000, 12000, 12000, null, 0]],
  ["exact edge budget", () => parallelEdges(160000), ["safe", 2, 160000, 0, 1, null]],
  ["state budget exceeded", () => chain(40001, false), ["limit", "State limit exceeded: 40000"]],
  ["edge budget exceeded", () => parallelEdges(160001), ["limit", "Transition limit exceeded: 160000"]],
];

function signature(report) {
  if (report.status === "limit") return [report.status, report.error];
  return [report.status, report.states, report.transitions, report.trapped,
    report.solution?.actions.length ?? null, report.counterexample?.actions.length ?? null];
}

const verify = process.argv.includes("--verify");
for (const [name, generate, expected] of workloads) {
  const source = JSON.stringify(generate());
  const run = () => {
    const start = performance.now();
    const result = inspectWorkflow(source);
    const elapsed = performance.now() - start;
    assert.deepEqual(signature(JSON.parse(result)), expected, name);
    return elapsed;
  };
  run();
  if (verify) {
    console.log(name, expected[0]);
  } else {
    const times = Array.from({ length: 5 }, run).sort((a, b) => a - b);
    console.log(name.padEnd(23), times[2].toFixed(1) + " ms", expected[0]);
  }
}
