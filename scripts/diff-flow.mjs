import { readFile } from "node:fs/promises";
import { compareWorkflows } from "../docs/engine.mjs";

const files = process.argv.slice(2);
if (files.length !== 2) {
  console.error("Usage: node scripts/diff-flow.mjs <baseline.json> <candidate.json>");
  process.exitCode = 2;
} else {
  try {
    const [before, after] = await Promise.all(files.map(file => readFile(file, "utf8")));
    const report = JSON.parse(compareWorkflows(before, after));
    console.log(JSON.stringify(report, null, 2));
    process.exitCode = { no_regression: 0, regression: 1, limit: 2, invalid: 2 }[report.status] ?? 2;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
