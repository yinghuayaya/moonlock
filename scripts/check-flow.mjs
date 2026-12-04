import { readFile } from "node:fs/promises";
import { inspectWorkflow } from "../docs/engine.mjs";

const files = process.argv.slice(2);
if (files.length !== 1) {
  console.error("Usage: node scripts/check-flow.mjs <workflow.json>");
  process.exitCode = 2;
} else {
  try {
    const report = JSON.parse(inspectWorkflow(await readFile(files[0], "utf8")));
    console.log(JSON.stringify(report, null, 2));
    process.exitCode = { safe: 0, risk: 1, impossible: 1, limit: 2, invalid: 2 }[report.status];
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
