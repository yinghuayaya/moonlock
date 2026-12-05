import http from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { extname } from "node:path";

const assets = new URL("../docs/", import.meta.url);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
};
const noticeFiles = new Set([
  "licenses/moonbit-core/LICENSE",
  "licenses/moonbit-core/NOTICE",
  "licenses/moonbit-compiler/MIT",
]);
const port = Number(process.env.PORT || 0);
const server = http.createServer(async (req, res) => {
  const pathname = new URL(req.url, "http://localhost").pathname;
  const file = pathname === "/" ? "index.html" : pathname.slice(1);
  const isAsset = /^[\w.-]+$/.test(file) || /^models\/[\w-]+\.json$/.test(file);
  const contentType = noticeFiles.has(file) ? "text/plain; charset=utf-8" : isAsset && types[extname(file)];
  if (!contentType) {
    res.writeHead(404).end();
    return;
  }
  try {
    const body = await readFile(fileURLToPath(new URL(file, assets)));
    res.writeHead(200, { "Content-Type": contentType }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
server.listen(port, "127.0.0.1", () =>
  console.log("Moonlock: http://127.0.0.1:" + server.address().port + "/"),
);
