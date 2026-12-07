import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  rmSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const manifest = readFileSync(join(root, "moon.mod"), "utf8");
const version = /^version = "([^"]+)"/m.exec(manifest)[1];
execFileSync("moon", ["package"], { cwd: root, stdio: "inherit" });
const zip = resolve(
  root,
  "_build",
  "publish",
  "yinghuayaya-moonlock-" + version + ".zip",
);
const tempRoot = resolve(tmpdir());
const workspace = mkdtempSync(join(tempRoot, "moonlock-consumer-"));
try {
  verifyConsumer();
} finally {
  if (
    dirname(workspace) === tempRoot &&
    basename(workspace).startsWith("moonlock-consumer-")
  ) {
    rmSync(workspace, { recursive: true, force: true });
  }
}
function verifyConsumer() {
  const lib = join(workspace, "moonlock");
  const consumer = join(workspace, "myapp");
  mkdirSync(lib);
  mkdirSync(consumer);
  if (process.platform === "win32") {
    execFileSync(
      "powershell.exe",
      [
        "-NoProfile",
        "-NonInteractive",
        "-Command",
        "Add-Type -AssemblyName System.IO.Compression.FileSystem -ErrorAction Stop; [IO.Compression.ZipFile]::ExtractToDirectory($env:MOONLOCK_ARCHIVE, $env:MOONLOCK_EXTRACT)",
      ],
      { env: { ...process.env, MOONLOCK_ARCHIVE: zip, MOONLOCK_EXTRACT: lib } },
    );
  } else {
    execFileSync("unzip", ["-q", zip, "-d", lib]);
  }
  const readme = readFileSync(join(lib, "README.md"), "utf8");
  const blocks = [...readme.matchAll(/^```moonbit\r?\n([\s\S]*?)\r?\n```/gm)];
  assert.equal(
    blocks.length,
    2,
    "expected quick-start package import and test",
  );
  writeFileSync(
    join(consumer, "moon.mod"),
    'name = "example/myapp"\nimport { "yinghuayaya/moonlock@' +
      version +
      '" }\n',
  );
  writeFileSync(join(consumer, "moon.pkg"), blocks[0][1] + "\n");
  writeFileSync(join(consumer, "consumer_test.mbt"), blocks[1][1] + "\n");
  const diffConsumer = join(consumer, "diff");
  mkdirSync(diffConsumer);
  writeFileSync(join(diffConsumer, "moon.pkg"), 'import { "yinghuayaya/moonlock/workflowdiff" } for "test"\n');
  writeFileSync(join(diffConsumer, "diff_test.mbt"), `
test "installed module compares two versions" {
  let model =
    #|{"initial":"i","goals":["g"],"states":{"i":[["next","g"]],"g":[]}}
  assert_true(@workflowdiff.compare(model, model) is { "status": "no_regression", .. })
}
`);
  execFileSync("moon", ["work", "init", "myapp", "moonlock"], {
    cwd: workspace,
    stdio: "inherit",
  });
  execFileSync("moon", ["test", "myapp", "myapp/diff"], { cwd: workspace, stdio: "inherit" });
  console.log("Verified external consumer of", zip);
}
