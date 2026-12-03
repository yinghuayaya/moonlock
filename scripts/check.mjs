import { readFileSync } from 'node:fs';
import { analyze } from '../docs/engine.mjs';
const file = process.argv[2];
if (!file) {
  console.error('Usage: node scripts/check.mjs level.txt');
  process.exit(2);
}
try {
  const report = JSON.parse(analyze(readFileSync(file, 'utf8')));
  console.log(JSON.stringify(report, null, 2));
  process.exitCode = ({ safe: 0, risk: 1, impossible: 1 })[report.status] ?? 2;
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}

