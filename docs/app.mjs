import { walk } from "./engine.mjs";
import examples from "./examples.mjs";
import { names, sprite } from "./tiles.mjs";

const $ = (id) => document.getElementById(id);
const all = (selector) => [...document.querySelectorAll(selector)];
const normalize = (value) =>
  value
    .trim()
    .split("\n")
    .map((s) => s.trimEnd())
    .join("\n");
const customKey = "moonlock.custom.v1";
const startMode = "inspect";
let source = examples.chest,
  mode = startMode,
  brush = "B";
let report = null,
  previous = null,
  checkedSource = "",
  selectedRoute = "witness",
  tick = 0;
let history = [],
  manual = "",
  player = null,
  timer = null,
  worker = null;
let custom = "";
try {
  custom = localStorage.getItem(customKey) || "";
} catch {}
function saveCustom() {
  custom = source;
  try {
    localStorage.setItem(customKey, source);
  } catch {}
}
function setText(id, str) {
  $(id).textContent = str;
}
function stop() {
  clearInterval(timer);
  timer = null;
  setText("autoplay", "播放路线");
}
function route() {
  return report?.[selectedRoute];
}
function liveFrame() {
  return mode === "play"
    ? player
    : mode === "inspect"
      ? route()?.frames[tick]
      : null;
}
function setMode(next) {
  stop();
  mode = next;
  if (mode === "play") {
    manual = "";
    player = JSON.parse(walk(source, "")).frames?.[0];
    setText(
      "playmsg",
      player ? "用方向键或下方按钮移动。" : "请先补全地图的起点和出口。",
    );
  }
  document
    .querySelector(".workbench")
    .classList.toggle("editing", mode === "edit");
  all("[data-mode]").forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.mode === mode),
  );
  $("legend").hidden = mode !== "inspect";
  $("editbar").hidden = mode !== "edit";
  $("playbar").hidden = mode !== "play";
  draw();
  drawRoute();
}
function icon(code) {
  const i = document.createElement("i");
  i.dataset.sprite = code;
  i.style.backgroundImage = sprite(code);
  return i;
}
function setupTools() {
  for (const code of ["S", "K", "D", "C", "B", "E", ".", "#"]) {
    const label = document.createTextNode(names[code]);
    const btn = document.createElement("button");
    btn.append(icon(code), label);
    btn.dataset.brush = code;
    btn.onclick = () => {
      brush = code;
      markBrush();
      draw();
    };
    $("palette").append(btn);
    if (![".", "#"].includes(code)) {
      const item = document.createElement("span");
      item.append(icon(code), label.cloneNode());
      $("legend").append(item);
    }
  }
  all("i[data-sprite]").forEach(
    (i) => (i.style.backgroundImage = sprite(i.dataset.sprite)),
  );
  markBrush();
}
function markBrush() {
  all("[data-brush]").forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.brush === brush),
  );
}
function paint(index) {
  const lines = source.split("\n"),
    width = lines[0].length,
    cells = lines.join("").split("");
  if (cells[index] === brush) return;
  history.push(source);
  if (brush === "S") {
    const old = cells.indexOf("S");
    if (old >= 0) cells[old] = ".";
  }
  cells[index] = brush;
  source = lines
    .map((_, y) => cells.slice(y * width, (y + 1) * width).join(""))
    .join("\n");
  edited();
}
function cancelCheck() {
  if (worker) {
    worker.terminate();
    worker = null;
  }
}
function edited() {
  cancelCheck();
  stop();
  if (report?.states) previous = report;
  report = null;
  tick = 0;
  saveCustom();
  $("example").value = "custom";
  draw();
  renderReport();
}
function draw() {
  const lines = source.split("\n"),
    flat = lines.join(""),
    width = lines[0].length,
    frame = liveFrame();
  const grid = $("grid"),
    tiles = document.createDocumentFragment(),
    focus = document.activeElement?.dataset?.cell;
  grid.style.setProperty("--cols", width);
  grid.style.setProperty("--size", Math.min(560, width * 54) + "px");
  const visited = new Set(
    mode === "inspect"
      ? route()
          ?.frames.slice(0, tick)
          .map((f) => f.cell)
      : [],
  );
  let bits = 0;
  [...flat].forEach((tile, index) => {
    const bit = "KDCB".includes(tile) ? 1 << bits++ : 0;
    const used = Boolean(frame && frame.used & bit);
    const actor = frame?.cell === index;
    const glyph = actor ? "S" : used || (tile === "S" && frame) ? "." : tile;
    const el = document.createElement(mode === "edit" ? "button" : "div");
    el.className = "tile";
    el.dataset.cell = index;
    el.classList.toggle("wall", tile === "#");
    el.classList.toggle(
      "floor-alt",
      (index + Math.floor(index / width)) % 3 === 1,
    );
    el.classList.toggle("actor", actor);
    el.classList.toggle("visited", visited.has(index));
    const info =
      "第 " +
      (Math.floor(index / width) + 1) +
      " 行，第 " +
      ((index % width) + 1) +
      " 列，" +
      names[tile] +
      (used ? "（已使用）" : "") +
      (actor ? "，玩家在此" : "");
    el.title = info;
    el.setAttribute("aria-label", info);
    if (mode === "edit") el.onclick = () => paint(index);
    const art = document.createElement("i");
    art.style.backgroundImage = sprite(glyph);
    el.append(art);
    tiles.append(el);
  });
  grid.replaceChildren(tiles);
  if (focus != null && mode === "edit")
    grid
      .querySelector('[data-cell="' + focus + '"]')
      ?.focus({ preventScroll: true });
  setText("coords", width + " × " + lines.length + " 格");
  setText(
    "bag",
    mode === "edit"
      ? "当前笔刷 · " + names[brush]
      : "持有钥匙 · " + (frame?.keys ?? 0),
  );
  $("undo").disabled = !history.length;
}
const copy = {
  risk: [
    "SOFTLOCK",
    "存在卡死路线",
    "玩家可以通关，但至少有一种走法会永久失去通关机会。",
  ],
  safe: [
    "CLEAR",
    "每一步都有出路",
    "从每个可达状态出发，都能找到至少一条通往出口的路线。",
  ],
  impossible: [
    "NO EXIT",
    "起点就无法通关",
    "从初始状态出发，所有合法行动都无法抵达出口。",
  ],
  invalid: ["INVALID", "地图需要修改", ""],
  limit: ["LIMIT", "超出检查范围", ""],
  error: ["ERROR", "检查未完成", ""],
  pending: ["CHECKING", "正在检查…", "正在列举可达状态。"],
  dirty: ["EDITED", "地图有改动", "完成编辑后，点击“检查改动”重新生成报告。"],
};
function renderReport() {
  const status = report?.status || (worker ? "pending" : "dirty"),
    [tag, title, detail] = copy[status];
  $("verdict").dataset.status = status;
  setText("stamp", tag);
  setText("headline", title);
  let explanation = report?.message || detail;
  if (status === "risk") {
    const frames = report.witness.frames,
      end = frames.at(-1),
      before = frames.at(-2);
    const width = source.split("\n")[0].length,
      tile = source.replaceAll("\n", "")[end.cell];
    const action =
      { C: "打开宝箱", D: "打开锁门", B: "打开补给箱", K: "拾取钥匙" }[tile] ||
      "移动至此";
    explanation =
      "第 " +
      (frames.length - 1) +
      " 步，在第 " +
      (Math.floor(end.cell / width) + 1) +
      " 行第 " +
      ((end.cell % width) + 1) +
      " 列" +
      action +
      "。钥匙 " +
      before.keys +
      " → " +
      end.keys +
      "，从这里已没有通往出口的路线。";
  }
  setText("detail", explanation);
  setText("states", report?.states ?? "—");
  setText("trapped", report?.trapped ?? "—");
  const compare = Boolean(previous?.states && report?.states);
  $("diff").hidden = !compare;
  if (compare)
    setText(
      "diff",
      "改动前后 · 卡死状态 " + previous.trapped + " → " + report.trapped,
    );
  drawRoute();
}
function check() {
  stop();
  cancelCheck();
  report = null;
  tick = 0;
  worker = new Worker(new URL("./worker.mjs", import.meta.url), {
    type: "module",
  });
  worker.onmessage = ({ data }) => {
    cancelCheck();
    report = data;
    checkedSource = source;
    selectedRoute = data.status === "safe" ? "solution" : "witness";
    tick = 0;
    renderReport();
    draw();
  };
  worker.onerror = () => {
    cancelCheck();
    report = { status: "error", message: "计算模块未能加载，请刷新页面重试。" };
    renderReport();
  };
  worker.postMessage(source);
  renderReport();
  draw();
}
function loadMap(text, kind) {
  cancelCheck();
  source = text;
  previous = null;
  report = null;
  checkedSource = "";
  tick = 0;
  history = [];
  $("example").value = kind;
  if (kind === "custom") saveCustom();
  setMode("inspect");
  check();
}
function drawRoute() {
  const r = route(),
    n = r?.moves.length ?? 0,
    active = mode === "inspect" && Boolean(r?.frames.length);
  for (const b of all("[data-route]")) {
    b.disabled = !report?.[b.dataset.route]?.frames.length;
    b.setAttribute(
      "aria-pressed",
      b.dataset.route === selectedRoute && !b.disabled,
    );
  }
  $("seek").max = n;
  $("seek").value = tick;
  $("seek").disabled = !active || !n;
  $("prev").disabled = !active || tick === 0;
  $("next").disabled = !active || tick >= n;
  $("autoplay").disabled = !active || !n;
  setText("counter", active ? tick + " / " + n + " 步" : "—");
  let label = "等待检查";
  if (r?.frames.length) {
    if (!active) label = "切换到回放模式查看";
    else if (!tick)
      label = n
        ? "从起点出发"
        : report.status === "impossible"
          ? "起点已无解"
          : "已抵达目标";
    else {
      const f = r.frames[tick],
        p = r.frames[tick - 1],
        tile = source.replaceAll("\n", "")[f.cell];
      label =
        f.used !== p.used
          ? {
              K: "拾取钥匙",
              D: "消耗钥匙，打开锁门",
              C: "消耗钥匙，打开宝箱",
              B: "开启补给箱，取回一把钥匙",
            }[tile]
          : "移动";
      if (tick === n)
        label +=
          " · " + (selectedRoute === "solution" ? "抵达出口" : "进入卡死状态");
    }
  }
  setText("step", label);
}
function go(i) {
  tick = Number(i);
  draw();
  drawRoute();
}
function move(dir) {
  if (mode !== "play" || !player) return;
  const result = JSON.parse(walk(source, manual + dir));
  if (result.frames) {
    const prev = player;
    manual += dir;
    player = result.frames.at(-1);
    const tile = source.replaceAll("\n", "")[player.cell];
    setText(
      "playmsg",
      tile === "E"
        ? "已通关！"
        : player.used !== prev.used
          ? "已使用" + names[tile] + "，剩余 " + player.keys + " 把钥匙。"
          : "已移动 " + manual.length + " 步。",
    );
    draw();
  } else
    setText(
      "playmsg",
      source.replaceAll("\n", "")[player.cell] === "E"
        ? "已抵达出口，可以重新试玩。"
        : "此方向无法移动。检查墙壁和剩余钥匙。",
    );
}
all("[data-mode]").forEach(
  (b) =>
    (b.onclick = () => {
      setMode(b.dataset.mode);
      if (
        mode === "inspect" &&
        !worker &&
        (!report || checkedSource !== source)
      )
        check();
    }),
);
all("[data-route]").forEach(
  (b) =>
    (b.onclick = () => {
      stop();
      selectedRoute = b.dataset.route;
      tick = 0;
      setMode("inspect");
    }),
);
all("[data-dir]").forEach((b) => (b.onclick = () => move(b.dataset.dir)));
document.addEventListener("keydown", (e) => {
  if (
    mode !== "play" ||
    $("filedialog").open ||
    ["SELECT", "INPUT", "TEXTAREA"].includes(e.target.tagName)
  )
    return;
  const d = { ArrowLeft: "L", ArrowRight: "R", ArrowUp: "U", ArrowDown: "D" }[
    e.key
  ];
  if (d) {
    e.preventDefault();
    move(d);
  }
});
$("autoplay").onclick = () => {
  if (timer) {
    stop();
    return;
  }
  if (tick >= route().moves.length) go(0);
  setText("autoplay", "暂停");
  timer = setInterval(() => {
    go(tick + 1);
    if (tick >= route().moves.length) stop();
  }, 440);
};
$("prev").onclick = () => {
  stop();
  go(tick - 1);
};
$("next").onclick = () => {
  stop();
  go(tick + 1);
};
$("seek").oninput = (e) => {
  stop();
  go(e.target.value);
};
$("undo").onclick = () => {
  if (history.length) {
    source = history.pop();
    edited();
  }
};
$("restart").onclick = () => setMode("play");
$("check").onclick = () => {
  setMode("inspect");
  check();
};
const blank = "#######\n#S...E#\n#.....#\n#######";
$("example").onchange = (e) =>
  loadMap(examples[e.target.value] ?? (custom || blank), e.target.value);
$("files").onclick = () => {
  stop();
  $("maptext").value = source;
  setText("fileerr", "");
  $("filedialog").showModal();
};
$("download").onclick = () => {
  const blob = new Blob([$("maptext").value + "\n"], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = "moonlock-level.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
$("apply").onclick = () => {
  const text = normalize($("maptext").value),
    result = JSON.parse(walk(text, ""));
  if (!result.frames) {
    setText("fileerr", result.message);
    return;
  }
  $("filedialog").close();
  loadMap(text, "custom");
};
setupTools();
loadMap(examples.chest, "chest");
